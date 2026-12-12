import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import ScrollTracker from '@/components/shared/ScrollTracker';
import Hero from '@/components/cv/Hero';
import About from '@/components/cv/About';
import FilteredPortfolioSections from '@/components/cv/FilteredPortfolioSections';
import Contact from '@/components/cv/Contact';
import Terminal from '@/components/cv/Terminal';
import JsonLd from '@/components/shared/JsonLd';
import { SITE_URL } from '@/lib/site';

const PAGE_URL = `${SITE_URL}/portfolio/`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EducacionIT Claude Academy",
  description:
    "Curso de Automatización con Claude y Claude Code, dictado por Braian Troncoso en EducacionIT. BigQuery, Python, agentes de IA y Business Intelligence.",
  url: SITE_URL,
  image: `${SITE_URL}/images/brand-mark.png`,
  email: "troncosobraianaxel@gmail.com",
  sameAs: [
    "https://www.linkedin.com/company/educacionit",
    "https://github.com/BraianTroncoso",
  ],
  knowsAbout: [
    "Data Engineering",
    "BigQuery",
    "Python",
    "Machine Learning",
    "Business Intelligence",
    "GenAI",
    "LLMs",
    "Apache Airflow",
    "dbt",
    "Apache Kafka",
    "automatización de procesos",
    "consultoría tecnológica",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Buenos Aires",
    addressCountry: "AR",
  },
  areaServed: {
    "@type": "Country",
    name: "Argentina",
  },
};

export const metadata: Metadata = {
  title: { absolute: 'Portfolio & CV | EducacionIT Claude Academy' },
  description:
    'Perfil del instructor de Automatización con Claude y Claude Code en EducacionIT. Experiencia aplicada en agentes de IA, BigQuery, Python y Business Intelligence.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Portfolio & CV | EducacionIT Claude Academy',
    description:
      'Experiencia aplicada en agentes de IA, BigQuery, Python y Business Intelligence.',
    url: PAGE_URL,
  },
};

export default function PortfolioPage() {
  return (
    <main id="main-content" className="min-h-screen relative signal-portfolio-page">
      <JsonLd data={personSchema} />
      <ScrollTracker />
      <Navbar />
      <Hero />
      <Terminal />
      <About />
      <FilteredPortfolioSections />
      <Contact />
      <Footer />
    </main>
  );
}
