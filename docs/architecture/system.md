# System architecture

The repository is an npm-workspaces monorepo with three independent Next.js static exports. `apps/web` is mounted at the domain root; the Neil and El Portugués exports are assembled below their stable base paths.

```text
apps/web/out             -> /
apps/neil/out            -> /neil-site/
apps/el-portugues/out    -> /elportugues-site/
```

Analytics is instrumentation rather than runtime infrastructure: each app emits GA4 events through three layers described in `docs/runbooks/analytics.md` — a semantic event catalog, a delegated interaction layer and an attention/health layer. Consent Mode starts denied and no personal data leaves the browser.

A single SQLite file (`infra/sqlite/educacionit.db`, compiled at build time from `schema.sql`/`seed.sql`) provides all content data — no external service, no env vars required to build. `apps/el-portugues` retains its local fallback JSON behavior. n8n workflows are operational assets, not runtime dependencies of the static build.

GitHub Actions builds workspaces independently and assembles artifacts for GitHub Pages. `scripts/build-deploy.sh` produces the equivalent `_site/` directory for Cloudflare Pages.
