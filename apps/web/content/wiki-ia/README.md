# Wiki "Experto en IA"

Cada archivo `.md` de esta carpeta es una entrada publicada en `/experto-ia/<nombre-del-archivo>/`. El nombre del archivo es el slug: minúsculas, sin acentos y con guiones (`modelos-open-weight.md`). Este README no se publica.

## Cómo agregar o actualizar una entrada

1. Creá una rama y copiá la plantilla de abajo en un archivo nuevo.
2. Completá todo el frontmatter. El build falla si falta un campo, si la categoría o el estado no son válidos, o si `related` apunta a una entrada que no existe.
3. Escribí el cuerpo con las cuatro secciones, en español claro y sin jerga innecesaria.
4. Cuando revises o cambies una entrada existente, actualizá `updated`.
5. Corré `npm run build` y `npm run check:static`, y abrí un PR.

## Reglas

- **Solo fuentes oficiales**: documentación del proveedor, especificación del estándar o paper original. No uses blogs de terceros ni resúmenes de noticias.
- **Nada que caduque rápido**: evitá precios, versiones puntuales de modelos o rankings. Si hace falta mencionarlos, aclará la fecha.
- **Entradas breves**: la idea es una wiki chica. Si algo necesita más de una pantalla, conviene un artículo del blog.

## Plantilla

```markdown
---
title: Nombre de la tecnología
summary: Una oración que explique qué es.
category: protocolos      # modelos | agentes | protocolos | herramientas | datos-rag | seguridad
status: emergente         # emergente | en-adopcion | consolidado
updated: 2026-12-10       # AAAA-MM-DD, fecha de la última revisión
sources:
  - { label: "Documentación oficial", url: "https://..." }
related: [mcp, agentes-ia] # slugs de otras entradas (opcional)
---

## Qué es

## Para qué sirve

## Ejemplo

## Limitaciones
```
