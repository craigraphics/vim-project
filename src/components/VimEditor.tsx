"use client";

import { EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { getCM, vim } from "@replit/codemirror-vim";
import { basicSetup } from "codemirror";
import { useEffect, useRef } from "react";
import {
  type EditorSnapshot,
  normalizeMode,
  readDocAndCursor,
  type VimMode,
} from "@/lib/vim-events";

/** Minimal shape of the CM5-style adapter returned by `getCM`. */
type VimAdapter = {
  on(event: string, handler: (e: { mode?: string }) => void): void;
  off(event: string, handler: (e: { mode?: string }) => void): void;
};

type Props = {
  /** Initial buffer contents. */
  initialDoc: string;
  /** Called on every doc/cursor/mode change with the current snapshot. */
  onSnapshot: (snapshot: EditorSnapshot) => void;
  /** Bump this number to reset the editor back to `initialDoc`. */
  resetSignal?: number;
  /** When true, the buffer cannot be edited. */
  readOnly?: boolean;
};

const editorTheme = EditorView.theme(
  {
    "&": {
      color: "var(--color-text)",
      backgroundColor: "var(--color-editor-bg)",
      fontSize: "15px",
      borderRadius: "0.5rem",
    },
    "&.cm-focused": { outline: "none" },
    ".cm-scroller": {
      fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
      lineHeight: "1.7",
      padding: "0.5rem 0",
    },
    ".cm-content": { caretColor: "var(--color-accent)" },
    ".cm-gutters": {
      backgroundColor: "transparent",
      color: "var(--color-muted)",
      border: "none",
    },
    ".cm-activeLine": { backgroundColor: "rgba(255,255,255,0.03)" },
    ".cm-activeLineGutter": { backgroundColor: "transparent" },
    // Vim block cursor
    ".cm-fat-cursor": {
      backgroundColor: "var(--color-accent) !important",
      color: "var(--color-editor-bg) !important",
    },
    "&:not(.cm-focused) .cm-fat-cursor": {
      background: "none !important",
      outline: "solid 1px var(--color-accent) !important",
      color: "transparent !important",
    },
  },
  { dark: true },
);

export function VimEditor({
  initialDoc,
  onSnapshot,
  resetSignal = 0,
  readOnly = false,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<VimMode>("normal");
  // Keep the latest callback without re-running the setup effect.
  const onSnapshotRef = useRef(onSnapshot);
  onSnapshotRef.current = onSnapshot;

  // biome-ignore lint/correctness/useExhaustiveDependencies: resetSignal intentionally re-creates the view.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    modeRef.current = "normal";

    const emit = (view: EditorView) => {
      const { doc, cursor } = readDocAndCursor(view);
      onSnapshotRef.current({ doc, cursor, mode: modeRef.current });
    };

    const state = EditorState.create({
      doc: initialDoc,
      extensions: [
        vim(), // must precede basicSetup so Vim keys win
        basicSetup,
        editorTheme,
        EditorView.editable.of(!readOnly),
        EditorView.updateListener.of((update) => {
          if (update.docChanged || update.selectionSet) emit(update.view);
        }),
      ],
    });

    const view = new EditorView({ state, parent: host });

    const adapter = getCM(view) as unknown as VimAdapter | null;
    const handleModeChange = (e: { mode?: string }) => {
      modeRef.current = normalizeMode(e?.mode);
      emit(view);
    };
    adapter?.on("vim-mode-change", handleModeChange);

    emit(view);
    view.focus();

    return () => {
      adapter?.off("vim-mode-change", handleModeChange);
      view.destroy();
    };
  }, [initialDoc, readOnly, resetSignal]);

  return (
    <div
      ref={hostRef}
      className="cm-host overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-editor-bg)]"
    />
  );
}
