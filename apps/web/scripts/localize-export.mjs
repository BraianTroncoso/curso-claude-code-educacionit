/**
 * Localized export post-processing.
 *
 * The root layout owns `<html lang="es">`, so every exported route — including
 * the /en and /pt subtrees — ships with the default language attribute. After
 * `next build` this rewrites that attribute for the generated /en and /pt pages
 * so the served markup declares the language the URL promises (SEO and
 * assistive tech, which read the attribute before hydration).
 *
 * Wired as the workspace `postbuild` script so it also runs in CI, which builds
 * workspaces directly with `npm run build --workspace=cv`.
 */
import { existsSync } from 'node:fs';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT_DIR = path.join(process.cwd(), 'out');
const DEFAULT_LANG_ATTRIBUTE = '<html lang="es"';

const LOCALES = [
  { dir: 'en', attribute: '<html lang="en"' },
  { dir: 'pt', attribute: '<html lang="pt"' },
];

async function collectHtmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await collectHtmlFiles(fullPath)));
    else if (entry.name.endsWith('.html')) files.push(fullPath);
  }

  return files;
}

for (const { dir, attribute } of LOCALES) {
  const localizedDir = path.join(OUT_DIR, dir);
  if (!existsSync(localizedDir)) {
    console.log(`Localized export: no /${dir} output found, nothing to rewrite.`);
    continue;
  }

  const files = await collectHtmlFiles(localizedDir);
  let updated = 0;

  for (const file of files) {
    const html = await readFile(file, 'utf8');
    if (!html.includes(DEFAULT_LANG_ATTRIBUTE)) continue;

    const localized = html.replace(DEFAULT_LANG_ATTRIBUTE, attribute);
    await writeFile(file, localized);
    updated += 1;
  }

  console.log(`Localized export: declared lang="${dir}" in ${updated} of ${files.length} /${dir} page(s).`);
}
