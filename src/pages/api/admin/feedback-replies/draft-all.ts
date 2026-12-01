import type { APIRoute } from 'astro';
import { env } from '@lib/env';
import { logAudit } from '@lib/audit';
import { draftPendingReplies } from '@lib/feedback-reply';

/** Kolik návrhů připraví jedno kliknutí. Každý je placené volání modelu na desítky sekund. */
const DRAFT_ALL_LIMIT = 5;

/**
 * Tlačítko „Připravit návrhy“ v /admin/odpovedi: koncepty k připomínkám, které ještě žádný
 * nemají. Existující koncepty a odeslané odpovědi nepřepisuje. Zbytek dokončí další kliknutí
 * nebo denní cron admin-digest.
 */
export const POST: APIRoute = async ({ locals, redirect }) => {
  const result = await draftPendingReplies(env, DRAFT_ALL_LIMIT);
  if (result.drafted || result.failed) {
    await logAudit(env.DB, locals.user!.email, 'feedback_reply.draft_all', null, result);
  }
  return redirect(`/admin/odpovedi?stav=navrhy&n=${result.drafted}&chyby=${result.failed}`, 303);
};
