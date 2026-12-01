import type { APIRoute } from 'astro';
import { getOne } from '@lib/db';
import { sendEmail } from '@lib/email';
import { adminDigestEmail } from '@lib/email-templates/admin-digest';

import { env } from '@lib/env';
import { isCronAuthorized } from '@lib/cron';
import { draftPendingReplies, replyQueueCounts } from '@lib/feedback-reply';

/** Kolik návrhů odpovědí na připomínky připraví jeden běh (placená volání modelu). */
const DIGEST_DRAFT_LIMIT = 10;

export const POST: APIRoute = async ({ request }) => {

  if (!isCronAuthorized(request)) {
    return new Response('Unauthorized', { status: 401 });
  }

  // Posledních 24 hodin (dříve od půlnoci UTC – události po 16:00 UTC se nedostaly do žádného přehledu).
  const since = `datetime('now', '-1 day')`;

  const [newEnrollments, completedEnrollments, paidOrders, revenue, unmatchedPayments, bouncedEmails] =
    await Promise.all([
      getOne<{ count: number }>(env.DB, `SELECT COUNT(*) as count FROM enrollments WHERE datetime(started_at) >= ${since}`),
      getOne<{ count: number }>(env.DB, `SELECT COUNT(*) as count FROM enrollments WHERE datetime(completed_at) >= ${since}`),
      getOne<{ count: number }>(env.DB, `SELECT COUNT(*) as count FROM orders WHERE status = 'paid' AND datetime(paid_at) >= ${since}`),
      getOne<{ total: number }>(env.DB, `SELECT COALESCE(SUM(amount_czk), 0) as total FROM orders WHERE status = 'paid' AND datetime(paid_at) >= ${since}`),
      getOne<{ count: number }>(env.DB, `SELECT COUNT(*) as count FROM payments WHERE matched_order_id IS NULL`),
      getOne<{ count: number }>(env.DB, `SELECT COUNT(*) as count FROM email_log WHERE datetime(bounced_at) >= ${since}`),
    ]);

  // Návrhy odpovědí na nové připomínky, aby je admin v přehledu jen schválil. Až po počtech za 24 hodin:
  // volání modelu trvají minuty a posunula by okno přehledu. Chyba přehled nezastaví.
  let drafts = { drafted: 0, failed: 0 };
  try {
    drafts = await draftPendingReplies(env, DIGEST_DRAFT_LIMIT);
  } catch (err) {
    console.error('admin-digest: návrhy odpovědí selhaly:', err);
  }
  const replyQueue = await replyQueueCounts(env.DB).catch(() => ({ waiting: 0, drafted: 0 }));

  const html = adminDigestEmail({
    newEnrollments: newEnrollments?.count ?? 0,
    completedEnrollments: completedEnrollments?.count ?? 0,
    paidOrders: paidOrders?.count ?? 0,
    revenue: revenue?.total ?? 0,
    unmatchedPayments: unmatchedPayments?.count ?? 0,
    bouncedEmails: bouncedEmails?.count ?? 0,
    repliesWaiting: replyQueue.waiting,
    repliesDrafted: replyQueue.drafted,
    date: new Date().toLocaleDateString('cs-CZ'),
    appUrl: env.APP_URL,
  });

  await sendEmail(env, {
    to: env.ADMIN_EMAIL,
    subject: `Škola AI: přehled za ${new Date().toLocaleDateString('cs-CZ')}`,
    html,
    tags: [{ name: 'type', value: 'admin-digest' }],
  });

  return new Response(JSON.stringify({ ok: true, drafts }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
