# Main web application

- This workspace owns the domain root, portfolio, consulting pages, blog and tools.
- Keep the light and dark themes behaviorally equivalent. The portfolio terminal renders in both.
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
