'use client';

/**
 * NeilDataContext — `products` is read from SQLite at build time by
 * `layout.tsx` (a Server Component) and passed in as `initialProducts`.
 * Config and translations still come from local JSON files: the SQLite
 * `neil_config` columns use snake_case keys (pre_cooling, sales_proposal)
 * which would conflict with component expectations built on the camelCase
 * content.json format, same as when this read from Supabase.
 * Components use useNeilData() to access config, products, and translations.
 */

import React, { createContext, useContext } from 'react';
import type { NeilConfig, NeilProductCategory, NeilTranslations } from '@/lib/queries';
import esTranslations from '@/data/translations/es.json';
import enTranslations from '@/data/translations/en.json';
import itTranslations from '@/data/translations/it.json';
import frTranslations from '@/data/translations/fr.json';
import ptTranslations from '@/data/translations/pt.json';
import deTranslations from '@/data/translations/de.json';
import contentData from '@/data/content.json';

export interface NeilData {
  config: NeilConfig | null;
  products: NeilProductCategory[];
  translations: NeilTranslations;
  /** Always false — data is resolved at build time, there is nothing to wait for. */
  loading: boolean;
  /** Always null — kept for API compatibility with existing consumers. */
  error: Error | null;
}

const LOCAL_TRANSLATIONS: NeilTranslations = {
  es: esTranslations as unknown as Record<string, string>,
  en: enTranslations as unknown as Record<string, string>,
  it: itTranslations as unknown as Record<string, string>,
  fr: frTranslations as unknown as Record<string, string>,
  pt: ptTranslations as unknown as Record<string, string>,
  de: deTranslations as unknown as Record<string, string>,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const LOCAL_CONFIG = (contentData as any) as NeilConfig;

const INITIAL: NeilData = {
  config: LOCAL_CONFIG,
  products: [],
  translations: LOCAL_TRANSLATIONS,
  loading: false,
  error: null,
};

const NeilDataContext = createContext<NeilData>(INITIAL);

export function NeilDataProvider({
  initialProducts,
  children,
}: {
  initialProducts: NeilProductCategory[];
  children: React.ReactNode;
}) {
  const value: NeilData = { ...INITIAL, products: initialProducts };
  return <NeilDataContext.Provider value={value}>{children}</NeilDataContext.Provider>;
}

export function useNeilData(): NeilData {
  return useContext(NeilDataContext);
}
