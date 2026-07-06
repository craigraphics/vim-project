import { introToModes } from "./intro-to-modes";
import type { Lesson } from "./types";

/**
 * The ordered list of all lessons. This is the single source of truth:
 * the home page, routing, prev/next navigation, and progress all derive
 * from it. To add a chapter, create a `*.tsx` lesson and add it here.
 */
export const lessons: Lesson[] = [introToModes];

export function getLesson(slug: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function lessonNeighbors(slug: string): {
  prev: Lesson | null;
  next: Lesson | null;
} {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? lessons[index - 1] : null,
    next: index < lessons.length - 1 ? lessons[index + 1] : null,
  };
}
