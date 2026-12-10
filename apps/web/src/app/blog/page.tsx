import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import NewsletterBanner from '@/components/shared/NewsletterBanner';
import ScrollTracker from '@/components/shared/ScrollTracker';
import BlogClientPage from './BlogClientPage';
import { getAllPostsMeta, getCategories } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog Técnico | Data Engineering en las Trincheras',
  description:
    'Artículos técnicos sobre Data Engineering, Python, Automatización con IA y Business Intelligence. Experiencias reales de implementación en empresas.',
  alternates: {
    canonical: 'https://www.educacionit.com/blog/',
  },
  openGraph: {
    title: 'Blog Técnico - EducacionIT',
    description: 'Data Engineering en las Trincheras: artículos técnicos sobre IA, Python y datos.',
    url: 'https://www.educacionit.com/blog/',
  },
};

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getAllPostsMeta(), getCategories()]);

  return (
    <main id="main-content" className="min-h-screen signal-editorial-page">
      <ScrollTracker />
      <Navbar />
      <BlogClientPage posts={posts} categories={categories} />
      <NewsletterBanner />
      <Footer />
    </main>
  );
}
