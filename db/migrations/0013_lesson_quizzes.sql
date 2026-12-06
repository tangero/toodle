-- Migration 0013: kontrolní mikro-otázky k lekcím.
-- quiz_json je oddělený od lessons.content_md, aby úprava otázky nezvedala lessons.version
-- a nenarušovala statistiky srozumitelnosti ani vizuální editor lekcí.

ALTER TABLE lessons ADD COLUMN quiz_json TEXT;

CREATE TABLE IF NOT EXISTS lesson_quiz_answers (
  id TEXT PRIMARY KEY,
  enrollment_id TEXT NOT NULL REFERENCES enrollments(id),
  lesson_id TEXT NOT NULL REFERENCES lessons(id),
  question_id TEXT NOT NULL,
  selected_option_id TEXT NOT NULL,
  is_correct INTEGER NOT NULL CHECK (is_correct IN (0, 1)),
  answered_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(enrollment_id, lesson_id, question_id)
);

CREATE INDEX IF NOT EXISTS idx_lesson_quiz_answers_lesson ON lesson_quiz_answers(lesson_id);
