import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { load as loadYaml } from 'js-yaml';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';

/**
 * Loader for content/proyectos-alumnos/*.md — features/projects students built
 * with Claude or Claude Code, either in their own repo or inside this one.
 * Frontmatter is validated: a malformed entry fails the build.
 */

const DIR = path.join(process.cwd(), 'content', 'proyectos-alumnos');

export interface ProyectoAlumno {
  slug: string;
  title: string;
  author: string;
  repoLink: string;
  claudeFeature: string;
  date: string;
  descriptionHtml: string;
}

function fail(file: string, message: string): never {
  throw new Error(`[proyectos-alumnos] ${file}: ${message}`);
}

function requireString(data: Record<string, unknown>, key: string, file: string): string {
  const value = data[key];
  if (typeof value !== 'string' || !value.trim()) fail(file, `falta el campo "${key}"`);
  return value.trim();
}

function requireUrl(data: Record<string, unknown>, key: string, file: string): string {
  const value = requireString(data, key, file);
  if (!/^https?:\/\//.test(value)) fail(file, `"${key}" debe ser una URL http(s)`);
  return value;
}

function requireDate(data: Record<string, unknown>, file: string): string {
  const value = data.date;
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  fail(file, 'el campo "date" debe tener formato AAAA-MM-DD');
}

function files(): string[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith('.md') && file.toLowerCase() !== 'readme.md')
    .sort();
}

export async function getAllProyectosAlumnos(): Promise<ProyectoAlumno[]> {
  const entries = await Promise.all(
    files().map(async (file) => {
      const slug = file.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
      const { data, content } = matter(raw, { engines: { yaml: (s: string) => loadYaml(s) as Record<string, unknown> } });

      const title = requireString(data, 'title', file);
      const author = requireString(data, 'author', file);
      const repoLink = requireUrl(data, 'repo_link', file);
      const claudeFeature = requireString(data, 'claude_feature', file);
      const date = requireDate(data, file);

      const processed = await remark().use(remarkGfm).use(html, { sanitize: true }).process(content);

      return { slug, title, author, repoLink, claudeFeature, date, descriptionHtml: processed.toString() };
    })
  );

  return entries.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
