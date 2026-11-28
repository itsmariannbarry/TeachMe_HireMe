import type { SQLiteDatabase } from 'expo-sqlite';

export type Completion = {
  courseId: string;
  lessonId: string;
};

export async function initialiseProgress(database: SQLiteDatabase) {
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS lesson_completions (
      course_id TEXT NOT NULL,
      lesson_id TEXT NOT NULL,
      PRIMARY KEY (course_id, lesson_id)
    );
  `);
}

export function readProgress(database: SQLiteDatabase) {
  return database.getAllAsync<Completion>(
    'SELECT course_id AS courseId, lesson_id AS lessonId FROM lesson_completions',
  );
}

export async function saveCompletion(database: SQLiteDatabase, completion: Completion) {
  await database.runAsync(
    `INSERT INTO lesson_completions (course_id, lesson_id) VALUES (?, ?)
     ON CONFLICT (course_id, lesson_id) DO NOTHING`,
    completion.courseId,
    completion.lessonId,
  );
}
