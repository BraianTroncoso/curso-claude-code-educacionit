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
  fetchConsultingPacks,
  fetchCaseStudies,
  fetchCvMeta,
  fetchCvAbout,
  fetchTechStack,
  fetchConsultingMeta,
  fetchBlogPosts,
  fetchBlogCategories,
  fetchVideos,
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
import { getCareerExperienceYears } from "@/lib/experience";

const GA_ID = "G-DG0SLT5RY3";
const SITE_URL = "https://www.educacionit.com";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "EducacionIT",
  url: SITE_URL,
  sameAs: ["https://www.linkedin.com/company/educacionit"],
  logo: `${SITE_URL}/images/favicon-192.png`,
  description: `Estudio de tecnología aplicada: agentes de IA, automatización, software y datos. Más de ${getCareerExperienceYears()} años de experiencia en Data & Analytics.`,
  "@id": `${SITE_URL}/#organization`,
  email: "hola@educacionit.com",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "hola@educacionit.com",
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
  name: "EducacionIT",
  url: SITE_URL,
  description:
    "Agentes de IA, automatización, software y datos. Proyectos, ideas y herramientas abiertas.",
  publisher: {
    "@type": "Organization",
    name: "EducacionIT",
  },
  inLanguage: ["es", "en"],
};

export const metadata: Metadata = {
  applicationName: "EducacionIT",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "EducacionIT",
  },
  title: {
    default: "EducacionIT | Agentes de IA, automatización y software",
    template: "%s | EducacionIT",
  },
  description: `Agentes de IA, automatizaciones, software y datos para tu negocio. Proyectos, ideas y herramientas abiertas con más de ${getCareerExperienceYears()} años de experiencia en Data & Analytics.`,
  keywords: [
    "data analytics",
    "consultoría tecnológica",
    "automatización",
    "business intelligence",
    "python",
    "machine learning",
    "data engineer",
    "buenos aires",
  ],
  authors: [{ name: "EducacionIT", url: SITE_URL }],
  creator: "EducacionIT",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://www.educacionit.com",
    siteName: "EducacionIT",
    title: "EducacionIT | Agentes de IA, automatización y software",
    description:
      "Agentes de IA, automatización, software y datos. Proyectos, ideas y herramientas abiertas.",
    images: [
      {
        url: "https://www.educacionit.com/og.png",
        width: 1200,
        height: 630,
        alt: "EducacionIT — Menos tareas. Más posibilidades.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://www.educacionit.com/og.png"],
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
    consultingPacks,
    caseStudies,
    cvMeta,
    cvAbout,
    techStack,
    consultingMeta,
    blogPosts,
    blogCategories,
    videos,
  ] = await Promise.all([
    fetchProjects(),
    fetchConsultingPacks(),
    fetchCaseStudies(),
    fetchCvMeta(),
    fetchCvAbout(),
    fetchTechStack(),
    fetchConsultingMeta(),
    fetchBlogPosts(),
    fetchBlogCategories(),
    fetchVideos(),
  ]);

  return (
    <html lang="es" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Domain redirect — raw <script> in <head> so it fires before any React code */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){if(window.location.hostname!=='www.educacionit.com')return;var p=window.location.pathname,s=window.location.search,t;if(p==='/'||p===''||p==='/index.html')t='/portfolio/';else if(/^\\/consulting(\\/|$|\\?)/.test(p))t='/';else t=p;window.location.replace('https://www.educacionit.com'+t+s);})();`,
          }}
        />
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
                  consultingPacks,
                  caseStudies,
                  cvMeta,
                  cvAbout,
                  techStack,
                  consultingMeta,
                  blogPosts,
                  blogCategories,
                  videos,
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
