import { db } from '@/lib/sqlite';
import { groupBy } from './_helpers';

export interface BlogPostMeta {
  slug: string;
  file: string;
  titleEs: string;
  titleEn: string;
  excerptEs: string;
  excerptEn: string;
  date: string;
  category: string;
  featured: boolean;
  readTime: string;
  author: string;
  tags: string[];
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  category: string;
  duration: string;
  date: string;
  channel: string;
  featured: boolean;
  tags: string[];
}

export async function fetchBlogPosts(): Promise<BlogPostMeta[]> {
  const posts = db.prepare('SELECT * FROM blog_posts ORDER BY sort_order').all() as any[];
  const tags = db.prepare('SELECT post_id, tag FROM blog_post_tags ORDER BY id').all() as any[];

  const tagMap = groupBy(tags, (r) => r.post_id as number);
  return posts.map((p) => ({
    slug: p.slug,
    file: p.file,
    titleEs: p.title_es,
    titleEn: p.title_en,
    excerptEs: p.excerpt_es,
    excerptEn: p.excerpt_en,
    date: p.date,
    category: p.category,
    featured: Boolean(p.featured),
    readTime: p.read_time,
    author: p.author,
    tags: (tagMap.get(p.id) ?? []).map((t) => t.tag),
  }));
}

export async function fetchBlogCategories(): Promise<string[]> {
  const rows = db.prepare('SELECT name FROM blog_categories ORDER BY sort_order').all() as any[];
  return rows.map((c) => c.name);
}

export async function fetchVideos(): Promise<VideoItem[]> {
  const videos = db.prepare('SELECT * FROM videos ORDER BY sort_order').all() as any[];
  const tags = db.prepare('SELECT video_id, tag FROM video_tags ORDER BY id').all() as any[];

  const tagMap = groupBy(tags, (r) => r.video_id as string);
  return videos.map((v) => ({
    id: v.id,
    youtubeId: v.youtube_id,
    titleEs: v.title_es,
    titleEn: v.title_en,
    descriptionEs: v.description_es,
    descriptionEn: v.description_en,
    category: v.category,
    duration: v.duration,
    date: v.date,
    channel: v.channel,
    featured: Boolean(v.featured),
    tags: (tagMap.get(v.id) ?? []).map((t) => t.tag),
  }));
}
