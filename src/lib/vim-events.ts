import type { EditorView } from "@codemirror/view";

/** The Vim modes we track and surface in the UI. */
export type VimMode = "normal" | "insert" | "visual";

/** A snapshot of everything an exercise might check against. */
export type EditorSnapshot = {
  /** Full buffer text. */
  doc: string;
  /** Cursor position: 1-based line, 0-based column. */
  cursor: { line: number; col: number };
  /** Current Vim mode. */
  mode: VimMode;
};

/** Read the buffer text and cursor position out of a CodeMirror view. */
export function readDocAndCursor(
  view: EditorView,
): Pick<EditorSnapshot, "doc" | "cursor"> {
  const { state } = view;
  const head = state.selection.main.head;
  const line = state.doc.lineAt(head);
  return {
    doc: state.doc.toString(),
    cursor: { line: line.number, col: head - line.from },
  };
}

/** Normalize whatever `vim-mode-change` hands us into our VimMode union. */
export function normalizeMode(raw: string | undefined): VimMode {
  if (raw === "insert" || raw === "visual") return raw;
  return "normal";
}
