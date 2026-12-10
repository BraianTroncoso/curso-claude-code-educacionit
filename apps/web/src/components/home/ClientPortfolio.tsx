"use client";

import { ArrowUpRight, Brain, Languages, Bot, Gamepad2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface FeaturedProject {
  slug: string;
  name: string;
  kicker: string;
  href: string;
  icon: typeof Brain;
  descriptionEs: string;
  descriptionEn: string;
}

const PROJECTS: FeaturedProject[] = [
  {
    slug: "myjarbis",
    name: "myjarbis",
    kicker: "MCP / CLAUDE CODE",
    href: "https://github.com/BraianTroncoso/myjarbis",
    icon: Brain,
    descriptionEs:
      "Memoria persistente y workflows para Claude Code vía MCP. Proyecto insignia.",
    descriptionEn:
      "Persistent memory and workflows for Claude Code via MCP. Flagship project.",
  },
  {
    slug: "takeclass",
    name: "takeclass",
    kicker: "CLAUDE CODE SKILL",
    href: "https://github.com/BraianTroncoso/takeclass",
    icon: Languages,
    descriptionEs:
      "Convierte tu git diff del día en práctica de inglés hablado. Skill de Claude Code, MIT.",
    descriptionEn:
      "Turns today's git diff into spoken-English practice. A Claude Code skill, MIT licensed.",
  },
  {
    slug: "aura-agent",
    name: "aura-agent",
    kicker: "AGENTE / TELEGRAM",
    href: "https://github.com/BraianTroncoso/aura-agent",
    icon: Bot,
    descriptionEs:
      "Agente personal open-source corriendo 24/7 en Telegram, 100% gratis en free tier.",
    descriptionEn:
      "Open-source personal agent running 24/7 on Telegram, 100% free tier.",
  },
  {
    slug: "fracarg",
    name: "fracarg",
    kicker: "PHASER 3 / TYPESCRIPT",
    href: "https://github.com/BraianTroncoso/fracarg",
    icon: Gamepad2,
    descriptionEs:
      "Remix argentino de un clásico de los 90, hecho con Phaser 3 y TypeScript.",
    descriptionEn:
      "An Argentine remix of a 90s classic, built with Phaser 3 and TypeScript.",
  },
];

export default function ClientPortfolio() {
  const { lang } = useLanguage();
  const es = lang === "es";
  return (
    <section
      id="proyectos"
      className="mga-section mga-work"
      aria-labelledby="work-title"
    >
      <span id="casos" className="mga-anchor" />
      <span id="proyectos-clientes" className="mga-anchor" />
      <div className="mga-section__heading">
        <div>
          <span className="signal-eyebrow">
            {es ? "Proyectos destacados" : "Featured projects"}
          </span>
          <h2 id="work-title">
            {es ? (
              <>
                Hecho con Claude,
                <br />
                abierto en GitHub.
              </>
            ) : (
              <>
                Built with Claude,
                <br />
                open on GitHub.
              </>
            )}
          </h2>
        </div>
        <p>
          {es
            ? "Algunos proyectos propios de Braian Troncoso (el instructor de esta clase). Más en "
            : "A few of Braian Troncoso's own projects (he's the instructor of this class). More at "}
          <a className="mga-dmeter-link" href="https://dmeter.com.ar/" target="_blank" rel="noopener noreferrer">
            dmeter.com.ar
          </a>
          .
        </p>
      </div>
      <div className="mga-work__grid">
        {PROJECTS.map((project) => {
          const Icon = project.icon;
          return (
            <a
              key={project.slug}
              className="mga-work-card"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                es
                  ? `Ver ${project.name} en GitHub (abre en otra pestaña)`
                  : `View ${project.name} on GitHub (opens a new tab)`
              }
            >
              <div className={`mga-work-card__visual mga-work-card__visual--${project.slug}`}>
                <Icon className="mga-work-card__watermark" aria-hidden="true" />
                <div className="mga-work-card__visual-top">
                  <span>{project.kicker}</span>
                </div>
                <span className="mga-work-card__name">{project.name}</span>
                <div className="mga-work-card__floating">
                  <span className="mga-work-card__floating-dot" aria-hidden="true" />
                  {es ? "Proyecto open source" : "Open source project"}
                </div>
              </div>
              <div className="mga-work-card__caption">
                <div>
                  <h3>{project.name}</h3>
                  <p>{es ? project.descriptionEs : project.descriptionEn}</p>
                </div>
                <ArrowUpRight size={25} />
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
