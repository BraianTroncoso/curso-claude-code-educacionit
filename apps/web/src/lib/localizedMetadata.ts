import type { Metadata } from 'next';
import type { Language } from '@/contexts/LanguageContext';
import { DEFAULT_LOCALE, LOCALE_PREFIXES, hasLocalizedRoute } from './i18n-routes';
import { SITE_URL } from './site';

/** Builds the absolute URL for a locale-free path in the given locale. */
export function absoluteUrl(path: string, locale: Language = DEFAULT_LOCALE): string {
  const base = path.startsWith('/') ? path : `/${path}`;
  const withSlash = base.endsWith('/') ? base : `${base}/`;
  const prefix = LOCALE_PREFIXES[locale] ?? '';
  return `${SITE_URL}${prefix}${withSlash}`;
}

const OPEN_GRAPH_LOCALE: Record<Language, string> = {
  es: 'es_AR',
  en: 'en_US',
  pt: 'pt_BR',
};

/**
 * Canonical plus hreflang alternates for a locale-free path.
 * Paths without localized routes only get a canonical, so a page can never
 * advertise an alternate that does not exist.
 */
export function localizedAlternates(path: string, locale: Language = DEFAULT_LOCALE): NonNullable<Metadata['alternates']> {
  const canonical = absoluteUrl(path, locale);
  if (!hasLocalizedRoute(path)) return { canonical };

  return {
    canonical,
    languages: {
      'es-AR': absoluteUrl(path, DEFAULT_LOCALE),
      en: absoluteUrl(path, 'en'),
      pt: absoluteUrl(path, 'pt'),
      'x-default': absoluteUrl(path, DEFAULT_LOCALE),
    },
  };
}

/**
 * Metadata shared by every localized page: title, description, canonical,
 * hreflang alternates and an OpenGraph block with the matching locale.
 */
export function buildLocalizedMetadata({
  path,
  locale,
  title,
  description,
  openGraphTitle,
  openGraphDescription,
}: {
  path: string;
  locale: Language;
  title: string;
  description: string;
  openGraphTitle?: string;
  openGraphDescription?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: localizedAlternates(path, locale),
    openGraph: {
      locale: OPEN_GRAPH_LOCALE[locale],
      url: absoluteUrl(path, locale),
      title: openGraphTitle ?? title,
      description: openGraphDescription ?? description,
    },
  };
}
