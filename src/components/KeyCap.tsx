import type { ReactNode } from "react";

/** Renders a keyboard-key styled inline element, e.g. <KeyCap>Esc</KeyCap>. */
export function KeyCap({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex min-w-[1.6em] items-center justify-center rounded border border-[var(--color-border)] bg-[var(--color-panel)] px-1.5 py-0.5 font-mono text-[0.85em] text-[var(--color-text)] shadow-[0_1px_0_var(--color-border)]">
      {children}
    </kbd>
  );
}
