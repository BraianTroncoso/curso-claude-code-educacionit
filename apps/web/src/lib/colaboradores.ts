import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { load as loadYaml } from 'js-yaml';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';

/**
 * Loader for content/colaboradores/*.md — people who contributed to this repo
 * (instructor, students, guests). Frontmatter is validated: a malformed entry
 * fails the build instead of silently rendering an incomplete card.
 */

const DIR = path.join(process.cwd(), 'content', 'colaboradores');

export interface Colaborador {
  slug: string;
  name: string;
  role: string;
  github?: string;
  linkedin?: string;
  website?: string;
  photo?: string;
  bioHtml: string;
}

function fail(file: string, message: string): never {
  throw new Error(`[colaboradores] ${file}: ${message}`);
}

function requireString(data: Record<string, unknown>, key: string, file: string): string {
  const value = data[key];
  if (typeof value !== 'string' || !value.trim()) fail(file, `falta el campo "${key}"`);
  return value.trim();
}

function optionalUrl(data: Record<string, unknown>, key: string, file: string): string | undefined {
  const value = data[key];
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value !== 'string' || !/^https?:\/\//.test(value)) {
    fail(file, `"${key}" debe ser una URL http(s) o estar ausente`);
  }
  return value;
}

function files(): string[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith('.md') && file.toLowerCase() !== 'readme.md')
    .sort();
}

export async function getAllColaboradores(): Promise<Colaborador[]> {
  const entries = await Promise.all(
    files().map(async (file) => {
      const slug = file.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
      const { data, content } = matter(raw, { engines: { yaml: (s: string) => loadYaml(s) as Record<string, unknown> } });

      const name = requireString(data, 'name', file);
      const role = requireString(data, 'role', file);
      const github = optionalUrl(data, 'github', file);
      const linkedin = optionalUrl(data, 'linkedin', file);
      const website = optionalUrl(data, 'website', file);
      const photo = typeof data.photo === 'string' && data.photo.trim() ? data.photo.trim() : undefined;

      const processed = await remark().use(remarkGfm).use(html, { sanitize: true }).process(content);

      return { slug, name, role, github, linkedin, website, photo, bioHtml: processed.toString() };
    })
  );

  return entries.sort((a, b) => a.name.localeCompare(b.name, 'es'));
}
