import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import AgentHubPageClient from '@/components/agenthub/AgentHubPageClient';
import JsonLd from '@/components/shared/JsonLd';
import { buildLocalizedMetadata } from '@/lib/localizedMetadata';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = buildLocalizedMetadata({
  path: '/agenthub/',
  locale: 'en',
  title: 'EducacionIT AgentHub | AI agents connected to your data',
  description: 'A platform to create, connect and embed AI agents with controlled inference costs. Try the EducacionIT assistant rebuilt on the platform, live.',
  openGraphDescription: 'Try a live AI agent with knowledge, tools and rules, and see how it is built.',
});

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'EducacionIT AgentHub',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description: 'Agent-as-a-Service platform to create, connect to data and embed AI agents in a website.',
  url: `${SITE_URL}/en/agenthub/`,
  publisher: { '@type': 'Organization', name: 'EducacionIT', url: SITE_URL },
};

export default function AgentHubPageEn() {
  return (
    <main id="main-content" className="signal-services-page">
      <JsonLd data={softwareSchema} />
      <Navbar />
      <AgentHubPageClient />
      <Footer />
    </main>
  );
}
