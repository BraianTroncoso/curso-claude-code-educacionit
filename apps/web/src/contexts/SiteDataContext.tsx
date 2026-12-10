'use client';

/**
 * SiteDataContext
 *
 * All content is read from SQLite at build time (see `layout.tsx`, a Server
 * Component) and passed in as `initialData` — no client-side fetch, no
 * loading/error states.
 */

import React, { createContext, useContext } from 'react';
import type {
  ProjectItem,
  ConsultingPack,
  CaseStudy,
} from '@/types/content';
import type {
  CvMeta,
  CvAbout,
  TechStack,
  ConsultingMeta,
  BlogPostMeta,
  VideoItem,
} from '@/lib/queries';

export interface InitialSiteData {
  projects: ProjectItem[];
  consultingPacks: ConsultingPack[];
  caseStudies: CaseStudy[];
  cvMeta: CvMeta | null;
  cvAbout: CvAbout | null;
  techStack: TechStack;
  consultingMeta: ConsultingMeta | null;
  blogPosts: BlogPostMeta[];
  blogCategories: string[];
  videos: VideoItem[];
}

export interface SiteData extends InitialSiteData {
  /** Always false — data is resolved at build time, there is nothing to wait for. */
  loading: boolean;
  /** Always null — kept for API compatibility with existing consumers. */
  error: Error | null;
}

const EMPTY: SiteData = {
  projects: [],
  consultingPacks: [],
  caseStudies: [],
  cvMeta: null,
  cvAbout: null,
  techStack: {},
  consultingMeta: null,
  blogPosts: [],
  blogCategories: [],
  videos: [],
  loading: false,
  error: null,
};

const SiteDataContext = createContext<SiteData>(EMPTY);

export function SiteDataProvider({
  initialData,
  children,
}: {
  initialData: InitialSiteData;
  children: React.ReactNode;
}) {
  const value: SiteData = { ...initialData, loading: false, error: null };
  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData(): SiteData {
  return useContext(SiteDataContext);
}
