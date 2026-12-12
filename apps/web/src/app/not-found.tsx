"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { localizePath } from "@/lib/i18n-routes";

const KNOWN_REDIRECTS = [
  { pattern: /\/consulting/i, target: "/" },
  { pattern: /\/consultoria/i, target: "/" },
  { pattern: /\/servicios/i, target: "/" },
  { pattern: /\/cv\b/i, target: "/portfolio/" },
];
const PAGES = [
  { href: "/", es: "Inicio", en: "Home", pt: "Início" },
  { href: "/experto-ia/", es: "Experto en IA", en: "AI Expert", pt: "Especialista em IA" },
  { href: "/comunidad/", es: "Comunidad", en: "Community", pt: "Comunidade" },
  { href: "/blog/", es: "Ideas y artículos", en: "Ideas & articles", pt: "Ideias e artigos" },
  { href: "/recursos/", es: "Herramientas abiertas", en: "Open tools", pt: "Ferramentas abertas" },
];
export default function NotFound() {
  const { lang } = useLanguage();
  const router = useRouter();
  useEffect(() => {
    const match = KNOWN_REDIRECTS.find(({ pattern }) =>
      pattern.test(window.location.pathname)
    );
    if (match) router.replace(match.target);
  }, [router]);
  return (
    <>
      <Navbar />
      <main id="main-content" className="mga-container mga-error-page">
        <span className="mga-kicker">EducacionIT / 404</span>
        <h1>
          {{
            es: "Esta idea todavía no tiene página.",
            en: "This idea does not have a page yet.",
            pt: "Esta ideia ainda não tem página.",
          }[lang]}
        </h1>
        <p>
          {{
            es: "La dirección que buscás no existe o cambió de lugar. Podés seguir explorando desde acá.",
            en: "The address you are looking for does not exist or has moved. Keep exploring from here.",
            pt: "O endereço que você procura não existe ou mudou de lugar. Continue explorando a partir daqui.",
          }[lang]}
        </p>
        <nav
          className="mga-error-links"
          aria-label={{ es: "Seguir explorando", en: "Keep exploring", pt: "Continuar explorando" }[lang]}
        >
          {PAGES.map((page) => (
            <Link key={page.href} href={localizePath(page.href, lang)}>
              {page[lang]}
              <ArrowUpRight size={20} />
            </Link>
          ))}
        </nav>
        <button className="mga-text-link" onClick={() => window.history.back()}>
          <ArrowLeft size={16} />
          {{
            es: "Volver a la página anterior",
            en: "Back to the previous page",
            pt: "Voltar à página anterior",
          }[lang]}
        </button>
      </main>
      <Footer />
    </>
  );
}
