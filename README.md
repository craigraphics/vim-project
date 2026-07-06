# Vim Hero

Learn Vim by doing — interactive, daily lessons inspired by
[vim-hero.com](https://www.vim-hero.com). Each chapter explains a concept (mode, motion, operator)
and pairs it with hands-on exercises powered by a real Vim engine
([`@replit/codemirror-vim`](https://github.com/replit/codemirror-vim)) running in the browser.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · Biome · CodeMirror 6

## Commands

```bash
npm run dev      # start the dev server (Turbopack)
npm run build    # production build
npm run lint     # biome check
npm run format   # biome format --write
```

## Architecture

The framework is built once; lessons are pure data. Everything (home page, routing, prev/next nav,
progress, streak) is derived from a single registry.

- `src/components/VimEditor.tsx` — CodeMirror + Vim wrapper. Reports `{ doc, cursor, mode }` upward.
- `src/components/Exercise.tsx` — one practice unit; checks an `ExerciseGoal` against editor state.
- `src/lessons/types.ts` — `Lesson` / `ExerciseGoal` types (the extensibility seam).
- `src/lessons/registry.ts` — **the single source of truth**: the ordered list of lessons.
- `src/hooks/useProgress.ts` — localStorage completion + daily streak.

### Goal kinds

An exercise completes when its `goal` is satisfied:

- `{ kind: "reachMode", mode }` — enter a Vim mode (returning to `normal` requires leaving first).
- `{ kind: "cursorAt", line, col }` — move the cursor to a position (1-based line, 0-based col).
- `{ kind: "docEquals", text }` — transform the buffer to exact text.
- `{ kind: "predicate", test }` — custom check against the full snapshot.

## Adding a chapter (do this daily)

1. Create `src/lessons/<slug>.tsx` exporting a `Lesson` — a `Content` component (prose) plus an
   `exercises` array. Copy `intro-to-modes.tsx` as a template.
2. Add it to the `lessons` array in `src/lessons/registry.ts`.

That's it. Routing (`/lessons/<slug>`), the home-page card, prev/next navigation, progress tracking,
and the streak all pick it up automatically.
