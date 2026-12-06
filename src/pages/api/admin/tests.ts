import type { APIRoute } from 'astro';
import { generateId, getOne, run } from '@lib/db';
import { logAudit } from '@lib/audit';
import { env } from "@lib/env";

export const PUT: APIRoute = async ({ request, locals }) => {

  const user = locals.user!;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Neplatný požadavek' }, 400);
  }

  const { course_id, questions } = body as { course_id: string; questions: unknown };
  if (!course_id || typeof course_id !== 'string') return json({ error: 'course_id je povinné' }, 400);
  if (!Array.isArray(questions)) return json({ error: 'questions musí být pole' }, 400);

  const validationError = validateQuestions(questions);
  if (validationError) return json({ error: validationError }, 400);

  const questionsJson = JSON.stringify(questions);

  const existing = await getOne(env.DB, `SELECT id FROM tests WHERE course_id = ?`, course_id);
  if (existing) {
    await run(env.DB, `UPDATE tests SET questions_json = ? WHERE course_id = ?`, questionsJson, course_id);
  } else {
    await run(
      env.DB,
      `INSERT INTO tests (id, course_id, questions_json) VALUES (?, ?, ?)`,
      generateId(), course_id, questionsJson,
    );
  }

  await logAudit(env.DB, user.email, 'test.update', course_id);
  return json({ ok: true });
};

function validateQuestions(questions: unknown[]): string | null {
  const seenIds = new Set<string>();
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i] as Record<string, unknown> | null;
    if (!q || typeof q !== 'object') return `Otázka ${i + 1} není platný objekt.`;
    if (typeof q.id !== 'string' || !q.id.trim() || seenIds.has(q.id)) {
      return `Otázka ${i + 1} má chybějící nebo duplicitní id.`;
    }
    seenIds.add(q.id);
    if (q.type !== 'multiple_choice' && q.type !== 'open_ended') {
      return `Otázka ${i + 1} má neplatný typ.`;
    }
    if (typeof q.question !== 'string' || !q.question.trim()) {
      return `Otázka ${i + 1} nemá vyplněný text.`;
    }
    if (typeof q.max_points !== 'number' || !Number.isInteger(q.max_points) || q.max_points < 1) {
      return `Otázka ${i + 1} má neplatný počet bodů.`;
    }
    if (q.rubric !== undefined) {
      if (q.type !== 'open_ended' || !Array.isArray(q.rubric) || q.rubric.length === 0) {
        return `Otázka ${i + 1} má neplatnou hodnoticí rubriku.`;
      }
      const rubricIds = new Set<string>();
      let sumPoints = 0;
      for (const c of q.rubric as Array<Record<string, unknown>>) {
        if (!c || typeof c !== 'object' || typeof c.id !== 'string' || !c.id.trim() || rubricIds.has(c.id)) {
          return `Otázka ${i + 1} má neplatné nebo duplicitní id kritéria rubriky.`;
        }
        rubricIds.add(c.id);
        if (typeof c.criterion !== 'string' || !c.criterion.trim() || typeof c.points !== 'number' || !Number.isInteger(c.points) || c.points < 1) {
          return `Otázka ${i + 1} má neplatné kritérium rubriky (${c.id}).`;
        }
        if (c.partial_points !== undefined && (typeof c.partial_points !== 'number' || c.partial_points <= 0 || c.partial_points >= c.points)) {
          return `Otázka ${i + 1} má neplatné partial_points u kritéria (${c.id}).`;
        }
        if (c.guidance !== undefined && typeof c.guidance !== 'string') {
          return `Otázka ${i + 1} má neplatné guidance u kritéria (${c.id}).`;
        }
        sumPoints += c.points;
      }
      if (sumPoints !== q.max_points) {
        return `Otázka ${i + 1}: součet bodů rubriky (${sumPoints}) musí odpovídat max_points (${q.max_points}).`;
      }
    }
  }
  return null;
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
