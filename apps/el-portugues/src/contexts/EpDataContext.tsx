'use client';

/**
 * EpDataContext — `cfg`/`timeline` are read from SQLite at build time by
 * `layout.tsx` (a Server Component) and passed in as `initialData`.
 * Local content.json is still the base that SQLite config is merged over.
 * Components use useEpData() to access site content.
 */

import React, { createContext, useContext } from 'react';
import type { SiteContent, EpTimelineEntry } from '@/types/content';
import type { EpConfig } from '@/lib/queries';
import localContent from '@/data/content.json';

export interface EpData {
  content: SiteContent;
  timeline: EpTimelineEntry[];
  /** Always false — data is resolved at build time, there is nothing to wait for. */
  loading: boolean;
  /** Always null — kept for API compatibility with existing consumers. */
  error: Error | null;
}

const BASE_CONTENT = localContent as unknown as SiteContent;

const INITIAL: EpData = {
  content: BASE_CONTENT,
  timeline: [],
  loading: false,
  error: null,
};

const EpDataContext = createContext<EpData>(INITIAL);

export function EpDataProvider({
  initialData,
  children,
}: {
  initialData: { cfg: EpConfig | null; timeline: EpTimelineEntry[] };
  children: React.ReactNode;
}) {
  const merged = initialData.cfg
    ? ({ ...BASE_CONTENT, ...initialData.cfg } as SiteContent)
    : BASE_CONTENT;

  const value: EpData = {
    content: merged,
    timeline: initialData.timeline,
    loading: false,
    error: null,
  };

  return <EpDataContext.Provider value={value}>{children}</EpDataContext.Provider>;
}

export function useEpData(): EpData {
  return useContext(EpDataContext);
}
