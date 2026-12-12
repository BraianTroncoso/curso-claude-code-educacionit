# Main web application

- This workspace owns the domain root: the course home page, portfolio, blog, wiki, and community pages.
- Keep the light and dark themes behaviorally equivalent. The portfolio terminal renders in both.
- `Brand.tsx` embeds EducacionIT's real logo unmodified (same paths/fill as served on educacionit.com) — never recolor it, merge it with other text, or redraw it. Any Claude-branded asset (e.g. the "Claude" entry in `content/colaboradores/`) should use Anthropic's real public icon, not an invented one. Dmeter's accent color (`--signal-dmeter-flash`, the real `#F73D8F` from their own codebase) is scoped to things that are actually Braian Troncoso's or Dmeter's (the "Proyectos destacados" section, his bio) — don't spread it sitewide as a general accent.
- Static files that must exist at the deployed root belong in `public/`, not the repository root.
- Blog articles belong in `content/posts/`; preserve frontmatter and static generation.
- "Experto en IA" wiki entries belong in `content/wiki-ia/` (Spanish only, official sources, update `updated`); see its README. The loader fails the build on invalid frontmatter.
- Collaborators go in `content/colaboradores/`, student projects/features built with Claude go in `content/proyectos-alumnos/`; both render on `/comunidad/`. See each folder's README for the template. The loader fails the build on invalid frontmatter.
- Validate with `npm run build` from the repository root.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
