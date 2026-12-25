# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Ran Wright's personal portfolio: SvelteKit (Svelte 4) and Tailwind, prerendered and deployed on Vercel (`adapter-vercel`, Node.js 24.x). Vercel builds a preview for each PR. Icons come from `@iconify/svelte`.

## Layout

- One route, `/`. Other pages return only as they serve lead generation (issue #31). There is no API layer.
- Data is static JSON in `src/lib/data/`, imported in `+page.server.js` and returned from `load()`. A new page follows the same pattern.
- The homepage reads `about.json` and `projects.json` (the "Worked with" list). `pnpm validate:data` checks the files that have a schema in `src/lib/data/schemas/`, which does not include those two.
- Components: `Header.svelte`, `Footer.svelte`. Scroll reveal: `src/lib/actions/reveal.js`.
- Dark mode: the `dark` class on `<html>`. Colors are CSS variables in `app.css`, named in `tailwind.config.cjs`.

## Commands

```bash
pnpm dev            # http://localhost:5173
pnpm build
pnpm lint
pnpm format:check
pnpm validate:data
pnpm check          # fails for now: svelte-check is not installed
```

## Rules for Claude

This is a solo portfolio site meant to load fast and stay easy to maintain. Three principles:

1. **Minimize footprint** — no new dependency without asking first; every package is bytes shipped to visitors. Prefer existing Tailwind utilities over new custom CSS in `app.css`.
2. **Readability** — clear naming and structure over clever abstractions. This codebase is small; keep it easy to scan.
3. **Clean and minimal, don't break things** — delete dead code rather than commenting it out. Verify `pnpm build` still succeeds after structural changes.

## Brand

This is a **personal** portfolio for Ran Wright — there is no separate company/agency brand. Do not introduce a business name, logo, or domain distinct from the personal identity (no "DataZen" or similar). Copy should read in first person ("I help...", not "Our experts..."). Assets: `static/images/me.webp` (headshot), `static/images/brand_logo.svg` / `brand_logo_white.svg` (personal mark, light/dark variants).

The site's purpose is lead generation and building professional authority: every page should reinforce one coherent story (who Ran is, proof of work, how to get in touch), not read as a stitched-together set of independent templates. When adding content, prefer real, verifiable material (actual projects, actual links) over placeholder text — placeholder content that ships to production (e.g. "Purpose A", fake contact info) actively undermines the site's purpose.

Before calling a change done, review it from two more angles: as a prospective client (is it clear what Ran offers, is it believable, is contacting easy?) and as a sales operator (does it strengthen Ran's personal brand?).

PR descriptions follow `.github/pull_request_template.md` (`gh pr create --body` skips it, so copy its headings). Keep each PR small enough for a person to review in one sitting. A PR that finishes an issue says `Closes #N`, so merging into `master` closes it; use `Part of #N` if work remains.

Score each PR from 1 to 10: the issue's checks pass, the diff is minimal, no dead code or stale docs remain, and the client and sales views hold. A failing build, lint or data check caps the score at 6.

- 6 or lower: fix before asking for review.
- 7 or 8: a person reviews before merge.
- 9 or 10: may later merge without review, once CI runs the checks and a separate reviewer gives the score. Until then a person reviews these too.
- Changes to agent settings, permissions, CI or published claims always need a person.
