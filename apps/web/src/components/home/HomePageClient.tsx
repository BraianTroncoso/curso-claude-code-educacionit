"use client";

import { ArrowUpRight, Github } from "lucide-react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import ScrollTracker from "@/components/shared/ScrollTracker";
import ClientPortfolio from "./ClientPortfolio";
import { useLanguage } from "@/contexts/LanguageContext";

function Hero() {
  const { lang } = useLanguage();
  const es = lang === "es";
  return (
    <section className="mga-section mga-founder-hero mga-container" aria-labelledby="home-title">
      <div>
        <span className="mga-kicker">
          EducacionIT / {es ? "Clase de Automatización" : "Automation class"}
        </span>
        <h1 id="home-title">
          EducacionIT
          <br />
          <em>Claude Academy.</em>
        </h1>
        <p className="mga-founder-hero__role">
          {es
            ? "Repo vivo de la clase de Automatización con Claude y Claude Code"
            : "Living repo for the Automation with Claude and Claude Code class"}
        </p>
        <p className="mga-founder-hero__lead">
          {es
            ? "Cada clase suma algo nuevo: ejemplos, features hechas por alumnos y herramientas construidas con Claude. Hacé un fork, abrí un PR, dejá tu huella."
            : "Every class adds something new: examples, student-built features and tools made with Claude. Fork it, open a PR, leave your mark."}
        </p>
        <div className="mga-founder-hero__actions">
          <a
            href="https://www.educacionit.com/curso-de-claude-ai-y-claude-code"
            target="_blank"
            rel="noopener noreferrer"
            className="mga-button mga-button--lime"
          >
            {es ? "Conocé el curso" : "See the course"}
            <ArrowUpRight size={18} />
          </a>
          <a
            href="https://github.com/BraianTroncoso/curso-claude-code-educacionit"
            target="_blank"
            rel="noopener noreferrer"
            className="mga-text-link"
          >
            <Github size={16} />
            {es ? "Ver en GitHub" : "View on GitHub"}
          </a>
        </div>
      </div>
    </section>
  );
}

export default function HomePageClient() {
  return (
    <main id="main-content" className="min-h-screen signal-editorial-page">
      <ScrollTracker site_section="home" />
      <Navbar />
      <Hero />
      <ClientPortfolio />
      {/* TODO: teaser /comunidad y /experto-ia — ver otro fork */}
      <Footer />
    </main>
  );
}
