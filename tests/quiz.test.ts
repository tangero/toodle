import { describe, it, expect } from 'vitest';
import { parseLessonQuiz } from '../src/lib/quiz';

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

  it('odmítne duplicitní id možností nebo chybějící vysvětlení', () => {
    expect(parseLessonQuiz(JSON.stringify({
      ...valid,
      options: [{ id: 'a', text: 'První' }, { id: 'a', text: 'Druhá' }],
      correct_option_id: 'a',
    }))).toBeNull();
    expect(parseLessonQuiz(JSON.stringify({ ...valid, explanation: '   ' }))).toBeNull();
  });
});
