# Proyectos de alumnos

Cada archivo `.md` de esta carpeta es una feature o proyecto construido con Claude o Claude Code y aparece listado en `/comunidad/`. El nombre del archivo es el slug: minúsculas, sin acentos y con guiones (`mi-proyecto.md`). Este README no se publica.

## Cómo agregar tu proyecto

1. Creá una rama y copiá la plantilla de abajo en un archivo nuevo.
2. Completá todo el frontmatter. El build falla si falta un campo o si `date` no tiene formato AAAA-MM-DD.
3. `repo_link` puede apuntar a **tu propio repositorio** (un proyecto externo que hiciste con Claude) **o** a una carpeta/PR **dentro de este mismo repo** (una feature que le sumaste acá) — las dos opciones son válidas.
4. `author` es tu nombre o el slug de tu archivo en `content/colaboradores/` (no hace falta que ya exista esa entrada).
5. Escribí una descripción corta de qué construiste y cómo usaste Claude/Claude Code.
6. Corré `npm run build` y abrí un PR.

## Plantilla

```markdown
---
title: Nombre de tu proyecto o feature
author: Tu Nombre
repo_link: https://github.com/tu-usuario/tu-repo
claude_feature: Subagentes            # ej: Hooks, Skills, MCP, Subagentes, Slash commands
date: 2026-12-10
---

Qué construiste y cómo usaste Claude o Claude Code para hacerlo.
```
