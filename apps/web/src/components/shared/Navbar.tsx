"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Moon, Search, Sun } from "lucide-react";
import Link from "next/link";
import Brand from "./Brand";
import MobileNavigation from "./MobileNavigation";
import { openContactModal } from "./ContactModal";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { localizePath, splitLocale } from "@/lib/i18n-routes";
import { events } from "@/lib/gtag";

const EXPLORE = [
  {
    href: "/blog/",
    es: "Ideas y artículos",
    en: "Ideas & articles",
    pt: "Ideias e artigos",
    detail: {
      es: "Lo que aprendemos al construir",
      en: "What we learn by building",
      pt: "O que aprendemos ao construir",
    },
  },
  {
    href: "/recursos/",
    es: "Herramientas abiertas",
    en: "Open tools",
    pt: "Ferramentas abertas",
    detail: {
      es: "Datos y recursos para usar",
      en: "Data and resources you can use",
      pt: "Dados e recursos para usar",
    },
  },
  {
    href: "/experto-ia/",
    es: "Experto en IA",
    en: "AI Expert",
    pt: "Especialista em IA",
    detail: {
      es: "Wiki de tecnologías de IA",
      en: "Wiki of AI technologies (Spanish)",
      pt: "Wiki de tecnologias de IA (em espanhol)",
    },
  },
  {
    href: "/comunidad/",
    es: "Comunidad",
    en: "Community",
    pt: "Comunidade",
    detail: {
      es: "Colaboradores y proyectos de alumnos",
      en: "Collaborators and student projects",
      pt: "Colaboradores e projetos dos alunos",
    },
  },
  {
    href: "/agenthub/",
    es: "AgentHub",
    en: "AgentHub",
    pt: "AgentHub",
    detail: {
      es: "Agentes y flujos para explorar",
      en: "Explore agents and workflows",
      pt: "Agentes e fluxos para explorar",
    },
  },
];

const LANGUAGE_OPTIONS = [
  { code: "es" as const, label: "ES" },
  { code: "en" as const, label: "EN" },
  { code: "pt" as const, label: "PT" },
];

export default function Navbar() {
  const pathname = usePathname();
  return <StudioNavbar key={pathname} pathname={pathname} />;
}

function StudioNavbar({ pathname }: { pathname: string }) {
  const { theme, cycleTheme } = useTheme();
  const { lang, setLang } = useLanguage();
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);
  const exploreButton = useRef<HTMLButtonElement>(null);
  const home = localizePath("/", lang);
  const tr = (esText: string, enText: string, ptText: string) =>
    lang === "es" ? esText : lang === "en" ? enText : ptText;
  const basePath = splitLocale(pathname).pathname;
  const closeMenus = () => {
    setExploreOpen(false);
  };
  const links = [
    { href: `${home}#proyectos`, label: tr("Proyectos", "Work", "Projetos") },
    {
      href: "/experto-ia/",
      label: tr("Experto en IA", "AI Expert", "Especialista em IA"),
    },
    { href: "/comunidad/", label: tr("Comunidad", "Community", "Comunidade") },
  ];

  useEffect(() => {
    const outside = (event: PointerEvent) => {
      if (!exploreRef.current?.contains(event.target as Node))
        setExploreOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (exploreOpen) {
        setExploreOpen(false);
        exploreButton.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [exploreOpen]);

  const contact = () => {
    closeMenus();
    events.contactClick("studio_navigation");
    openContactModal(
      "studio_navigation",
      tr(
        "Quiero conversar sobre un proyecto para mi negocio.",
        "I would like to discuss a project for my business.",
        "Quero conversar sobre um projeto para o meu negócio."
      )
    );
  };

  const switchLanguage = (
    event: React.MouseEvent<HTMLAnchorElement>,
    next: Language
  ) => {
    if (next === lang) {
      event.preventDefault();
      closeMenus();
      return;
    }
    events.languageSwitch(lang, next);
    const target = localizePath(pathname, next);
    closeMenus();
    if (target === pathname) {
      event.preventDefault();
      setLang(next);
    } else {
      // Keep the link's destination stable until the native document navigation.
      // A synchronous context update would render the inverse language URL here.
      localStorage.setItem("language", next);
      event.currentTarget.href = `${target}${window.location.search}${window.location.hash}`;
    }
  };

  return (
    <>
      <header className="mga-nav">
        <nav
          className="mga-nav__inner"
          aria-label={tr(
            "Navegación principal",
            "Main navigation",
            "Navegação principal"
          )}
        >
          <Link
            href={home}
            className="mga-nav__brand"
            aria-label="EducacionIT — Home"
            onClick={closeMenus}
          >
            <Brand />
          </Link>
          <div className="mga-nav__links">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => {
                  closeMenus();
                  events.navClick(href, label);
                }}
              >
                {label}
              </Link>
            ))}
            <div className="mga-nav__explore" ref={exploreRef}>
              <button
                ref={exploreButton}
                onClick={() => setExploreOpen(!exploreOpen)}
                aria-expanded={exploreOpen}
                aria-controls="mga-explore"
              >
                {tr("Explorar", "Explore", "Explorar")}
                <ChevronDown size={13} />
              </button>
              {exploreOpen && (
                <div id="mga-explore" className="mga-nav__dropdown">
                  {EXPLORE.map((item) => (
                    <Link
                      href={localizePath(item.href, lang)}
                      key={item.href}
                      onClick={closeMenus}
                      aria-current={
                        basePath.startsWith(item.href) ? "page" : undefined
                      }
                    >
                      <span>
                        {item[lang]}
                        <ArrowUpRight size={16} />
                      </span>
                      <small>{item.detail[lang]}</small>
                    </Link>
                  ))}
                  <button
                    onClick={() => {
                      closeMenus();
                      window.dispatchEvent(
                        new CustomEvent("toggle-command-palette")
                      );
                    }}
                  >
                    <Search size={15} />
                    {tr("Buscar en el sitio", "Search the site", "Buscar no site")}
                    <kbd>⌘ K</kbd>
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="mga-nav__actions">
            <div
              className="mga-nav__lang"
              role="group"
              aria-label={tr("Cambiar idioma", "Change language", "Mudar idioma")}
            >
              {LANGUAGE_OPTIONS.map(({ code, label }, index) => (
                <span key={code} className="mga-nav__lang-item">
                  {index > 0 && (
                    <span aria-hidden="true" className="mga-nav__lang-sep">
                      ·
                    </span>
                  )}
                  <a
                    href={localizePath(pathname, code)}
                    onClick={(event) => switchLanguage(event, code)}
                    aria-current={lang === code ? "true" : undefined}
                    className={lang === code ? "is-active" : undefined}
                  >
                    {label}
                  </a>
                </span>
              ))}
            </div>
            <button
              className="mga-nav__utility"
              onClick={cycleTheme}
              aria-label={tr(
                `Activar tema ${theme === "dark" ? "claro" : "oscuro"}`,
                `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
                `Ativar tema ${theme === "dark" ? "claro" : "escuro"}`
              )}
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button className="mga-nav__cta" onClick={contact}>
              {tr("Hablemos", "Let’s talk", "Vamos falar")}
              <ArrowUpRight size={17} />
            </button>
          </div>
        </nav>
      </header>
      <MobileNavigation pathname={pathname} onContact={contact} />
    </>
  );
}
