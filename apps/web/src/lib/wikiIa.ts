import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { load as loadYaml } from 'js-yaml';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';

/**
 * Loader for the "Experto en IA" wiki (content/wiki-ia/*.md).
 * Frontmatter is mandatory and validated: a malformed entry fails the build
 * instead of silently rendering an incomplete page.
 */

const WIKI_DIR = path.join(process.cwd(), 'content', 'wiki-ia');
const MATTER_OPTIONS = {
  engines: { yaml: (source: string) => loadYaml(source) as Record<string, unknown> },
};

export const CATEGORIES = {
  modelos: 'Modelos',
  agentes: 'Agentes',
  protocolos: 'Protocolos',
  herramientas: 'Herramientas',
  'datos-rag': 'Datos y RAG',
  seguridad: 'Seguridad',
  'mundo-claude': 'Mundo Claude',
} as const;

export const STATUSES = {
  emergente: 'Emergente',
  'en-adopcion': 'En adopción',
  consolidado: 'Consolidado',
} as const;

export type WikiCategory = keyof typeof CATEGORIES;
export type WikiStatus = keyof typeof STATUSES;

export interface WikiSource {
  label: string;
  url: string;
}

type Localized = { es: string; en: string; pt: string };

export interface WikiEntryMeta {
  slug: string;
  title: Localized;
  summary: Localized;
  category: WikiCategory;
  status: WikiStatus;
  updated: string;
  sources: WikiSource[];
  related: string[];
}

export interface WikiEntry extends WikiEntryMeta {
  contentHtml: Localized;
}

/** Suffix convention for translated siblings of an entry: `slug.md` (es, default) → `slug.en.md`, `slug.pt.md`. */
const LOCALE_SUFFIX_RE = /\.(en|pt)\.md$/;

function fail(file: string, message: string): never {
  throw new Error(`[wiki-ia] ${file}: ${message}`);
}

function requireString(data: Record<string, unknown>, key: string, file: string): string {
  const value = data[key];
  if (typeof value !== 'string' || !value.trim()) fail(file, `falta el campo "${key}"`);
  return value.trim();
}

function parseUpdated(value: unknown, file: string): string {
  // js-yaml parses unquoted YYYY-MM-DD as a Date.
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  fail(file, 'el campo "updated" debe tener formato AAAA-MM-DD');
}

function parseSources(value: unknown, file: string): WikiSource[] {
  if (!Array.isArray(value) || value.length === 0) fail(file, '"sources" debe tener al menos una fuente');
  return value.map((source, index) => {
    const { label, url } = (source ?? {}) as Record<string, unknown>;
    if (typeof label !== 'string' || !label.trim()) fail(file, `la fuente ${index + 1} no tiene "label"`);
    if (typeof url !== 'string' || !/^https:\/\//.test(url)) fail(file, `la fuente ${index + 1} necesita una "url" https`);
    return { label: label.trim(), url };
  });
}

function readEntryFile(fileName: string): { meta: WikiEntryMeta; content: string } {
  const slug = fileName.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(WIKI_DIR, fileName), 'utf8');
  const { data, content } = matter(raw, MATTER_OPTIONS);

  const category = requireString(data, 'category', fileName);
  if (!(category in CATEGORIES)) fail(fileName, `categoría inválida "${category}" (usar: ${Object.keys(CATEGORIES).join(', ')})`);
  const status = requireString(data, 'status', fileName);
  if (!(status in STATUSES)) fail(fileName, `estado inválido "${status}" (usar: ${Object.keys(STATUSES).join(', ')})`);

  const related = data.related ?? [];
  if (!Array.isArray(related) || related.some((item) => typeof item !== 'string')) {
    fail(fileName, '"related" debe ser una lista de slugs');
  }

  const title = requireString(data, 'title', fileName);
  const summary = requireString(data, 'summary', fileName);
  const titleByLocale: Localized = { es: title, en: title, pt: title };
  const summaryByLocale: Localized = { es: summary, en: summary, pt: summary };

  // A translated sibling (`slug.en.md`/`slug.pt.md`) may declare its own
  // `title`/`summary` in frontmatter; pick those up without rendering its body.
  for (const locale of ['en', 'pt'] as const) {
    const localizedPath = path.join(WIKI_DIR, fileName.replace(/\.md$/, `.${locale}.md`));
    if (!fs.existsSync(localizedPath)) continue;
    const { data: localizedData } = matter(fs.readFileSync(localizedPath, 'utf8'), MATTER_OPTIONS);
    if (typeof localizedData.title === 'string' && localizedData.title.trim()) titleByLocale[locale] = localizedData.title;
    if (typeof localizedData.summary === 'string' && localizedData.summary.trim()) summaryByLocale[locale] = localizedData.summary;
  }

  return {
    meta: {
      slug,
      title: titleByLocale,
      summary: summaryByLocale,
      category: category as WikiCategory,
      status: status as WikiStatus,
      updated: parseUpdated(data.updated, fileName),
      sources: parseSources(data.sources, fileName),
      related: related as string[],
    },
    content,
  };
}

function wikiFiles(): string[] {
  if (!fs.existsSync(WIKI_DIR)) return [];
  return fs
    .readdirSync(WIKI_DIR)
    .filter((file) => file.endsWith('.md') && file.toLowerCase() !== 'readme.md' && !LOCALE_SUFFIX_RE.test(file))
    .sort();
}

/** All entries sorted alphabetically by title; validates cross-links too. */
export function getAllEntries(): WikiEntryMeta[] {
  const entries = wikiFiles().map((file) => readEntryFile(file).meta);
  const slugs = new Set(entries.map((entry) => entry.slug));
  for (const entry of entries) {
    for (const target of entry.related) {
      if (!slugs.has(target)) fail(`${entry.slug}.md`, `"related" apunta a "${target}", que no existe`);
    }
  }
  return entries.sort((a, b) => a.title.es.localeCompare(b.title.es, 'es'));
}

export function getAllSlugs(): string[] {
  return getAllEntries().map((entry) => entry.slug);
}

export async function getEntryBySlug(slug: string): Promise<WikiEntry | null> {
  const meta = getAllEntries().find((entry) => entry.slug === slug);
  if (!meta) return null;
  const { content: esContent } = readEntryFile(`${slug}.md`);
  const esHtml = (await remark().use(remarkGfm).use(html, { sanitize: true }).process(esContent)).toString();
  const contentHtml: Localized = { es: esHtml, en: esHtml, pt: esHtml };

  for (const locale of ['en', 'pt'] as const) {
    const localizedPath = path.join(WIKI_DIR, `${slug}.${locale}.md`);
    if (!fs.existsSync(localizedPath)) continue;
    const { content } = matter(fs.readFileSync(localizedPath, 'utf8'), MATTER_OPTIONS);
    contentHtml[locale] = (await remark().use(remarkGfm).use(html, { sanitize: true }).process(content)).toString();
  }

  return { ...meta, contentHtml };
}
