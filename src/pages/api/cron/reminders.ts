import type { APIRoute } from 'astro';
import { getAll, run } from '@lib/db';
import { sendEmail, logEmail, listUnsubscribeHeaders, isAlreadySentConflict } from '@lib/email';
import { reminderEmail } from '@lib/email-templates/reminder';
import { ratingRequestEmail } from '@lib/email-templates/rating-request';
import { createNextLessonToken, createRatingToken, createUnsubscribeToken } from '@lib/unsubscribe';
import { toSqlDateTime } from '@lib/time';
import { logAudit } from '@lib/audit';
import { isCronAuthorized } from '@lib/cron';
import { env } from '@lib/env';

/** Kolik žádostí o hodnocení odejde v jednom běhu. Zbytek vyřídí běh další den. */
const RATING_BATCH_SIZE = 100;

/**
 * Denní cron se dvěma nezávislými úkoly:
 *
 * 1. Připomínky. On-click kurzy, kde uživatel 3+ dny nepokročil: připomínka a stav `stalled`,
 *    po dalším týdnu druhá a poslední (viz sendStalledReminders). Ze stavu `stalled` lze dál
 *    normálně pokračovat (vrátí se na `active`).
 * 2. Žádosti o hodnocení: jednou, tři dny po dokončení kurzu (viz sendRatingRequests).
 *
 * Chyba v jednom úkolu nezastaví druhý.
 */
export const POST: APIRoute = async ({ request }) => {
  if (!isCronAuthorized(request)) return new Response('Unauthorized', { status: 401 });

  let reminded = 0;
  let reminderFailed = false;
  try {
    reminded = await sendStalledReminders();
  } catch (err) {
    reminderFailed = true;
    console.error('reminders: stalled reminders failed:', err);
  }

  let ratings = { due: 0, sent: 0, errors: 0 };
  let ratingFailed = false;
  try {
    ratings = await sendRatingRequests();
  } catch (err) {
    ratingFailed = true;
    console.error('reminders: rating requests failed:', err);
  }

  const ok = !reminderFailed && !ratingFailed;
  console.log('reminders', JSON.stringify({ reminded, ratings, ok }));
  // Nenulový stav = scheduled handler nepingne heartbeat a výpadek se ukáže v monitoringu.
  return new Response(JSON.stringify({ ok, reminded, ratingRequests: ratings }), {
    status: ok ? 200 : 500,
    headers: { 'Content-Type': 'application/json' },
  });
};

interface StalledRow {
  id: string; current_lesson: number; run_no: number;
  user_email: string; course_title: string; last_lesson_id: string | null;
}

const STALLED_SELECT = `
  SELECT e.id, e.current_lesson, e.run_no, u.email as user_email, c.title as course_title,
         (SELECT l.id FROM lessons l WHERE l.course_id = e.course_id AND l.position = e.current_lesson - 1) as last_lesson_id
  FROM enrollments e
  JOIN users u ON e.user_id = u.id AND u.deleted_at IS NULL
  JOIN courses c ON e.course_id = c.id`;

/** Kdy čtenář dostal naposledy lekci (nebo uvítání při startu kurzu). */
const LAST_LESSON_AT = `(SELECT MAX(datetime(el.sent_at)) FROM email_log el
   WHERE el.enrollment_id = e.id AND el.template IN ('lesson', 'welcome'))`;

/**
 * Připomínky u kurzů na potvrzení, dvě nejvýš:
 * - první 3 dny po poslední lekci (zápis přejde do `stalled`),
 * - druhá a poslední týden po první, když čtenář mezitím nepokračoval.
 * Obě nesou odkaz, který pošle další lekci bez přihlášení.
 */
async function sendStalledReminders(): Promise<number> {
  const first = await getAll<StalledRow>(
    env.DB,
    `${STALLED_SELECT}
     WHERE e.status = 'active'
       AND c.delivery_mode = 'on_click'
       AND e.next_send_at IS NULL
       AND (SELECT MAX(datetime(el.sent_at)) FROM email_log el WHERE el.enrollment_id = e.id)
           < datetime('now', '-3 days')
     LIMIT 200`,
  );
  const final = await getAll<StalledRow>(
    env.DB,
    `${STALLED_SELECT}
     WHERE e.status = 'stalled'
       AND c.delivery_mode = 'on_click'
       AND NOT EXISTS (SELECT 1 FROM email_log r WHERE r.enrollment_id = e.id AND r.template = 'reminder_final'
                         AND datetime(r.sent_at) > ${LAST_LESSON_AT})
       AND EXISTS (SELECT 1 FROM email_log r WHERE r.enrollment_id = e.id AND r.template = 'reminder'
                     AND datetime(r.sent_at) > ${LAST_LESSON_AT})
       AND (SELECT MAX(datetime(r.sent_at)) FROM email_log r WHERE r.enrollment_id = e.id AND r.template = 'reminder')
           < datetime('now', '-7 days')
       -- Na adresu, kam se e-mail vrátil (i první připomínka), už nepíšeme.
       AND NOT EXISTS (SELECT 1 FROM email_log b WHERE b.enrollment_id = e.id AND b.bounced_at IS NOT NULL)
     LIMIT 200`,
  );

  let reminded = 0;
  for (const [rows, isFinal] of [[first, false], [final, true]] as const) {
    for (const enrollment of rows) {
      try {
        await sendReminder(enrollment, isFinal);
        reminded++;
      } catch (err) {
        console.error(`Reminder error for ${enrollment.id}:`, err);
      }
    }
  }
  return reminded;
}

async function sendReminder(enrollment: StalledRow, isFinal: boolean): Promise<void> {
  const lastPosition = enrollment.current_lesson - 1;
  if (lastPosition < 1 || !enrollment.last_lesson_id) return;
  const unsubToken = await createUnsubscribeToken(enrollment.id, env.JWT_SECRET);
  const nextToken = await createNextLessonToken(enrollment.id, enrollment.last_lesson_id, env.JWT_SECRET);
  const template = isFinal ? 'reminder_final' : 'reminder';
  let resendId: string | null = null;
  try {
    const sent = await sendEmail(env, {
      to: enrollment.user_email,
      subject: `Pokračujte v kurzu ${enrollment.course_title}`,
      html: reminderEmail({
        courseTitle: enrollment.course_title,
        lastLessonPosition: lastPosition,
        nextLessonUrl: `${env.APP_URL}/dalsi-lekce/${nextToken}`,
        enrollmentId: enrollment.id,
        appUrl: env.APP_URL,
        unsubscribeToken: unsubToken,
        final: isFinal,
      }),
      tags: [{ name: 'type', value: 'reminder' }],
      headers: listUnsubscribeHeaders(env.APP_URL, unsubToken),
      idempotencyKey: `${template}-${enrollment.id}-${enrollment.run_no}-${enrollment.current_lesson}`,
    });
    resendId = sent.id;
  } catch (err) {
    if (!isAlreadySentConflict(err)) throw err;
  }

  await logEmail(env, { enrollmentId: enrollment.id, template, resendId });
  if (!isFinal) {
    await run(env.DB, `UPDATE enrollments SET status = 'stalled' WHERE id = ? AND status = 'active'`, enrollment.id);
  }
  await logAudit(env.DB, 'cron', isFinal ? 'reminder.final' : 'reminder.sent', enrollment.id);
}

/**
 * Žádost o hodnocení kurzu: jednou na zápis, tři dny po dokončení.
 *
 * Stejný postup jako u lekcí (deliverNextLesson): zápis se nejdřív podmíněným UPDATE
 * „zabere“ (rating_requested_at), pak se odešle e-mail s Idempotency-Key, a když odeslání
 * selže, značka se vrátí, aby to zkusil další běh. Kdo už kurz ohodnotil sám, žádost nedostane.
 */
async function sendRatingRequests(now: Date = new Date()): Promise<{ due: number; sent: number; errors: number }> {
  const due = await getAll<{ id: string; user_email: string; user_name: string; course_title: string }>(
    env.DB,
    `SELECT e.id, u.email as user_email, u.name as user_name, c.title as course_title
     FROM enrollments e
     JOIN users u ON e.user_id = u.id AND u.deleted_at IS NULL
     JOIN courses c ON e.course_id = c.id
     WHERE e.status = 'completed'
       AND e.rating_requested_at IS NULL
       AND e.completed_at IS NOT NULL
       AND datetime(e.completed_at) <= datetime('now', '-3 days')
       AND NOT EXISTS (SELECT 1 FROM course_ratings r WHERE r.enrollment_id = e.id)
     ORDER BY e.completed_at
     LIMIT ${RATING_BATCH_SIZE}`,
  );

  const results = { due: due.length, sent: 0, errors: 0 };
  for (const enrollment of due) {
    try {
      // 1. Rezervace
      const claim = await run(
        env.DB,
        `UPDATE enrollments SET rating_requested_at = ?
         WHERE id = ? AND status = 'completed' AND rating_requested_at IS NULL`,
        toSqlDateTime(now),
        enrollment.id,
      );
      if (!claim.meta.changes) continue;

      // 2. Odeslání
      let resendId: string | null = null;
      try {
        const token = await createRatingToken(enrollment.id, env.JWT_SECRET);
        const result = await sendEmail(env, {
          to: enrollment.user_email,
          subject: 'Jak se vám kurz líbil?',
          html: ratingRequestEmail({
            courseTitle: enrollment.course_title,
            ratingUrl: `${env.APP_URL}/hodnoceni/${token}`,
            appUrl: env.APP_URL,
          }),
          tags: [{ name: 'type', value: 'rating-request' }],
          idempotencyKey: `rating-request-${enrollment.id}`,
        });
        resendId = result.id;
      } catch (err) {
        if (!isAlreadySentConflict(err)) {
          // 3. Vrácení rezervace
          await run(env.DB, `UPDATE enrollments SET rating_requested_at = NULL WHERE id = ?`, enrollment.id);
          throw err;
        }
      }

      await logEmail(env, { enrollmentId: enrollment.id, template: 'rating_request', resendId });
      await logAudit(env.DB, 'cron', 'rating.requested', enrollment.id);
      results.sent++;
    } catch (err) {
      results.errors++;
      console.error(`Rating request error for ${enrollment.id}:`, err);
    }
  }
  return results;
}
