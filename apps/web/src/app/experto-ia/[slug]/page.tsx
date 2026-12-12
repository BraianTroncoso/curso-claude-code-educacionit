import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, Calendar } from 'lucide-react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import ScrollTracker from '@/components/shared/ScrollTracker';
import JsonLd from '@/components/shared/JsonLd';
import ContextBackLink from '@/components/shared/ContextBackLink';
import { buildLocalizedMetadata, absoluteUrl } from '@/lib/localizedMetadata';
import { CATEGORIES, STATUSES, getAllEntries, getAllSlugs, getEntryBySlug } from '@/lib/wikiIa';
import { WikiHeaderText, WikiContent, RelatedLabel } from '@/components/wiki-ia/WikiEntryBody';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getEntryBySlug(slug);
  if (!entry) return { title: 'Tecnología no encontrada' };
  return buildLocalizedMetadata({
    path: `/experto-ia/${slug}/`,
    locale: 'es',
    title: `${entry.title.es} | Experto en IA`,
    description: entry.summary.es,
  });
}

const formatDate = (value: string) =>
  new Date(`${value}T12:00:00`).toLocaleDateString('es-AR', { year: 'numeric', month: 'long', day: 'numeric' });

export default async function WikiEntryPage({ params }: PageProps) {
  const { slug } = await params;
  const entry = await getEntryBySlug(slug);
  if (!entry) notFound();

  const titles = new Map(getAllEntries().map((item) => [item.slug, item.title]));
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: entry.title.es,
    description: entry.summary.es,
    url: absoluteUrl(`/experto-ia/${slug}/`),
    inDefinedTermSet: { '@type': 'DefinedTermSet', name: 'Experto en IA — EducacionIT', url: absoluteUrl('/experto-ia/') },
  };

  return (
    <main id="main-content" className="min-h-screen signal-article-page">
      <JsonLd data={schema} />
      <ScrollTracker site_section="experto-ia" />
      <Navbar />

      <article className="mga-article-shell mga-container">
        <ContextBackLink href="/experto-ia/" label="Volver a Experto en IA" />

        <header className="mga-article-header mb-10 mt-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs px-2 py-0.5 bg-sky-500/20 text-sky-300 border border-sky-500/30 rounded-full font-medium">
              {CATEGORIES[entry.category]}
            </span>
            <span className="text-xs px-2 py-0.5 border border-white/15 rounded-full text-gray-300">
              {STATUSES[entry.status]}
            </span>
          </div>
          <WikiHeaderText title={entry.title} summary={entry.summary} />
          <p className="flex items-center gap-1.5 text-sm text-gray-500 pb-6 border-b border-white/10">
            <Calendar size={14} />
            Última revisión: {formatDate(entry.updated)}
          </p>
        </header>

        <div className="mga-article-layout">
          <aside className="mga-article-rail" aria-label="Sobre esta entrada">
            <strong>Experto en IA</strong>
            <span>{CATEGORIES[entry.category]}</span>
            <span>{STATUSES[entry.status]}</span>
            <Link href="/experto-ia/">Ver todas las tecnologías ↗</Link>
          </aside>
          <div>
            <WikiContent contentHtml={entry.contentHtml} />

            <section className="mt-12 pt-8 border-t border-white/10" aria-labelledby="fuentes">
              <h2 id="fuentes" className="text-xl font-bold text-gray-100 mb-4">Fuentes</h2>
              <ul className="space-y-2">
                {entry.sources.map((source) => (
                  <li key={source.url}>
                    <a className="inline-flex items-center gap-1 text-sky-400 hover:underline" href={source.url} target="_blank" rel="noopener noreferrer">
                      {source.label}
                      <ArrowUpRight size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {entry.related.length > 0 && (
              <section className="mt-10" aria-labelledby="relacionados">
                <h2 id="relacionados" className="text-xl font-bold text-gray-100 mb-4">Relacionados</h2>
                <div className="flex flex-wrap gap-2">
                  {entry.related.map((related) => (
                    <Link key={related} href={`/experto-ia/${related}/`} className="text-sm px-3 py-1.5 border border-white/15 rounded-full text-gray-300 hover:text-sky-300 hover:border-sky-500/40">
                      <RelatedLabel titles={titles} slug={related} />
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
