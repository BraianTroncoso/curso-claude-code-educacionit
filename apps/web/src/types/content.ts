export interface Bilingual {
  es: string;
  en: string;
  pt: string;
}

export interface CVMeta {
  name: string;
  title: Bilingual;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  twitter: string;
  ga4Id: string;
}

export interface AboutSection {
  title: Bilingual;
  text: Bilingual;
}

export interface ProjectItem {
  id: number;
  tags: string[];
  title: Bilingual;
  description: Bilingual;
  link: string;
}

export interface TechStack {
  [category: string]: string[];
}

export interface BlogPost {
  slug: string;
  file: string;
  title: Bilingual;
  excerpt: Bilingual;
  date: string;
  category: string;
  tags: string[];
  featured: boolean;
  readTime: string;
  author: string;
}

