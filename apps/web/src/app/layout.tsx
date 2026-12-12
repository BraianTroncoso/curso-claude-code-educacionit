import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { SiteDataProvider } from "@/contexts/SiteDataContext";
import AppShell from "@/components/shared/AppShell";
import { DataErrorBoundary } from "@/components/shared/DataErrorBoundary";
import JsonLd from "@/components/shared/JsonLd";
import ContactModal from "@/components/shared/ContactModal";
import CommandPalette from "@/components/shared/CommandPalette";
import RouteProgress from "@/components/shared/RouteProgress";
import Script from "next/script";
import {
  fetchProjects,
  fetchCvMeta,
  fetchCvAbout,
  fetchTechStack,
  fetchBlogPosts,
  fetchBlogCategories,
} from "@/lib/queries";
import "./globals.css";
import "./signal.css";
import "./agenthub.css";
import "./studio.css";
import "./studio-theme.css";
import "./studio-pages.css";
import "./studio-assistant.css";
import "./studio-projects.css";
import "./studio-mobile.css";
import { SITE_URL } from "@/lib/site";

const GA_ID = "G-DG0SLT5RY3";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EducacionIT Claude Academy",
  url: SITE_URL,
  sameAs: ["https://www.linkedin.com/company/educacionit"],
  logo: `${SITE_URL}/images/favicon-192.png`,
  description: "Curso de Automatización con Claude y Claude Code — EducacionIT. Sitio del curso, proyectos de alumnos y wiki de IA.",
  "@id": `${SITE_URL}/#organization`,
  email: "troncosobraianaxel@gmail.com",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "troncosobraianaxel@gmail.com",
    availableLanguage: ["es", "en"],
    areaServed: ["AR", "LATAM"],
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Buenos Aires",
    addressCountry: "AR",
  },
  areaServed: { "@type": "Country", name: "Argentina" },
  knowsAbout: [
    "automatización de procesos",
    "inteligencia artificial aplicada",
    "Business Intelligence",
    "Data Engineering",
    "consultoría tecnológica",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "EducacionIT Claude Academy",
  url: SITE_URL,
  description:
    "Sitio del curso de Automatización con Claude y Claude Code de EducacionIT: proyectos de alumnos, blog técnico y wiki de IA.",
  publisher: {
    "@type": "Organization",
    name: "EducacionIT Claude Academy",
  },
  inLanguage: ["es", "en"],
};

export const metadata: Metadata = {
  applicationName: "Claude Academy",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Claude Academy",
  },
  title: {
    default: "EducacionIT Claude Academy | Automatización con Claude y Claude Code",
    template: "%s | EducacionIT Claude Academy",
  },
  description: "Curso de Automatización con Claude y Claude Code — EducacionIT. Proyectos de alumnos, blog técnico y wiki de IA.",
  keywords: [
    "claude code",
    "claude academy",
    "automatización con ia",
    "curso claude",
    "educacionit",
    "agentes de ia",
    "mcp",
    "buenos aires",
  ],
  authors: [{ name: "Braian Troncoso", url: SITE_URL }],
  creator: "Braian Troncoso",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "EducacionIT Claude Academy",
    title: "EducacionIT Claude Academy | Automatización con Claude y Claude Code",
    description:
      "Curso de Automatización con Claude y Claude Code — EducacionIT. Proyectos de alumnos, blog técnico y wiki de IA.",
    images: [
      {
        url: `${SITE_URL}/og.png`,
        width: 1200,
        height: 630,
        alt: "EducacionIT Claude Academy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_URL}/og.png`],
  },
  icons: {
    apple: "/images/favicon-192.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#11161d" },
    { media: "(prefers-color-scheme: light)", color: "#e9ece7" },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [
    projects,
    cvMeta,
    cvAbout,
    techStack,
    blogPosts,
    blogCategories,
  ] = await Promise.all([
    fetchProjects(),
    fetchCvMeta(),
    fetchCvAbout(),
    fetchTechStack(),
    fetchBlogPosts(),
    fetchBlogCategories(),
  ]);

  return (
    <html lang="es" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var s=localStorage.getItem('theme');var l=s==='light'||(s!=='dark'&&s!=='terminal'&&window.matchMedia('(prefers-color-scheme: light)').matches);document.documentElement.classList.add(l?'light':'dark');if(l)document.documentElement.classList.add('light-mode')}catch(e){}})();` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />

        <meta name="geo.region" content="AR-C" />
        <meta name="geo.placename" content="Buenos Aires" />
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};var c=null;try{c=localStorage.getItem('mga_consent_v1')}catch(e){};var analytics=c==='analytics'||c==='all'?'granted':'denied';var ads=c==='all'?'granted':'denied';window.gtag('consent','default',{analytics_storage:analytics,ad_storage:ads,ad_user_data:ads,ad_personalization:ads,wait_for_update:500});window.gtag('set','ads_data_redaction',true);})();`,
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Saltar al contenido
        </a>
        <DataErrorBoundary>
          <ThemeProvider>
            <LanguageProvider>
              <SiteDataProvider
                initialData={{
                  projects,
                  cvMeta,
                  cvAbout,
                  techStack,
                  blogPosts,
                  blogCategories,
                }}
              >
                <div className="scroll-progress" />
                <RouteProgress />
                <AppShell>{children}</AppShell>
                <ContactModal />
                <CommandPalette />
              </SiteDataProvider>
            </LanguageProvider>
          </ThemeProvider>
        </DataErrorBoundary>
        {/* GA4 */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){dataLayer.push(arguments);};
            gtag('js', new Date());
            gtag('config', '${GA_ID}', {
              send_page_view: false,
              site_section: 'cv',
            });
            window.mgaAnalyticsReady = true;
          `}
        </Script>
      </body>
    </html>
  );
}
