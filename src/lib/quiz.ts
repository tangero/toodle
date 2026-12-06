/**
 * Kontrolní mikro-otázky k lekcím: parsování z lessons.quiz_json, načtení kontextu
 * podle podepsaného tokenu a uložení první odpovědi do lesson_quiz_answers.
 * Správná odpověď a vysvětlení se ověřují výhradně na serveru.
 */
import { generateId, getOne, run } from './db';
import { verifyQuizToken } from './unsubscribe';
import type { AppEnv } from './env';
import type { LessonQuiz, LessonQuizOption } from './types';

export interface QuizContext {
  enrollmentId: string;
  courseId: string;
  courseTitle: string;
  lessonId: string;
  lessonPosition: number;
  lessonTitle: string;
  quiz: LessonQuiz;
  existingAnswer: {
    selectedOptionId: string;
    isCorrect: boolean;
    answeredAt: string;
  } | null;
}

/**
 * Ověří a rozparsuje JSON kontrolní otázky z `lessons.quiz_json`.
 * Vrací `null`, pokud lekce otázku nemá nebo je JSON neplatný.
 */
export function parseLessonQuiz(raw: string | null | undefined): LessonQuiz | null {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  const obj = data as Record<string, unknown>;
  if (typeof obj.id !== 'string' || !obj.id.trim() || obj.id !== obj.id.trim()) return null;
  if (typeof obj.question !== 'string' || !obj.question.trim()) return null;
  if (typeof obj.correct_option_id !== 'string' || !obj.correct_option_id.trim() || obj.correct_option_id !== obj.correct_option_id.trim()) return null;
  if (typeof obj.explanation !== 'string' || !obj.explanation.trim()) return null;
  if (!Array.isArray(obj.options) || obj.options.length < 2) return null;

  const options: LessonQuizOption[] = [];
  const seenIds = new Set<string>();
  for (const item of obj.options) {
    if (!item || typeof item !== 'object') return null;
    const o = item as Record<string, unknown>;
    if (typeof o.id !== 'string' || !o.id.trim() || o.id !== o.id.trim() || seenIds.has(o.id)) return null;
    if (typeof o.text !== 'string' || !o.text.trim()) return null;
    seenIds.add(o.id);
    options.push({ id: o.id, text: o.text.trim() });
  }
  if (!seenIds.has(obj.correct_option_id)) return null;

  return {
    id: obj.id,
    question: obj.question.trim(),
    options,
    correct_option_id: obj.correct_option_id,
    explanation: obj.explanation.trim(),
  };
}

/** Načte kontext kontrolní otázky pro stránku `/kviz/[token]` a endpoint `/api/quiz/[token]`. */
export async function loadQuizContext(env: AppEnv, token: string): Promise<QuizContext | null> {
  const verified = await verifyQuizToken(token, env.JWT_SECRET);
  if (!verified) return null;

  const row = await getOne<{
    enrollment_id: string;
    course_id: string;
    course_title: string;
    lesson_id: string;
    lesson_position: number;
    lesson_title: string;
    quiz_json: string | null;
  }>(
    env.DB,
    `SELECT e.id AS enrollment_id, c.id AS course_id, c.title AS course_title,
            l.id AS lesson_id, l.position AS lesson_position, l.title AS lesson_title,
            l.quiz_json
     FROM enrollments e
     JOIN users u ON u.id = e.user_id AND u.deleted_at IS NULL
     JOIN courses c ON c.id = e.course_id
     JOIN lessons l ON l.id = ? AND l.course_id = e.course_id
     WHERE e.id = ?`,
    verified.lessonId,
    verified.enrollmentId,
  );
  if (!row) return null;

  const quiz = parseLessonQuiz(row.quiz_json);
  if (!quiz) return null;

  const existing = await getOne<{
    selected_option_id: string;
    is_correct: number;
    answered_at: string;
  }>(
    env.DB,
    `SELECT selected_option_id, is_correct, answered_at
     FROM lesson_quiz_answers
     WHERE enrollment_id = ? AND lesson_id = ? AND question_id = ?`,
    row.enrollment_id,
    row.lesson_id,
    quiz.id,
  );

  return {
    enrollmentId: row.enrollment_id,
    courseId: row.course_id,
    courseTitle: row.course_title,
    lessonId: row.lesson_id,
    lessonPosition: row.lesson_position,
    lessonTitle: row.lesson_title,
    quiz,
    existingAnswer: existing
      ? {
          selectedOptionId: existing.selected_option_id,
          isCorrect: existing.is_correct === 1,
          answeredAt: existing.answered_at,
        }
      : null,
  };
}

export type SaveQuizResult =
  | { ok: true; isCorrect: boolean; alreadyAnswered: boolean }
  | { ok: false; error: 'option' };

/**
 * Uloží první odpověď čtenáře na kontrolní otázku lekce.
 * Opakované odeslání ponechá původní odpověď (měříme skutečné první porozumění).
 */
export async function saveQuizAnswer(
  env: AppEnv,
  ctx: QuizContext,
  selectedOptionId: string,
): Promise<SaveQuizResult> {
  const validIds = new Set(ctx.quiz.options.map((o) => o.id));
  if (!validIds.has(selectedOptionId)) return { ok: false, error: 'option' };

  const isCorrect = selectedOptionId === ctx.quiz.correct_option_id;
  const res = await run(
    env.DB,
    `INSERT INTO lesson_quiz_answers (id, enrollment_id, lesson_id, question_id, selected_option_id, is_correct, answered_at)
     VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(enrollment_id, lesson_id, question_id) DO NOTHING`,
    generateId(),
    ctx.enrollmentId,
    ctx.lessonId,
    ctx.quiz.id,
    selectedOptionId,
    isCorrect ? 1 : 0,
  );

  return {
    ok: true,
    isCorrect,
    alreadyAnswered: res.meta.changes === 0,
  };
}
