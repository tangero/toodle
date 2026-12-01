import type { APIRoute } from 'astro';
import { logAudit } from '@lib/audit';
import { checkRateLimit, clientIp } from '@lib/rate-limit';
import { loadNextLessonContext, sendNextLesson } from '@lib/next-lesson';
import { env } from '@lib/env';

/**
 * Odeslání další lekce z formuláře na /dalsi-lekce/[token] (kurzy na potvrzení, bez přihlášení).
 * GET stránky nic neodesílá, protože odkazy z e-mailů otevírají i skenery pošty; lekci pošle
 * až tento POST. Odpověď je přesměrování (303) zpět na stránku s parametrem `stav`.
 */
export const POST: APIRoute = async ({ params, request, redirect }) => {
  const token = params.token ?? '';
  const back = (stav: string) => redirect(`/dalsi-lekce/${encodeURIComponent(token)}?stav=${stav}`, 303);

  const ctx = await loadNextLessonContext(env, token);
  if (!ctx) return new Response('Odkaz na další lekci není platný.', { status: 400 });

  if (!(await checkRateLimit(env, `next-lesson:${clientIp(request)}`))) return back('limit');

  try {
    const result = await sendNextLesson(env, ctx);
    if (result === 'sent') {
      await logAudit(env.DB, 'email', 'lesson.done', ctx.row.id, { lesson: ctx.lessonPosition + 1, via: 'email' });
      return back('odeslano');
    }
    return back({ 'already-sent': 'uz-odeslano', completed: 'dokonceno', inactive: 'neaktivni', busy: 'odesila-se' }[result]);
  } catch (err) {
    console.error(`next-lesson: delivery failed for ${ctx.row.id}:`, err);
    return back('chyba');
  }
};
