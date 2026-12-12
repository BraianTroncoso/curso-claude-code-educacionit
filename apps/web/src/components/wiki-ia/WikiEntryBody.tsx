"use client";

import { useLanguage } from "@/contexts/LanguageContext";

type Localized = { es: string; en: string; pt: string };

/**
 * The wiki stays on a single, Spanish-primary URL (no /en//pt route), but the
 * title/summary/body swap with the navbar's language switcher when a
 * translated sibling file (`slug.en.md`/`slug.pt.md`) exists — see
 * `getEntryBySlug` in `@/lib/wikiIa`. Falls back to Spanish otherwise.
 */
export function WikiHeaderText({ title, summary }: { title: Localized; summary: Localized }) {
  const { lang } = useLanguage();
  return (
    <>
      <h1 className="signal-article-title text-3xl sm:text-4xl font-black text-gray-100 leading-tight mb-4">{title[lang]}</h1>
      <p className="text-gray-400 text-lg leading-relaxed mb-6">{summary[lang]}</p>
    </>
  );
}

export function WikiContent({ contentHtml }: { contentHtml: Localized }) {
  const { lang } = useLanguage();
  return (
    <div
      className="prose prose-invert prose-sky max-w-none
      prose-headings:text-gray-100 prose-headings:font-bold
      prose-p:text-gray-300 prose-p:leading-relaxed
      prose-a:text-sky-400 prose-a:no-underline hover:prose-a:underline
      prose-code:text-sky-300 prose-code:bg-sky-500/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
      prose-strong:text-gray-100 prose-li:text-gray-300"
      dangerouslySetInnerHTML={{ __html: contentHtml[lang] }}
    />
  );
}

export function RelatedLabel({ titles, slug }: { titles: Map<string, Localized>; slug: string }) {
  const { lang } = useLanguage();
  const title = titles.get(slug);
  return <>{title ? title[lang] : slug}</>;
}
