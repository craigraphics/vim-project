"use client";

import { Flame, PlayCircle } from "lucide-react";
import Link from "next/link";
import { ChapterCard } from "@/components/ChapterCard";
import { useProgress } from "@/hooks/useProgress";
import { lessons } from "@/lessons/registry";

export default function Home() {
  const { streak, isLessonComplete } = useProgress();

  const firstIncomplete = lessons.find(
    (lesson) =>
      !isLessonComplete(
        lesson.slug,
        lesson.exercises.map((e) => e.id),
      ),
  );

  return (
    <main className="mx-auto max-w-2xl px-6 py-14">
      <header className="mb-10">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[var(--color-text)]">
              Vim Hero
            </h1>
            <p className="mt-1 text-[var(--color-muted)]">
              Learn Vim by doing — one interactive chapter a day.
            </p>
          </div>
          <span
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] px-3 py-2 text-sm"
            title="Daily streak"
          >
            <Flame
              className={`h-4 w-4 ${streak.count > 0 ? "text-amber-400" : "text-[var(--color-muted)]"}`}
              aria-hidden
            />
            <span className="font-semibold text-[var(--color-text)]">
              {streak.count}
            </span>
            <span className="text-[var(--color-muted)]">day streak</span>
          </span>
        </div>

        {firstIncomplete && (
          <Link
            href={`/lessons/${firstIncomplete.slug}`}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--color-accent)] px-4 py-2 font-medium text-[var(--color-editor-bg)] transition-opacity hover:opacity-90"
          >
            <PlayCircle className="h-4 w-4" aria-hidden />
            Continue: {firstIncomplete.title}
          </Link>
        )}
      </header>

      <div className="space-y-3">
        {lessons.map((lesson) => (
          <ChapterCard key={lesson.slug} lesson={lesson} />
        ))}
      </div>
    </main>
  );
}
