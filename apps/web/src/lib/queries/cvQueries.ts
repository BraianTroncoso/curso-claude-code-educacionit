import { db } from '@/lib/sqlite';
import type { ProjectItem } from '@/types/content';
import { groupBy } from './_helpers';

export interface CvMeta {
  name: string;
  titleEs: string;
  titleEn: string;
  email: string;
  location: string;
  linkedin: string;
  github: string;
  twitter: string;
  ga4Id: string;
}

export interface CvAbout {
  titleEs: string;
  titleEn: string;
  titlePt: string;
  textEs: string;
  textEn: string;
  textPt: string;
}

export type TechStack = Record<string, string[]>;

export async function fetchProjects(): Promise<ProjectItem[]> {
  const rows = db.prepare('SELECT * FROM projects ORDER BY sort_order').all() as any[];
  const tagRows = db.prepare('SELECT project_id, tag FROM project_tags ORDER BY id').all() as any[];

  const tagMap = groupBy(tagRows, (r) => r.project_id as number);

  return rows.map((r) => ({
    id: r.id,
    title: { es: r.title_es, en: r.title_en, pt: r.title_pt },
    description: { es: r.description_es, en: r.description_en, pt: r.description_pt },
    link: r.link,
    tags: (tagMap.get(r.id) ?? []).map((t) => t.tag),
  }));
}

export async function fetchCvMeta(): Promise<CvMeta> {
  const data = db.prepare('SELECT * FROM cv_meta WHERE id = 1').get() as any;
  return {
    name: data.name,
    titleEs: data.title_es,
    titleEn: data.title_en,
    email: data.email,
    location: data.location,
    linkedin: data.linkedin,
    github: data.github,
    twitter: data.twitter,
    ga4Id: data.ga4_id,
  };
}

export async function fetchCvAbout(): Promise<CvAbout> {
  const data = db.prepare('SELECT * FROM cv_about WHERE id = 1').get() as any;
  return {
    titleEs: data.title_es,
    titleEn: data.title_en,
    titlePt: data.title_pt,
    textEs: data.text_es,
    textEn: data.text_en,
    textPt: data.text_pt,
  };
}

export async function fetchTechStack(): Promise<TechStack> {
  const cats = db.prepare('SELECT * FROM cv_tech_stack_categories ORDER BY sort_order').all() as any[];
  const items = db.prepare('SELECT * FROM cv_tech_stack_items ORDER BY sort_order').all() as any[];

  const itemsByCategory = groupBy(items, (r) => r.category_id as number);
  const result: TechStack = {};
  for (const cat of cats) {
    result[cat.name] = (itemsByCategory.get(cat.id) ?? []).map((i) => i.item);
  }
  return result;
}
