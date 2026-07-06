"use client";

import { CheckCircle2, Circle } from "lucide-react";
import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";
import type { Lesson } from "@/lessons/types";

export function ChapterCard({ lesson }: { lesson: Lesson }) {
  const { isLessonComplete } = useProgress();
  const complete = isLessonComplete(
    lesson.slug,
    lesson.exercises.map((e) => e.id),
  );

  return (
    <Link
      href={`/lessons/${lesson.slug}`}
      className="group flex items-start gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)]/60 p-5 transition-colors hover:border-[var(--color-accent)]/50"
    >
      {complete ? (
        <CheckCircle2
          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
          aria-hidden
        />
      ) : (
        <Circle
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-muted)]"
          aria-hidden
        />
      )}
      <div>
        <p className="font-mono text-xs text-[var(--color-accent)]">
          Chapter {lesson.chapter}
        </p>
        <h2 className="mt-0.5 font-semibold text-[var(--color-text)] group-hover:text-[var(--color-accent)]">
          {lesson.title}
        </h2>
        <p className="mt-1 text-sm text-[var(--color-muted)]">
          {lesson.summary}
        </p>
      </div>
    </Link>
  );
}
