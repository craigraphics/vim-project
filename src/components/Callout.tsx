import { Lightbulb } from "lucide-react";
import type { ReactNode } from "react";

/** A highlighted tip/note block used inside lesson prose. */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-4 text-sm text-[var(--color-text)]">
      <Lightbulb
        className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
        aria-hidden
      />
      <div className="[&>p]:m-0 [&_code]:text-[var(--color-accent)]">
        {children}
      </div>
    </div>
  );
}
