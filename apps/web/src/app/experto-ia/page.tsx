import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import ScrollTracker from '@/components/shared/ScrollTracker';
import WikiIndexClient from '@/components/wiki-ia/WikiIndexClient';
import { buildLocalizedMetadata } from '@/lib/localizedMetadata';
import { CATEGORIES, STATUSES, getAllEntries } from '@/lib/wikiIa';

export const metadata: Metadata = buildLocalizedMetadata({
  path: '/experto-ia/',
  locale: 'es',
  title: 'Experto en IA | Wiki de tecnologías de IA',
  description:
    'Wiki breve de las tecnologías de IA que van saliendo: MCP, agentes, RAG, modelos de razonamiento y más, explicadas en lenguaje claro y con fuentes oficiales.',
});

export default function ExpertoIaPage() {
  const entries = getAllEntries();

  return (
    <main id="main-content" className="min-h-screen signal-editorial-page">
      <ScrollTracker site_section="experto-ia" />
      <Navbar />
      <WikiIndexClient entries={entries} categories={CATEGORIES} statuses={STATUSES} />
      <Footer />
    </main>
  );
}
