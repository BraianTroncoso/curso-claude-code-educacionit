import type { Language } from '@/contexts/LanguageContext';

export const DEFAULT_LOCALE: Language = 'es';

/** Locale prefixes for every non-default locale that has its own route tree. */
export const LOCALE_PREFIXES: Partial<Record<Language, string>> = {
  en: '/en',
  pt: '/pt',
};

/**
 * Registry of locale-free paths that have counterparts under /en and /pt.
 *
 * This is the only place to edit when a page gains a localized route: add the
 * pattern here, create the page under `app/en/...` and `app/pt/...`, and every
 * consumer (nav, footer, command palette, language switcher, metadata helper)
 * picks it up.
 *
 * A path is added only when its content genuinely exists in all locales.
 * Pages whose content source is Spanish-only (blog articles, Argentina tax and
 * salary tools, the privacy policy) stay on the runtime switch with one URL.
 */
export const LOCALIZED_ROUTE_PATTERNS: RegExp[] = [
  /^\/$/,
  /^\/agenthub\/$/,
  /^\/recursos\/ia-router\/$/,
  /^\/recursos\/pypi-stats\/$/,
];

function withTrailingSlash(pathname: string): string {
  if (!pathname) return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

/** Splits a pathname into its locale and the locale-free path. */
export function splitLocale(pathname: string): { locale: Language; pathname: string } {
  const normalized = withTrailingSlash(pathname);
  for (const [locale, prefix] of Object.entries(LOCALE_PREFIXES) as [Language, string][]) {
    if (normalized === `${prefix}/`) return { locale, pathname: '/' };
    if (normalized.startsWith(`${prefix}/`)) {
      return { locale, pathname: normalized.slice(prefix.length) };
    }
  }
  return { locale: DEFAULT_LOCALE, pathname: normalized };
}

/** True when the locale-free path has a generated route for every non-default locale. */
export function hasLocalizedRoute(pathname: string): boolean {
  const base = splitLocale(pathname).pathname;
  return LOCALIZED_ROUTE_PATTERNS.some((pattern) => pattern.test(base));
}

/**
 * Maps a pathname to its counterpart in the requested language.
 * Paths without a localized route resolve to their locale-free version, so the
 * language switcher keeps working as a runtime switch outside the localized set.
 */
export function localizePath(pathname: string, lang: Language): string {
  const base = splitLocale(pathname).pathname;
  const prefix = LOCALE_PREFIXES[lang];
  if (prefix && hasLocalizedRoute(base)) return `${prefix}${base}`;
  return base;
}
