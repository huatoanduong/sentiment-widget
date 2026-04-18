# Mini Sentiment Widget

Small React 18 app for the WOGAA frontend technical assessment: a sentiment feedback widget with rating chips, a comment field, submit validation, a short post-submit cooldown, and an in-memory summary panel.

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
- `npm test` — Vitest unit tests

## Architecture decisions

- **Vite + React + TypeScript** for a fast, standard SPA toolchain.
- **Tailwind CSS v4** with the Vite plugin and a small `@theme` token block for shared colors; `dark:` is driven by a `dark` class on `<html>` (see `src/index.css`).
- **State and rules live in `useSubmissions`**: validation, trimming comments on submit only, append-only submissions, cooldown timer with `useRef` + cleanup on unmount, and `useCallback` handlers for stable references to memoized child components.
- **Presentation components** (`RatingChips`, `CommentBox`, `SubmitButton`, `SummaryPanel`) stay mostly dumb; `App.tsx` wires layout and passes props from the hook.
- **Cooldown UX**: the form controls sit in a `<fieldset disabled={isOnCooldown}>` so native grouping disables inputs and the submit button together during the ~3s cooldown.
- **Optional enhancements (called out in UI)**:
  - **Theme toggle** (`useTheme` + `ThemeToggle`): toggles the `dark` class on `document.documentElement` and persists the choice in `localStorage`.
  - **Unit tests** (Vitest + Testing Library): hook behavior (validation, cooldown with fake timers), `RatingChips` accessibility/selection, and `SummaryPanel` edge cases.

AWS deployment is intentionally out of scope for this repository; you can deploy the `dist/` output from `npm run build` with your preferred hosting setup.
