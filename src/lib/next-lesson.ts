import { getOne } from './db';
import type { AppEnv } from './env';
import { deliverNextLesson, loadDeliveryRow, type DeliveryRow } from './enrollment';
import { verifyNextLessonToken } from './unsubscribe';

/**
 * „Mám přečteno, pošlete další lekci“ z e-mailu u kurzů na potvrzení, bez přihlášení.
 *
 * Token nese zápis a id lekce, kterou čtenář dostal. Platí jen pro naposledy odeslanou
 * lekci: starší odkaz už nic nepošle a stránka řekne, že další lekce odešla. Jedním
 * přeposlaným e-mailem tak nejde proklikat celý kurz. Dvojí kliknutí nepošle dvě lekce,
 * protože deliverNextLesson zápis nejdřív podmíněně zabere (current_lesson a stav).
 */

export type NextLessonState =
  /** Lekce je naposledy odeslaná, další lze poslat. */
  | 'ready'
  /** Další lekce už odešla (starší odkaz, nebo druhé kliknutí). */
  | 'already-sent'
  /** Kurz je dokončený, další lekce není. */
  | 'completed'
  /** Zápis je pozastavený, zrušený nebo nepotvrzený. */
  | 'inactive';

export interface NextLessonContext {
  row: DeliveryRow;
  lessonPosition: number;
  lessonTitle: string;
  state: NextLessonState;
}

/** Ověří token a zjistí stav. null = neplatný odkaz (podpis, smazaný zápis nebo lekce, jiný režim kurzu). */
export async function loadNextLessonContext(env: AppEnv, token: string): Promise<NextLessonContext | null> {
  const target = await verifyNextLessonToken(token, env.JWT_SECRET);
  if (!target) return null;
  const row = await loadDeliveryRow(env, target.enrollmentId);
  if (!row || row.delivery_mode !== 'on_click') return null;
  const lesson = await getOne<{ position: number; title: string }>(
    env.DB,
    `SELECT position, title FROM lessons WHERE id = ? AND course_id = ?`,
    target.lessonId, row.course_id,
  );
  if (!lesson) return null;
  // `current_lesson` ukazuje na lekci, která se pošle příště; naposledy odeslaná je o jednu níž.
  const lastSent = row.current_lesson - 1;
  if (lesson.position > lastSent) return null;
  return { row, lessonPosition: lesson.position, lessonTitle: lesson.title, state: stateOf(row, lesson.position, lastSent) };
}

export function stateOf(row: Pick<DeliveryRow, 'status'>, lessonPosition: number, lastSent: number): NextLessonState {
  if (row.status === 'completed') return 'completed';
  if (lessonPosition < lastSent) return 'already-sent';
  if (row.status === 'active' || row.status === 'stalled') return 'ready';
  return 'inactive';
}

export type NextLessonResult = 'sent' | 'already-sent' | 'completed' | 'inactive' | 'busy';

/** Pošle další lekci, pokud je odkaz pořád aktuální. Chybu odeslání vyhodí. */
export async function sendNextLesson(env: AppEnv, ctx: NextLessonContext): Promise<NextLessonResult> {
  if (ctx.state !== 'ready') return ctx.state;
  const result = await deliverNextLesson(env, ctx.row);
  if (result.status === 'sent') return 'sent';
  if (result.status === 'completed') return 'completed';
  // Zápis mezitím změnil jiný požadavek (druhé kliknutí, karta kurzu), nebo se lekce právě odesílá.
  return 'busy';
}
