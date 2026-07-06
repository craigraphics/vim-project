import type { VimMode } from "@/lib/vim-events";

const LABELS: Record<VimMode, { text: string; className: string }> = {
  normal: {
    text: "NORMAL",
    className: "bg-sky-500/15 text-sky-300 ring-sky-500/30",
  },
  insert: {
    text: "INSERT",
    className: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
  },
  visual: {
    text: "VISUAL",
    className: "bg-amber-500/15 text-amber-300 ring-amber-500/30",
  },
};

export function ModeBadge({ mode }: { mode: VimMode }) {
  const { text, className } = LABELS[mode];
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-xs font-semibold tracking-wider ring-1 ring-inset ${className}`}
    >
      {text}
    </span>
  );
}
