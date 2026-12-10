import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import ScrollTracker from '@/components/shared/ScrollTracker';
import JsonLd from '@/components/shared/JsonLd';
import FloatingCTA from '@/components/shared/FloatingCTA';
import MethodologyContent from './MethodologyContent';
import ContentEngagementTracker from '@/components/shared/ContentEngagementTracker';

const PAGE_URL =
  'https://www.educacionit.com/blog/special/funnel-hipotecario-bna/methodology/';

export const metadata: Metadata = {
  title:
    'Metodología y Fuentes — Funnel Hipotecario BNA Argentina 2025 | EducacionIT',
  description:
    'Trazabilidad completa: cada dato → fuente original. Documento de metodología del informe sobre acceso al crédito hipotecario del Banco Nación.',
  keywords: [
    'metodología',
    'fuentes',
    'crédito hipotecario datos',
    'BCRA hipotecarios',
    'BNA datos',
    'INDEC informalidad',
    'déficit habitacional argentina',
    'mortgage data argentina',
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: 'article',
    title: 'Metodología y Fuentes — Funnel Hipotecario BNA 2025',
    description:
      'Trazabilidad completa entre cada afirmación del informe y los datos crudos que la respaldan.',
    url: PAGE_URL,
    siteName: 'EducacionIT',
    locale: 'es_AR',
    alternateLocale: 'en_US',
    publishedTime: '2026-04-13T00:00:00Z',
    authors: ['EducacionIT'],
  },
  twitter: {
    card: 'summary',
    site: '@educacionit',
    creator: '@educacionit',
    title: 'Metodología — Funnel Hipotecario BNA 2025',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

const schema = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'Metodología y Fuentes — Funnel Hipotecario BNA Argentina 2025',
  description:
    'Documento de trazabilidad: dato → fuente para el informe del funnel de acceso al crédito hipotecario del Banco Nación.',
  url: PAGE_URL,
  datePublished: '2026-04-13T00:00:00Z',
  dateModified: '2026-04-13T00:00:00Z',
  author: {
    '@type': 'Person',
    name: 'EducacionIT',
    url: 'https://www.educacionit.com',
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
  inLanguage: ['es', 'en'],
  articleSection: 'Methodology',
};

export default function MethodologyPage() {
  return (
    <main id="main-content" className="min-h-screen mga-report-page">
      <JsonLd data={schema} />
      <ContentEngagementTracker contentType="methodology" contentId="funnel_hipotecario_bna_methodology" />
      <ScrollTracker />
      <Navbar />
      <MethodologyContent />
      <Footer />
      <FloatingCTA labelKey="floating_cta_blog" site_section="methodology" />
    </main>
  );
}
