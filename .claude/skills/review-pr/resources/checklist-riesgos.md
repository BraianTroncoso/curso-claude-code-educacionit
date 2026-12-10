# Checklist de riesgos del equipo

- [ ] No se modificó nada dentro de `legacy/`.
- [ ] No hay secretos, tokens o claves hardcodeadas en el código.
- [ ] Los textos visibles al usuario no tienen errores de tipeo evidentes.
- [ ] Si se tocó `infra/sqlite/schema.sql` o `seed.sql`, el build (`node scripts/build-sqlite-db.mjs`) corre sin errores de foreign key.
- [ ] El build local corre sin errores (`npm run check`).
