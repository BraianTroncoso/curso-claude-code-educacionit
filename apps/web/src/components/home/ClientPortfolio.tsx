"use client";

import { ArrowUpRight, Brain, Languages, Bot, Gamepad2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface FeaturedProject {
  slug: string;
  name: string;
  kicker: string;
  repo: string;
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
    repo: "BraianTroncoso/myjarbis",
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
    repo: "BraianTroncoso/takeclass",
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
    repo: "BraianTroncoso/aura-agent",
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
    repo: "BraianTroncoso/fracarg",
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
          <span className="mga-kicker">
            02 / {es ? "Proyectos destacados" : "Featured projects"}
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
            ? "Algunos proyectos propios de Braian Troncoso, el instructor de esta clase. Más en "
            : "A few of Braian Troncoso's own projects — the instructor of this class. More at "}
          <a href="https://dmeter.com.ar/" target="_blank" rel="noopener noreferrer">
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
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="mga-work-card__preview"
                  src={`https://opengraph.githubassets.com/1/${project.repo}`}
                  alt=""
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="mga-work-card__visual-top">
                  <span>
                    <Icon size={18} aria-hidden="true" />
                    {project.name.toUpperCase()}
                  </span>
                  <span>{project.kicker}</span>
                </div>
                <div className="mga-work-card__floating">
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
