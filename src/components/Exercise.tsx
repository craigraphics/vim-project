"use client";

import { Check, RotateCcw } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { useProgress } from "@/hooks/useProgress";
import type { ExerciseConfig, ExerciseGoal } from "@/lessons/types";
import type { EditorSnapshot } from "@/lib/vim-events";
import { ModeBadge } from "./ModeBadge";
import { VimEditor } from "./VimEditor";

/** Pure check for goals that only depend on the current snapshot. */
function matchesGoal(
  goal: ExerciseGoal,
  s: EditorSnapshot,
  leftNormal: boolean,
): boolean {
  switch (goal.kind) {
    case "cursorAt":
      return s.cursor.line === goal.line && s.cursor.col === goal.col;
    case "docEquals":
      return s.doc === goal.text;
    case "reachMode":
      // Returning to normal only counts once you've actually left it.
      if (goal.mode === "normal") return leftNormal && s.mode === "normal";
      return s.mode === goal.mode;
    case "predicate":
      return goal.test(s);
  }
}

export function Exercise({
  slug,
  exercise,
  index,
}: {
  slug: string;
  exercise: ExerciseConfig;
  index: number;
}) {
  const { isExerciseComplete, markExerciseComplete } = useProgress();
  const done = isExerciseComplete(slug, exercise.id);

  const [mode, setMode] = useState<EditorSnapshot["mode"]>("normal");
  const [resetSignal, setResetSignal] = useState(0);
  const leftNormalRef = useRef(false);

  const handleSnapshot = useCallback(
    (snapshot: EditorSnapshot) => {
      setMode(snapshot.mode);
      if (snapshot.mode !== "normal") leftNormalRef.current = true;
      if (matchesGoal(exercise.goal, snapshot, leftNormalRef.current)) {
        markExerciseComplete(slug, exercise.id);
      }
    },
    [exercise.goal, exercise.id, slug, markExerciseComplete],
  );

  const reset = useCallback(() => {
    leftNormalRef.current = false;
    setResetSignal((n) => n + 1);
  }, []);

  return (
    <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-panel)]/60 p-4">
      <header className="mb-3 flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs text-[var(--color-muted)]">
            Exercise {index + 1}
          </p>
          <p className="mt-0.5 text-sm text-[var(--color-text)]">
            {exercise.prompt}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <ModeBadge mode={mode} />
          {done && (
            <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-300 ring-1 ring-inset ring-emerald-500/30">
              <Check className="h-3 w-3" aria-hidden /> Done
            </span>
          )}
        </div>
      </header>

      <VimEditor
        initialDoc={exercise.initialDoc}
        onSnapshot={handleSnapshot}
        resetSignal={resetSignal}
      />

      <footer className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-[var(--color-muted)]">
          {done && exercise.successText ? (
            <span className="text-emerald-300">{exercise.successText}</span>
          ) : (
            exercise.hint && <span>Hint: {exercise.hint}</span>
          )}
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-2.5 py-1 text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden /> Reset
        </button>
      </footer>
    </section>
  );
}
