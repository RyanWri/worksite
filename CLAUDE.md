# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **SvelteKit portfolio/business website** deployed on Vercel. It's a modern, responsive web application built with component-based architecture, styled with Tailwind CSS, and featuring dark mode support.

## Tech Stack

- **Framework**: SvelteKit (full-stack Svelte framework)
- **Styling**: Tailwind CSS with dark mode (selector-based), PostCSS, autoprefixer
- **Deployment**: Vercel (Node.js 24.x runtime via `@sveltejs/adapter-vercel`)
- **Icons**: Iconify/svelte for icon rendering
- **Animation**: Neoconfetti for confetti effects
- **Database**: Vercel KV for caching/data storage

## Data Architecture

The site uses a **JSON-based static data model**:

1. **Data Source**: JSON files in `src/lib/data/`
2. **Data Loading**: A page `.server.js` file imports the JSON directly and returns it from `load()`
3. **Usage**: Data is passed to the page via the `load()` function return value

**Example flow**: `src/lib/data/about.json` → `src/routes/+page.server.js` imports it → `src/routes/+page.svelte` uses `data.about`

The site is currently being reduced to a single homepage (see issue #31). It has been trimmed to just `/`; other routes and the former `src/routes/api/*` endpoint layer were removed to shrink the bundle. Re-introduce pages only as the site is rebuilt toward its lead-generation mission.

## Routes

- `/` — personal homepage (hero, trusted-by, featured work, follow/CTA). Data: `about.json` + `projects.json`, imported directly in `+page.server.js`. Contact CTAs are `mailto:` links.

## Common Commands

```bash
# Development
pnpm dev              # Start dev server (runs on http://localhost:5173)
pnpm dev -- --open   # Start dev server and open in browser

# Building
pnpm build           # Build for production
pnpm preview         # Preview production build locally

# Code Quality
pnpm check          # Type-check with Svelte and TypeScript
pnpm lint           # ESLint
pnpm format:check   # Prettier check
pnpm check:watch    # Type-check in watch mode (auto-rerun on changes)
```

## Key Development Concepts

### Routing (SvelteKit Conventions)

- Files in `src/routes/` define URL paths
- `+page.svelte` = page component
- `+page.server.js` = server-side data loading (runs server-side only)
- `+layout.svelte` = shared layout wrapping child pages
- `+error.svelte` = error page

### Styling

- Tailwind CSS utility classes for styling
- Dark mode via `darkMode: "selector"` (add `class="dark"` to element to enable)
- Custom Tailwind config in `tailwind.config.cjs` with custom animations (wiggle)
- PostCSS processes Tailwind before output

### Components

Shared Svelte components live in `src/lib/components/`. Components receive props for configuration and render reactively. Notable components:

- `Header.svelte` - Navigation and branding
- `Footer.svelte` - Footer links and info
- `SkillsIconGrid.svelte` - Skills visualization
- `Project.svelte` - Individual project display

## Important Patterns

**Adding a New Page**:

1. Create `src/routes/page-name/+page.svelte`
2. If it needs data, import the JSON from `src/lib/data/` in `src/routes/page-name/+page.server.js` and return it from `load()` (no API layer; `src/routes/api/` was removed)

**Adding a New Data File**: create the JSON in `src/lib/data/` and import it directly in the page's `+page.server.js`.

## Deployment

Deployed on **Vercel** with these considerations:

- Production build outputs to `.vercel` directory
- `svelte.config.js` uses `@sveltejs/adapter-vercel` with Node.js 24.x runtime
- Environment variables go in `.env.local` (git-ignored)
- Vercel KV can be accessed via `@vercel/kv` package if needed

## Type Checking

Use `pnpm check` before committing. This runs:

- `svelte-kit sync` - Generates types for routes
- `svelte-check` - Type checks all Svelte components and TypeScript files

Watch mode with `pnpm check:watch` is useful during development.

## Rules for Claude

This is a solo portfolio site meant to load fast and stay easy to maintain. Three principles:

1. **Minimize footprint** — no new dependency without asking first; every package is bytes shipped to visitors. Prefer existing Tailwind utilities over new custom CSS in `app.css`.
2. **Readability** — clear naming and structure over clever abstractions. This codebase is small; keep it easy to scan.
3. **Clean and minimal, don't break things** — delete dead code rather than commenting it out. Verify `pnpm build` still succeeds after structural changes.

## Brand

This is a **personal** portfolio for Ran Wright — there is no separate company/agency brand. Do not introduce a business name, logo, or domain distinct from the personal identity (no "DataZen" or similar). Copy should read in first person ("I help...", not "Our experts..."). Assets: `static/images/me.webp` (headshot), `static/images/brand_logo.svg` / `brand_logo_white.svg` (personal mark, light/dark variants).

The site's purpose is lead generation and building professional authority: every page should reinforce one coherent story (who Ran is, proof of work, how to get in touch), not read as a stitched-together set of independent templates. When adding content, prefer real, verifiable material (actual projects, actual links) over placeholder text — placeholder content that ships to production (e.g. "Purpose A", fake contact info) actively undermines the site's purpose.

Before calling a change done, review it from two more angles: as a prospective client (is it clear what Ran offers, is it believable, is contacting easy?) and as a sales operator (does it strengthen Ran's personal brand?).

Every PR description ends with a score from 1 to 10 and one line of reasons. Judge: the issue's checks pass, the diff is minimal, no dead code or stale docs remain, and the client and sales views hold. A failing build, lint or data check caps the score at 7. Do not merge below 8.
