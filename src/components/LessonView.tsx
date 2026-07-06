"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, Home } from "lucide-react";
import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";
import { getLesson, lessonNeighbors } from "@/lessons/registry";
import { Exercise } from "./Exercise";

export function LessonView({ slug }: { slug: string }) {
  const lesson = getLesson(slug);
  const { isLessonComplete } = useProgress();

  if (!lesson) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-center">
        <p className="text-[var(--color-muted)]">Lesson not found.</p>
        <Link
          href="/"
          className="mt-4 inline-block text-[var(--color-accent)] hover:underline"
        >
          Back to lessons
        </Link>
      </div>
    );
  }

  const { prev, next } = lessonNeighbors(slug);
  const complete = isLessonComplete(
    slug,
    lesson.exercises.map((e) => e.id),
  );

  return (
    <article className="mx-auto max-w-2xl px-6 py-10">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
      >
        <Home className="h-4 w-4" aria-hidden /> All lessons
      </Link>

      <header className="mb-8">
        <p className="font-mono text-xs text-[var(--color-accent)]">
          Chapter {lesson.chapter}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[var(--color-text)]">
          {lesson.title}
        </h1>
      </header>

      <lesson.Content />

      <div className="mt-10 space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-muted)]">
          Practice
        </h2>
        {lesson.exercises.map((exercise, index) => (
          <Exercise
            key={exercise.id}
            slug={slug}
            exercise={exercise}
            index={index}
          />
        ))}
      </div>

      {complete && (
        <div className="mt-8 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-300">
          <CheckCircle2 className="h-5 w-5" aria-hidden />
          <span className="text-sm font-medium">
            Chapter complete — great work!
          </span>
        </div>
      )}

      <nav className="mt-10 flex items-center justify-between border-t border-[var(--color-border)] pt-6">
        {prev ? (
          <Link
            href={`/lessons/${prev.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/lessons/${next.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] transition-colors hover:underline"
          >
            {next.title} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        ) : (
          <span className="text-sm text-[var(--color-muted)]">
            More chapters coming soon
          </span>
        )}
      </nav>
    </article>
  );
}
