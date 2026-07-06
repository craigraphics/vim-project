import type { FC } from "react";
import type { EditorSnapshot, VimMode } from "@/lib/vim-events";

/**
 * How an exercise decides it's complete. Add a new `kind` here to teach a new
 * class of skill — the {@link Exercise} component switches over these.
 */
export type ExerciseGoal =
  | { kind: "cursorAt"; line: number; col: number }
  | { kind: "docEquals"; text: string }
  | { kind: "reachMode"; mode: VimMode }
  | { kind: "predicate"; test: (snapshot: EditorSnapshot) => boolean };

export type ExerciseConfig = {
  /** Stable id, unique within a lesson (used as the progress key). */
  id: string;
  /** What the learner should do. */
  prompt: string;
  /** Starting buffer contents. */
  initialDoc: string;
  /** Completion condition. */
  goal: ExerciseGoal;
  /** Optional message shown on success. */
  successText?: string;
  /** Optional hint (which keys to use). */
  hint?: string;
};

export type Lesson = {
  /** URL slug and progress namespace. */
  slug: string;
  /** 1-based chapter number for ordering/display. */
  chapter: number;
  title: string;
  /** Short blurb for the home page. */
  summary: string;
  /** Prose intro rendered above the exercises. */
  Content: FC;
  exercises: ExerciseConfig[];
};
