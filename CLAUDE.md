# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository overview

**EducacionIT Claude Academy** — teaching repo for the "Automatización con Claude y Claude Code" course. npm-workspaces monorepo (`apps/*`) containing three independently deployed, statically exported Next.js 16 sites that share one toolchain and lockfile:

| Workspace | Path | Deployed to | Purpose |
| --- | --- | --- | --- |
| `cv` | `apps/web/` | domain root | EducacionIT Claude Academy: course home, portfolio, blog, "Experto en IA" wiki, community (`/comunidad/`) |
| `neil-landing` | `apps/neil/` | `/neil-site/` | Client landing page (Neil Climatizadores), multilingual |
| `elportugues-landing` | `apps/el-portugues/` | `/elportugues-site/` | Client landing page (El Portugués) |

Every app builds with `output: 'export'`, `trailingSlash: true`, and a fixed `basePath` (`''`, `/neil-site`, `/elportugues-site` respectively) — see each app's `next.config.js`. Never change these without updating the deployment assembly.

## Commands

```bash
nvm use              # Node 20 (required)
npm ci                # install from the root lockfile only
npm run doctor        # validate required files/scripts + Node version, then check:root
npm run dev           # run apps/web (cv) on :3000
npm run dev:neil      # run apps/neil
npm run dev:elportugues  # run apps/el-portugues
npm run build         # build apps/web only (runs prebuild: scripts/sync-mortgage-data.mjs)
npm run build:neil
npm run build:elportugues
npm run build:all     # build all three workspaces in sequence
npm run check         # doctor + build:all + smoke-static — run before handing off any change
npm run check:static  # verify expected out/ files exist per app (no build)
npm run check:root    # enforce the allowed set of root-level entries
npm run lint          # eslint apps
npm run format        # prettier --write over html/css/js/ts/tsx/json
npm run deploy        # scripts/build-deploy.sh -> produces _site/ (Cloudflare Pages)
```

There is no test suite (no Jest/Vitest/Playwright config) — correctness is enforced via `npm run doctor`, `npm run build:all`/per-app `next build`, `npm run check:static`, and `npm run lint`. To validate a single app, run that app's own `npm run build`/`npm run lint` from the repo root (workspace-scoped), not `next build` inside `apps/*` directly, since `prebuild` hooks and shared config are wired through the root scripts.

## Architecture

- **Static assembly, not a running server.** GitHub Actions (`.github/workflows/deploy.yml`) builds the three workspaces independently, then assembles their `out/` artifacts into the final site and publishes to `gh-pages`. `scripts/build-deploy.sh` produces the equivalent `_site/` layout for Cloudflare Pages. `apps/web/out` → `/`, `apps/neil/out` → `/neil-site/`, `apps/el-portugues/out` → `/elportugues-site/`.
- **Content lives in a single SQLite file, compiled at build time.** `infra/sqlite/schema.sql` + `seed.sql` are the source of truth (plain text, diffable); `node scripts/build-sqlite-db.mjs` compiles them into the gitignored `infra/sqlite/educacionit.db` as a `prebuild`/`predev` step in all 3 apps. No external service, no env vars, no migration ceremony — edit the `.sql` files directly. `apps/el-portugues` still keeps a local fallback JSON merged under the SQLite config for resilience.
- **n8n workflows (`automation/n8n/`) are operational assets**, not part of the static build. Scrub credentials before committing exports; reference connections by name/placeholder only.
- **Root allowlist is enforced.** `scripts/check-root.mjs` fails the build if a root-level file/dir isn't in its known set — new durable files go inside an existing domain directory (`apps/`, `docs/`, `scripts/`, `infra/`, `automation/`), not the repo root.
- **`apps/web` internals**: `src/app/` is the Next.js App Router tree (home, blog, portfolio, `experto-ia` wiki, `comunidad`, `agenthub`, `recursos`, `privacidad`, `offline`); `src/lib/queries/` wraps SQLite reads (`better-sqlite3`, build-time only); `scripts/sync-knowledge.ts` and root `scripts/sync-mortgage-data.mjs` (run as `prebuild`) pull/generate data consumed at build time. Three parallel `content/` folders follow the same pattern (frontmatter validated at build time, a loader in `src/lib/`, a listing + detail page) and are the mechanism for the course to grow over time: `content/posts/` (blog), `content/wiki-ia/` ("Experto en IA" glossary), and `content/colaboradores/` + `content/proyectos-alumnos/` (who contributed to this repo and what they built with Claude, rendered on `/comunidad/`) — students add themselves/their project by adding a file and opening a PR, see each folder's README.
- **Third-party brand assets are not ours to restyle.** `Brand.tsx` embeds EducacionIT's real, unmodified logo (same file served on educacionit.com) — don't recolor it, merge it with other text, or invent a variant. If you add a Claude-branded asset, use Anthropic's real public icon rather than a custom mark. Dmeter's accent color (`--signal-dmeter-flash`) is scoped to content that is actually Braian Troncoso's or Dmeter's (currently just the "Proyectos destacados" section) — it is not a general-purpose site accent.
  - **Theme system**: `src/contexts/ThemeContext.tsx` toggles `dark`/`light` via a class on `<html>` (`dark`, or `light` + `light-mode`), persisted to `localStorage`. Two parallel CSS-variable systems key off `html.light-mode`: `src/app/globals.css` (`--bg`, `--text`, `--primary`, etc., plus a long tail of per-utility-class light-mode overrides) and `src/app/signal.css` (the "EducacionIT Signal" design tokens — `--signal-*` — used by Navbar/Footer/CommandPalette/terminal dock). `ConsultingHero.tsx`'s `THEME_CONFIG` and `Navbar.tsx`'s `THEME_ICONS` are both keyed by theme value and must stay exhaustive over `Theme`'s union if it's ever extended. Keep light/dark behaviorally equivalent — the portfolio terminal (`src/components/cv/Terminal.tsx`) renders in both and is intentionally theme-agnostic in its own styling.
- **Client sites (`apps/neil`, `apps/el-portugues`)** must preserve their base path, trailing slashes, and static export config. Copy is multilingual in `apps/neil`; update every locale together when changing copy. Client-facing browser config lives in `.env.local`, documented with placeholders in `.env.example` — `NEXT_PUBLIC_*` values are public (embedded in the browser bundle), never put secrets there.

## Working in this repo with Claude Code

- **`AGENTS.md` files are edit-protected.** A `PreToolUse` hook (`.claude/hooks/proteger-agents.sh`) denies any `Edit`/`Write` to a path containing `AGENTS.md`, at any level of the repo, unless EducacionIT explicitly approves it first. Don't retry the same edit — ask for approval instead.
- **`review-pr` skill**: run before merging any change in `apps/web`, `apps/neil`, or `apps/el-portugues`. It diffs against a base branch and checks it against `.claude/skills/review-pr/resources/checklist-riesgos.md` (no secrets hardcoded, no unreviewed edits to `infra/sqlite/schema.sql`/`seed.sql`, local `npm run check` passes, etc.).
- **`content-reviewer` agent**: read-only pass over visible text (typos, tone drift, unverifiable claims like prices/hours/contact info) — use after any content change, before committing.

## Documentation map

- `docs/architecture/system.md` — system boundaries/deployment flow (summarized above).
- `docs/product/overview.md` — applications and ownership.
- `docs/decisions/` — durable architecture decisions (ADRs).
- `docs/runbooks/` — development, deployment, analytics, secrets runbooks.
- `docs/archive/` — superseded/historical material.
- Nearest `AGENTS.md` (root and per-app under `apps/*/AGENTS.md`) is the operational contract — read it before editing that workspace.

## Conventions

- Node.js 20 only; install exactly from the root lockfile (`npm ci`), never a per-app lockfile.
- TypeScript + existing component patterns; strict mode is on in `tsconfig.base.json`.
- Do not commit generated Next.js output (`out/`, `.next/`) or `_site/` — deployment artifacts live on `gh-pages` or in Cloudflare build output only.
- Preserve `output/`, `tmp/`, and unrelated worktree changes.
- Rotate any credential immediately if it lands in git history; deleting the file afterward is not sufficient.
