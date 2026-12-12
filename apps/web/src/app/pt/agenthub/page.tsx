import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import AgentHubPageClient from '@/components/agenthub/AgentHubPageClient';
import JsonLd from '@/components/shared/JsonLd';
import { buildLocalizedMetadata } from '@/lib/localizedMetadata';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = buildLocalizedMetadata({
  path: '/agenthub/',
  locale: 'pt',
  title: 'EducacionIT AgentHub | Agentes de IA conectados aos seus dados',
  description: 'Uma plataforma para criar, conectar e incorporar agentes de IA com custos de inferência controlados. Teste ao vivo o assistente da EducacionIT reconstruído na plataforma.',
  openGraphDescription: 'Teste ao vivo um agente de IA com conhecimento, ferramentas e regras, e veja como foi construído.',
});

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'EducacionIT AgentHub',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: 'Plataforma Agent-as-a-Service para criar, conectar a dados e incorporar agentes de IA em um site.',
  url: `${SITE_URL}/pt/agenthub/`,
  publisher: { '@type': 'Organization', name: 'EducacionIT', url: SITE_URL },
};

export default function AgentHubPagePt() {
  return (
    <main id="main-content" className="signal-services-page">
      <JsonLd data={softwareSchema} />
      <Navbar />
      <AgentHubPageClient />
      <Footer />
    </main>
  );
}
