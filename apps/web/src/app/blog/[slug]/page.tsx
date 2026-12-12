import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ScrollTracker from "@/components/shared/ScrollTracker";
import JsonLd from "@/components/shared/JsonLd";
import { getPostBySlug, getAllSlugs } from "@/lib/blog";
import ArticleMobileActions from "@/components/blog/ArticleMobileActions";
import { ArticleHeaderText, ArticleContent } from "@/components/blog/ArticleBody";
import ContentEngagementTracker from "@/components/shared/ContentEngagementTracker";
import { SITE_URL } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  const postUrl = `${SITE_URL}/blog/${slug}/`;

  return {
    title: post.title.es,
    description: post.excerpt.es,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.title.es,
      description: post.excerpt.es,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      url: postUrl,
      images: [
        {
          url: `${SITE_URL}/og.png`,
          width: 1200,
          height: 630,
          alt: post.title.es,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-300 mb-4">
              Post no encontrado
            </h1>
            <Link href="/blog/" className="text-sky-400 hover:text-sky-300">
              ← Volver al blog
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  const postUrl = `${SITE_URL}/blog/${slug}/`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title.es,
    description: post.excerpt.es,
    url: postUrl,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "es",
    author: {
      "@type": "Person",
      name: "EducacionIT",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Person",
      name: "EducacionIT",
      url: SITE_URL,
      image: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/brand-mark.png`,
      },
    },
    image: {
      "@type": "ImageObject",
      url: `${SITE_URL}/og.png`,
      width: 1200,
      height: 630,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    keywords: post.tags?.join(", ") ?? "",
    articleSection: post.category,
    isPartOf: {
      "@type": "Blog",
      name: "Blog Técnico — EducacionIT",
      url: `${SITE_URL}/blog/`,
    },
  };

  return (
    <main id="main-content" className="min-h-screen signal-article-page">
      <JsonLd data={articleSchema} />
      <ContentEngagementTracker
        contentType="article"
        contentId={slug}
        title={post.title.es}
      />
      <ScrollTracker site_section="blog" />
      <Navbar />

      <article className="mga-article-shell mga-container">
        {/* Back link */}
        <Link
          href="/blog/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-sky-400 transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          Volver al blog
        </Link>

        {/* Header */}
        <header className="mga-article-header mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="text-xs px-2 py-0.5 bg-sky-500/20 text-sky-300 border border-sky-500/30 rounded-full font-medium">
              {post.category}
            </span>
            {post.featured && (
              <span className="text-xs px-2 py-0.5 bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 rounded-full">
                ⭐ Featured
              </span>
            )}
          </div>

          <ArticleHeaderText title={post.title} excerpt={post.excerpt} />

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 pb-6 border-b border-white/10">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} />
              {new Date(post.date).toLocaleDateString("es-AR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} />
              {post.readTime}
            </span>
            <div className="flex gap-2 flex-wrap">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 text-xs text-gray-400"
                >
                  <Tag size={10} />
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <ArticleMobileActions slug={slug} title={post.title.es} />
        </header>

        {/* Content */}
        <div className="mga-article-layout">
          <aside className="mga-article-rail" aria-label="Sobre esta lectura">
            <strong>{post.author}</strong>
            <span>{post.readTime}</span>
            <span>{post.category.replaceAll("-", " ")}</span>
            <Link href="/blog/">Explorar otras ideas ↗</Link>
            <Link href="/comunidad/">Sumá tu proyecto ↗</Link>
          </aside>
          <ArticleContent contentHtml={post.contentHtml} />
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-gray-400 text-sm mb-4">
            Escrito por{" "}
            <span className="text-sky-400 font-medium">{post.author}</span>
          </p>
          <div className="flex gap-4">
            <Link
              href="/blog/"
              className="text-sm text-sky-400 hover:text-sky-300 transition-colors"
            >
              ← Otros artículos
            </Link>
            <Link
              href="/servicios/"
              className="text-sm text-sky-400 hover:text-sky-300 transition-colors"
            >
              Servicios →
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
