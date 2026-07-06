import { Callout } from "@/components/Callout";
import { KeyCap } from "@/components/KeyCap";
import type { Lesson } from "./types";

function Content() {
  return (
    <div className="space-y-6 leading-relaxed text-[var(--color-text)]">
      <p>
        The single biggest idea in Vim is <strong>modes</strong>. Unlike an
        ordinary text editor where typing always inserts characters, Vim
        interprets the same keys differently depending on which mode you're in.
        Once this clicks, everything else follows.
      </p>

      <div>
        <h3 className="mb-1 text-lg font-semibold">Normal mode</h3>
        <p className="text-[var(--color-muted)]">
          Where you start, and where you'll spend most of your time. Keys are{" "}
          <em>commands</em>, not text: you move the cursor, delete, copy, and
          paste. Pressing <KeyCap>w</KeyCap> jumps forward one word — it does
          not type a "w".
        </p>
      </div>

      <div>
        <h3 className="mb-1 text-lg font-semibold">Insert mode</h3>
        <p className="text-[var(--color-muted)]">
          The familiar text-editor mode. Here keys type characters like you'd
          expect. You enter it from Normal mode with <KeyCap>i</KeyCap>, and
          leave it with <KeyCap>Esc</KeyCap> to return to Normal mode.
        </p>
      </div>

      <Callout>
        <p>
          The same key, two behaviours: in Normal mode <code>w</code> is "move
          to next word"; in Insert mode <code>w</code> types the letter{" "}
          <code>w</code>. When in doubt, press <KeyCap>Esc</KeyCap> to get back
          to Normal mode.
        </p>
      </Callout>

      <p>
        The exercises below build the muscle memory for switching modes. Watch
        the mode badge in the top-right of each editor as you press keys.
      </p>
    </div>
  );
}

export const introToModes: Lesson = {
  slug: "intro-to-modes",
  chapter: 1,
  title: "Intro to Modes",
  summary: "Vim's core idea: Normal mode for commands, Insert mode for typing.",
  Content,
  exercises: [
    {
      id: "enter-insert",
      prompt: "Enter Insert mode.",
      initialDoc: "The cursor is here. Press i to start typing.",
      goal: { kind: "reachMode", mode: "insert" },
      hint: "Press i.",
      successText: "You're in Insert mode — now you could type text.",
    },
    {
      id: "back-to-normal",
      prompt: "Enter Insert mode with i, then return to Normal mode.",
      initialDoc: "Go to Insert mode, then come back to Normal.",
      goal: { kind: "reachMode", mode: "normal" },
      hint: "Press i, then Esc.",
      successText: "Back in Normal mode. Esc is your safe home key.",
    },
    {
      id: "type-a-word",
      prompt:
        'Make the line read exactly "hello world" by typing in Insert mode.',
      initialDoc: "hello ",
      goal: { kind: "docEquals", text: "hello world" },
      hint: "Press A to append at end of line, type world, then Esc.",
      successText: "Nicely done — you switched modes and edited text.",
    },
  ],
};
