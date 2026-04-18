# Mini Sentiment Widget

Small React 18 app for the frontend technical assessment: a sentiment feedback widget with 1–5 rating chips, an optional comment field, submit validation (rating required), a “thank you” confirmation that auto-hides after ~3 seconds, and an in-memory summary panel (total submissions, average rating, and the 3 most recent comments).

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed in the terminal (typically `http://localhost:5173`).

## Scripts

- `npm run dev` — Vite dev server
- `npm run build` — Typecheck (`tsc -b`) + production build
- `npm run preview` — Preview the production build
- `npm test` — Run unit tests (Vitest)

## Architecture decisions

- **Vite + React + TypeScript** for a fast, standard SPA toolchain.
- **Tailwind CSS v4** with `@tailwindcss/vite` and a small `@theme` token block for shared colors; dark mode is driven by a `dark` class on `<html>` (see `src/index.css`).
- **State lives in a Zustand store** (`src/store/useSentimentStore.ts`): `selectedRating`, `comment`, `submissions`, `validationError`, and `showConfirmation` (confirmation auto-hides after `COOLDOWN_MS = 3000`).
- **Components are store-driven** (`RatingChips`, `CommentBox`, `SubmitButton`, `SummaryPanel`, `ThemeToggle`): they read and write state via `useSentimentStore` / `useTheme` instead of prop-drilling.
- **Submission behavior**: comment is trimmed on submit; IDs are generated with `crypto.randomUUID()`; submissions are append-only in memory.
- **Optional enhancements (called out in UI)**:
  - **Theme toggle** (`useTheme` + `ThemeToggle`): toggles the `dark` class on `document.documentElement` and persists the choice in `localStorage`.
  - **Unit tests** (Vitest + Testing Library): store behavior (validation, trimming, and confirmation timer with fake timers), `RatingChips` selection/accessibility, and `SummaryPanel` edge cases.

AWS deployment is intentionally out of scope for this repository; you can deploy the `dist/` output from `npm run build` with your preferred hosting setup.
