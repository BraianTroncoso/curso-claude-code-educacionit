import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import ScrollTracker from '@/components/shared/ScrollTracker';
import Hero from '@/components/cv/Hero';
import About from '@/components/cv/About';
import FilteredPortfolioSections from '@/components/cv/FilteredPortfolioSections';
import PortfolioConsultingCTA from '@/components/cv/PortfolioConsultingCTA';
import Contact from '@/components/cv/Contact';
import Terminal from '@/components/cv/Terminal';
import { getCareerExperienceYears } from '@/lib/experience';
import JsonLd from '@/components/shared/JsonLd';

const SITE_URL = 'https://www.educacionit.com';
const PAGE_URL = `${SITE_URL}/portfolio/`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EducacionIT",
  description:
    `Instituto de formación en tecnología con más de ${getCareerExperienceYears()} años de experiencia aplicada en Data & Analytics, Automatización e IA. Experto en BigQuery, Python, Machine Learning, IA y Business Intelligence. Consultoría de automatización para PyMEs en Argentina.`,
  url: SITE_URL,
  image: `${SITE_URL}/images/brand-mark.png`,
  email: "info@educacionit.com",
  sameAs: [
    "https://www.linkedin.com/company/educacionit",
    "https://github.com/BraianTroncoso",
    "https://twitter.com/educacionit",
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
  title: { absolute: 'Portfolio & CV | EducacionIT - Data & Analytics Leader' },
  description:
    `Portfolio profesional de EducacionIT. ${getCareerExperienceYears()}+ años de experiencia aplicada en Data & Analytics, Automatización e IA. Expertos en BigQuery, Python, ML, IA y Business Intelligence.`,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Portfolio & CV | EducacionIT',
    description:
      `${getCareerExperienceYears()}+ años de experiencia aplicada en Data & Analytics, Automatización e IA. Expertos en BigQuery, Python, ML e IA.`,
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
      <PortfolioConsultingCTA />
      <Contact />
      <Footer />
    </main>
  );
}
