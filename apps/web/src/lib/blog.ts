import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { load as loadYaml } from 'js-yaml';
import { remark } from 'remark';
import html from 'remark-html';
import remarkGfm from 'remark-gfm';
import { fetchBlogPosts, fetchBlogCategories } from '@/lib/queries';
import type { BlogPostMeta } from '@/lib/queries';

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');
const MATTER_OPTIONS = {
  engines: { yaml: (source: string) => loadYaml(source) as Record<string, unknown> },
};

export interface PostMeta {
  slug: string;
  file: string;
  title: { es: string; en: string; pt: string };
  excerpt: { es: string; en: string; pt: string };
  date: string;
  category: string;
  tags: string[];
  featured: boolean;
  readTime: string;
  author: string;
}

export interface PostWithContent extends PostMeta {
  contentHtml: { es: string; en: string; pt: string };
  rawContent: string;
}

/** Suffix convention for translated siblings of a post: `slug.md` (es, default) → `slug.en.md`, `slug.pt.md`. */
const LOCALE_SUFFIX_RE = /\.(en|pt)\.md$/;

async function renderMarkdown(content: string): Promise<string> {
  const processed = await remark().use(remarkGfm).use(html, { sanitize: true }).process(content);
  return processed.toString();
}

function calculateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}

function inferCategory(title: string, content: string, tags: string[]): string {
  const searchable = `${title} ${tags.join(' ')} ${content.slice(0, 1200)}`.toLowerCase();
  if (/n8n|automatiz|workflow|agente de ia|ai agent|mcp\b|rag\b/.test(searchable)) return 'Automatización & IA';
  if (/data engineer|analytics|bigquery|sql\b|pipeline|business intelligence|dashboard|python|machine learning/.test(searchable)) return 'Data & Analytics';
  if (/career|carrera|liderazgo|leadership|entrevista|empleo|hiring|layoff|developer/.test(searchable)) return 'Carrera & Liderazgo';
  if (/security|seguridad|vulnerab|privacy|privacidad|encryption/.test(searchable)) return 'Seguridad';
  return 'Tecnología aplicada';
}

async function getPostMetaFromFile(fileName: string): Promise<PostMeta | null> {
  const filePath = path.join(POSTS_DIR, fileName);
  if (!fs.existsSync(filePath) || !fileName.endsWith('.md')) return null;

  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents, MATTER_OPTIONS);

  // Default values from filename: YYYY-MM-DD-slug.md
  const fileDateMatch = fileName.match(/^(\d{4}-\d{2}-\d{2})-(.+)\.md$/);
  const defaultDate = fileDateMatch ? fileDateMatch[1] : new Date().toISOString().split('T')[0];
  const defaultSlug = fileDateMatch ? fileDateMatch[2] : fileName.replace('.md', '');

  // Extract title from content if not in frontmatter
  let title = data.title || '';
  if (!title) {
    const titleMatch = content.match(/^#+\s+(.+)$/m);
    title = titleMatch ? titleMatch[1] : defaultSlug.replace(/-/g, ' ');
  }

  // Extract excerpt from content if not in frontmatter
  let excerpt = data.excerpt || data.description || '';
  if (!excerpt) {
    const paragraphs = content.split('\n').filter(line => line.trim() && !line.startsWith('#'));
    excerpt = paragraphs.length > 0 ? paragraphs[0].slice(0, 160) + '...' : '';
  }

  const titleByLocale: { es: string; en: string; pt: string } =
    typeof title === 'object' ? { pt: title.es, ...title } : { es: title, en: title, pt: title };
  const excerptByLocale: { es: string; en: string; pt: string } =
    typeof excerpt === 'object' ? { pt: excerpt.es, ...excerpt } : { es: excerpt, en: excerpt, pt: excerpt };

  // A translated sibling (`slug.en.md`/`slug.pt.md`) may declare its own
  // `title`/`excerpt` in frontmatter; pick those up without rendering its body.
  for (const locale of ['en', 'pt'] as const) {
    const localizedPath = path.join(POSTS_DIR, fileName.replace(/\.md$/, `.${locale}.md`));
    if (!fs.existsSync(localizedPath)) continue;
    const { data: localizedData } = matter(fs.readFileSync(localizedPath, 'utf8'), MATTER_OPTIONS);
    if (typeof localizedData.title === 'string' && localizedData.title.trim()) titleByLocale[locale] = localizedData.title;
    if (typeof localizedData.excerpt === 'string' && localizedData.excerpt.trim()) excerptByLocale[locale] = localizedData.excerpt;
  }

  return {
    slug: data.slug || defaultSlug,
    file: fileName,
    title: titleByLocale,
    excerpt: excerptByLocale,
    date: data.date ? new Date(data.date).toISOString().split('T')[0] : defaultDate,
    category: data.category || inferCategory(String(title), content, data.tags || []),
    tags: data.tags || [],
    featured: !!data.featured,
    readTime: data.readTime || calculateReadTime(content),
    author: data.author || 'EducacionIT',
  };
}

export async function getAllPostsMeta(): Promise<PostMeta[]> {
  if (!fs.existsSync(POSTS_DIR)) return [];

  // `slug.en.md` / `slug.pt.md` are translated siblings of `slug.md`, not posts of their own.
  const files = fs.readdirSync(POSTS_DIR).filter((file) => !LOCALE_SUFFIX_RE.test(file));
  const postsPromises = files.map(file => getPostMetaFromFile(file));
  const posts = (await Promise.all(postsPromises)).filter((p): p is PostMeta => p !== null);
  
  // Sort by date descending
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getFeaturedPosts(): Promise<PostMeta[]> {
  const posts = await getAllPostsMeta();
  return posts.filter((p) => p.featured);
}

export async function getCategories(): Promise<string[]> {
  const posts = await getAllPostsMeta();
  const categories = new Set(posts.map(p => p.category));
  return Array.from(categories);
}

export async function getPostBySlug(slug: string): Promise<PostWithContent | null> {
  const posts = await getAllPostsMeta();
  const meta = posts.find((p) => p.slug === slug);
  if (!meta) return null;

  const filePath = path.join(POSTS_DIR, meta.file);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { content: esContent } = matter(fileContents, MATTER_OPTIONS);
  const esHtml = await renderMarkdown(esContent);

  const title = { ...meta.title };
  const excerpt = { ...meta.excerpt };
  const contentHtml = { es: esHtml, en: esHtml, pt: esHtml };

  for (const locale of ['en', 'pt'] as const) {
    const localizedFile = meta.file.replace(/\.md$/, `.${locale}.md`);
    const localizedPath = path.join(POSTS_DIR, localizedFile);
    if (!fs.existsSync(localizedPath)) continue;

    const { data, content } = matter(fs.readFileSync(localizedPath, 'utf8'), MATTER_OPTIONS);
    contentHtml[locale] = await renderMarkdown(content);
    if (typeof data.title === 'string' && data.title.trim()) title[locale] = data.title;
    if (typeof data.excerpt === 'string' && data.excerpt.trim()) excerpt[locale] = data.excerpt;
  }

  return { ...meta, title, excerpt, contentHtml, rawContent: esContent };
}

export async function getAllSlugs(): Promise<string[]> {
  const posts = await getAllPostsMeta();
  return posts.map((p) => p.slug);
}
