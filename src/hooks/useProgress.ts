"use client";

import { useSyncExternalStore } from "react";

const KEY = "vim-hero:progress";

type ProgressData = {
  /** Set of "slug:exerciseId" -> true for completed exercises. */
  completed: Record<string, true>;
  streak: { count: number; last: string | null };
};

const EMPTY: ProgressData = { completed: {}, streak: { count: 0, last: null } };

let cache: ProgressData | null = null;
const listeners = new Set<() => void>();

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Difference in whole days between two YYYY-MM-DD strings (a - b). */
function dayDiff(a: string, b: string): number {
  const ms = Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`);
  return Math.round(ms / 86_400_000);
}

function load(): ProgressData {
  if (cache) return cache;
  if (typeof window === "undefined") {
    cache = EMPTY;
    return cache;
  }
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw
      ? { ...EMPTY, ...(JSON.parse(raw) as ProgressData) }
      : { ...EMPTY };
  } catch {
    cache = { ...EMPTY };
  }
  return cache;
}

function save(next: ProgressData): void {
  cache = next;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }
  for (const l of listeners) l();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Advance the daily streak given the current stored state. */
function nextStreak(streak: ProgressData["streak"]): ProgressData["streak"] {
  const today = todayStr();
  if (streak.last === today) return streak;
  if (streak.last && dayDiff(today, streak.last) === 1) {
    return { count: streak.count + 1, last: today };
  }
  return { count: 1, last: today };
}

export function markExerciseComplete(slug: string, exerciseId: string): void {
  const data = load();
  const key = `${slug}:${exerciseId}`;
  if (data.completed[key]) return; // already done — don't touch the streak again
  save({
    completed: { ...data.completed, [key]: true },
    streak: nextStreak(data.streak),
  });
}

export function resetLesson(slug: string, exerciseIds: string[]): void {
  const data = load();
  const completed = { ...data.completed };
  for (const id of exerciseIds) delete completed[`${slug}:${id}`];
  save({ ...data, completed });
}

export function useProgress() {
  const data = useSyncExternalStore(
    subscribe,
    () => load(),
    () => EMPTY,
  );
  return {
    completed: data.completed,
    streak: data.streak,
    isExerciseComplete: (slug: string, id: string) =>
      Boolean(data.completed[`${slug}:${id}`]),
    isLessonComplete: (slug: string, ids: string[]) =>
      ids.length > 0 &&
      ids.every((id) => Boolean(data.completed[`${slug}:${id}`])),
    markExerciseComplete,
    resetLesson,
  };
}
