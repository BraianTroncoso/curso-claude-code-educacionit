# Content database

Todo el contenido dinámico de las 3 apps (CV, consultoría, blog, videoteca,
calculadoras, catálogo de Neil, config de El Portugués) vive acá como un único
archivo SQLite, generado en build-time a partir de dos archivos de texto plano
versionados en git:

- `schema.sql` — todos los `CREATE TABLE` (incluye foreign keys reales con
  `ON DELETE CASCADE`).
- `seed.sql` — todos los `INSERT`, representando el estado actual del
  contenido (no un historial de cambios).

El archivo binario `educacionit.db` **no se trackea en git** (está en
`.gitignore`) — se regenera siempre desde estos dos archivos al correr
`node scripts/build-sqlite-db.mjs`, que además corre automáticamente como
`prebuild`/`predev` de cada app antes de `npm run dev`/`build` (en `apps/web`,
`apps/neil` y `apps/el-portugues`).

## Cómo cambiar el contenido

No hay ceremonia de migraciones numeradas — esto no es una base de datos de
producción con un historial que proteger, es un archivo que se reconstruye
completo en cada build. Para agregar o cambiar algo:

1. Editá `schema.sql` si necesitás una tabla o columna nueva.
2. Editá `seed.sql` con el `INSERT`/cambio que corresponda.
3. Corré `node scripts/build-sqlite-db.mjs` para regenerar el `.db` local y
   confirmar que no rompiste nada (una foreign key inválida hace fallar el
   build con un error claro, gracias a `PRAGMA foreign_keys = ON`).
4. `npm run dev` (o `build`) para ver el cambio reflejado.

## Convención de nombres de tabla

Cada dominio tiene su prefijo para evitar colisiones en el archivo único:

- `cv_*`, `blog_*`, `videos`/`video_tags`/`video_playlists`, `tax_*`,
  `plazo_fijo_rates`, `ai_models`, `projects`/`project_tags`,
  `consulting_*` → consumidos por `apps/web`.
- `neil_*` → consumidos por `apps/neil`.
- `ep_*` → consumidos por `apps/el-portugues`.

## Notas de tipos

SQLite no tiene tipos nativos de boolean ni JSON — las columnas que antes eran
`BOOLEAN`/`JSONB` en Postgres quedaron como `INTEGER` (0/1) y `TEXT` (string
JSON) respectivamente. La capa de queries de cada app (`src/lib/queries/*`)
hace la coerción (`Boolean(row.x)` / `JSON.parse(row.x)`) al mapear los
resultados — no hace falta pensar en esto al editar `seed.sql`, los literales
`TRUE`/`FALSE` y los objetos JSON como string siguen funcionando igual.

## Fuera de alcance

Este archivo **no** incluye las tablas `knowledge`, `leads` ni
`assistant_logs` que usa el asistente de IA vía workflows de n8n
(`automation/n8n/ai_assistant*.json`) — esas siguen viviendo en un proyecto
Supabase aparte, porque no las consume el build de ninguna de las 3 apps
(ver `apps/web/scripts/sync-knowledge.ts`). "Sacar Supabase" acá se refiere al
contenido de los 3 sitios, no a ese pipeline de automatización.
