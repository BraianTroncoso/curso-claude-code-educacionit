# Colaboradores

Cada archivo `.md` de esta carpeta es una persona que aportó a este repo (instructor, alumno, invitado) y aparece en `/comunidad/`. El nombre del archivo es el slug: minúsculas, sin acentos y con guiones (`nombre-apellido.md`). Este README no se publica.

## Cómo agregarte

1. Creá una rama y copiá la plantilla de abajo en un archivo nuevo con tu nombre.
2. Completá `name` y `role`. El build falla si falta alguno de los dos.
3. `github`, `linkedin`, `website` y `photo` son opcionales — si no los completás, simplemente no aparecen esos links.
4. Si no tenés una foto para subir, no pongas `photo`: la tarjeta usa automáticamente una mascota con un color distinto para cada persona.
5. Si subís una foto, ponela en `apps/web/public/images/colaboradores/` y referenciá la ruta pública (`/images/colaboradores/tu-archivo.webp`).
6. Escribí 2-3 líneas de bio en el cuerpo del archivo.
7. Corré `npm run build` y abrí un PR.

## Plantilla

```markdown
---
name: Tu Nombre
role: Alumno — cohorte 2026-12
github: https://github.com/tu-usuario       # opcional
linkedin: https://www.linkedin.com/in/tu-perfil/  # opcional
website: https://tu-sitio.com                # opcional
photo: /images/colaboradores/tu-archivo.webp # opcional
---

Una bio corta sobre quién sos y qué construiste acá.
```
