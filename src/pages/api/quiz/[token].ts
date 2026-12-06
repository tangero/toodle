import type { APIRoute } from 'astro';
import { logAudit } from '@lib/audit';
import { checkRateLimit, clientIp } from '@lib/rate-limit';
import { loadQuizContext, saveQuizAnswer } from '@lib/quiz';
import { env } from '@lib/env';

/**
 * Uložení odpovědi na kontrolní mikro-otázku lekce (bez přihlášení, přes podepsaný token).
 * GET stránky /kviz/[token] nic nezapisuje kvůli skenerům pošty; zápis dělá až tento POST.
 */
export const POST: APIRoute = async ({ params, request, redirect }) => {
  const token = params.token ?? '';
  const back = (stav: string) => redirect(`/kviz/${encodeURIComponent(token)}?stav=${stav}`, 303);

  const ctx = await loadQuizContext(env, token);
  if (!ctx) return new Response('Odkaz na kontrolní otázku není platný.', { status: 400 });

  if (!(await checkRateLimit(env, `quiz:${clientIp(request)}`))) return back('limit');

  const form = await request.formData();
  const optionId = String(form.get('option') ?? '').trim();
  const result = await saveQuizAnswer(env, ctx, optionId);
  if (!result.ok) return back('vyberte');

  if (!result.alreadyAnswered) {
    await logAudit(env.DB, 'email', 'quiz.answered', ctx.enrollmentId, {
      lesson: ctx.lessonPosition,
      question_id: ctx.quiz.id,
      is_correct: result.isCorrect,
    });
  }
  return back('ulozeno');
};
