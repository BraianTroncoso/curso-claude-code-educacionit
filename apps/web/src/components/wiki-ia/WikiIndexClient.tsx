'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Search } from 'lucide-react';
import StudioPageIntro from '@/components/shared/StudioPageIntro';
import type { WikiCategory, WikiEntryMeta, WikiStatus } from '@/lib/wikiIa';
import { useLanguage } from '@/contexts/LanguageContext';

const formatDate = (value: string) =>
  new Date(`${value}T12:00:00`).toLocaleDateString('es-AR', { year: 'numeric', month: 'short', day: 'numeric' });

export default function WikiIndexClient({
  entries,
  categories,
  statuses,
}: {
  entries: WikiEntryMeta[];
  categories: Record<WikiCategory, string>;
  statuses: Record<WikiStatus, string>;
}) {
  const { lang } = useLanguage();
  const [category, setCategory] = useState<WikiCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const usedCategories = (Object.keys(categories) as WikiCategory[]).filter((key) =>
    entries.some((entry) => entry.category === key)
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesCategory = category === 'all' || entry.category === category;
      const searchable = `${entry.title[lang]} ${entry.summary[lang]} ${categories[entry.category]}`.toLowerCase();
      return matchesCategory && (!normalized || searchable.includes(normalized));
    });
  }, [entries, category, query, categories, lang]);

  const lastUpdate = entries.reduce((latest, entry) => (entry.updated > latest ? entry.updated : latest), '');

  return (
    <>
      <StudioPageIntro
        eyebrow="EducacionIT / Experto en IA"
        title={<>La IA cambia rápido.<br /><em>Acá la explicamos simple.</em></>}
        description="Una wiki breve de las tecnologías de IA que van saliendo: qué son, para qué sirven y dónde leer la fuente oficial. Cada entrada indica cuándo se revisó por última vez."
        aside={
          <div className="mga-page-count">
            <strong>{entries.length}</strong>
            <span>{lastUpdate ? `tecnologías · revisada el ${formatDate(lastUpdate)}` : 'tecnologías'}</span>
            <a className="mga-text-link" href="#wiki">Ver la wiki<ArrowDown size={16} /></a>
          </div>
        }
      />

      <section id="wiki" className="signal-editorial-index">
        <div className="signal-editorial-index__top">
          <div><span className="signal-eyebrow">Wiki</span><h2>Tecnologías.</h2></div>
          <label className="signal-blog-search">
            <Search size={18} />
            <span className="sr-only">Buscar tecnologías</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar: MCP, agentes, RAG…" />
          </label>
        </div>

        <div className="signal-blog-filters" role="group" aria-label="Filtrar por categoría">
          <button className={category === 'all' ? 'is-active' : ''} aria-pressed={category === 'all'} onClick={() => setCategory('all')}>
            Todas <span>{entries.length}</span>
          </button>
          {usedCategories.map((key) => (
            <button key={key} className={category === key ? 'is-active' : ''} aria-pressed={category === key} onClick={() => setCategory(key)}>
              {categories[key]} <span>{entries.filter((entry) => entry.category === key).length}</span>
            </button>
          ))}
        </div>

        <div className="signal-post-grid">
          {filtered.map((entry) => (
            <Link key={entry.slug} href={`/experto-ia/${entry.slug}/`} className="signal-post-card">
              <div className="signal-post-card__meta"><span>{categories[entry.category]}</span><span>{statuses[entry.status]}</span></div>
              <h3>{entry.title[lang]}</h3>
              <p>{entry.summary[lang]}</p>
              <div className="signal-post-card__footer"><span>Revisado {formatDate(entry.updated)}</span><span /><ArrowUpRight size={17} /></div>
            </Link>
          ))}
        </div>

        {!filtered.length && <p className="signal-empty-state">No encontramos tecnologías con ese criterio.</p>}
      </section>
    </>
  );
}
