import { describe, it, expect, vi } from 'vitest';
import { loadQuizContext, parseLessonQuiz, saveQuizAnswer, type QuizContext } from '../src/lib/quiz';
import { createQuizToken } from '../src/lib/unsubscribe';
import type { AppEnv } from '../src/lib/env';

describe('parseLessonQuiz', () => {
  const valid = {
    id: 'b1-q1',
    question: 'Co platí pro dočasný chat?',
    options: [
      { id: 'a', text: 'Zůstane jen v prohlížeči.' },
      { id: 'b', text: 'Odchází na servery výrobce.' },
    ],
    correct_option_id: 'b',
    explanation: 'Text odchází na servery výrobce.',
  };

  it('rozparsuje platný JSON kontrolní otázky', () => {
    expect(parseLessonQuiz(JSON.stringify(valid))).toEqual(valid);
  });

  it('vrátí null pro prázdný vstup nebo neplatný JSON', () => {
    expect(parseLessonQuiz(null)).toBeNull();
    expect(parseLessonQuiz('')).toBeNull();
    expect(parseLessonQuiz('{neplatny')).toBeNull();
  });

  it('odmítne otázku s méně než dvěma možnostmi nebo neplatným correct_option_id', () => {
    expect(parseLessonQuiz(JSON.stringify({ ...valid, options: [{ id: 'a', text: 'Jen jedna' }], correct_option_id: 'a' }))).toBeNull();
    expect(parseLessonQuiz(JSON.stringify({ ...valid, correct_option_id: 'z' }))).toBeNull();
  });

  it('odmítne duplicitní id možností, id s okrajovými mezerami nebo chybějící vysvětlení', () => {
    expect(parseLessonQuiz(JSON.stringify({
      ...valid,
      options: [{ id: 'a', text: 'První' }, { id: 'a', text: 'Druhá' }],
      correct_option_id: 'a',
    }))).toBeNull();
    expect(parseLessonQuiz(JSON.stringify({
      ...valid,
      options: [{ id: 'a', text: 'První' }, { id: 'b ', text: 'Druhá' }],
      correct_option_id: 'b ',
    }))).toBeNull();
    expect(parseLessonQuiz(JSON.stringify({ ...valid, explanation: '   ' }))).toBeNull();
  });
});

describe('saveQuizAnswer & loadQuizContext', () => {
  const ctx: QuizContext = {
    enrollmentId: '01HZXK3V5N8Q2R7T9W4YB6C0DE',
    courseId: 'course-1',
    courseTitle: 'Bezpečně s AI',
    lessonId: 'lesson-1',
    lessonPosition: 1,
    lessonTitle: 'Lekce 1',
    quiz: {
      id: 'b1-q1',
      question: 'Co platí?',
      options: [
        { id: 'a', text: 'A' },
        { id: 'b', text: 'B' },
      ],
      correct_option_id: 'b',
      explanation: 'Protože B.',
    },
    existingAnswer: null,
  };

  it('první odeslání uloží odpověď a druhé ponechá původní (ON CONFLICT DO NOTHING)', async () => {
    const runMock = vi.fn()
      .mockResolvedValueOnce({ meta: { changes: 1 } })
      .mockResolvedValueOnce({ meta: { changes: 0 } });
    const env = {
      DB: { prepare: () => ({ bind: () => ({ run: runMock }) }) },
    } as unknown as AppEnv;

    const first = await saveQuizAnswer(env, ctx, 'a');
    expect(first).toEqual({ ok: true, isCorrect: false, alreadyAnswered: false });

    const second = await saveQuizAnswer(env, ctx, 'b');
    expect(second).toEqual({ ok: true, isCorrect: true, alreadyAnswered: true });

    const invalid = await saveQuizAnswer(env, ctx, 'neexistuje');
    expect(invalid).toEqual({ ok: false, error: 'option' });
  });

  it('odkaz s lekcí z jiného kurzu neotevře otázku (SQL kontroluje l.course_id = e.course_id)', async () => {
    const prepareMock = vi.fn(() => ({
      bind: () => ({ first: vi.fn().mockResolvedValue(null) }),
    }));
    const env = {
      JWT_SECRET: 'test-secret',
      DB: { prepare: prepareMock },
    } as unknown as AppEnv;

    const token = await createQuizToken('01HZXK3V5N8Q2R7T9W4YB6C0DE', 'lekce-jineho-kurzu', 'test-secret');
    const loaded = await loadQuizContext(env, token);
    expect(loaded).toBeNull();
    const firstCall = prepareMock.mock.calls[0] as unknown as [string];
    expect(firstCall[0]).toContain('l.course_id = e.course_id');
  });
});
