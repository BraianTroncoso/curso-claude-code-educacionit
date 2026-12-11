'use client';

import { ArrowUpRight, Github, Linkedin, Globe } from 'lucide-react';
import StudioPageIntro from '@/components/shared/StudioPageIntro';
import MascotAvatar from '@/components/shared/MascotAvatar';
import type { Colaborador } from '@/lib/colaboradores';
import type { ProyectoAlumno } from '@/lib/proyectosAlumnos';

const formatDate = (value: string) =>
  new Date(`${value}T12:00:00`).toLocaleDateString('es-AR', { year: 'numeric', month: 'short', day: 'numeric' });

/**
 * `next/image` doesn't prefix a manual `/public`-rooted src with basePath
 * when `images.unoptimized` is set (required for static export) — see
 * apps/web/next.config.js. A plain <img> with this manual prefix is the
 * same thing next/image would render anyway in unoptimized mode.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
function assetPath(src: string): string {
  return `${BASE_PATH}${src}`;
}

/** GitHub auto-generates a social-preview image for every public repo — no asset to upload. */
function githubPreview(repoLink: string): string | null {
  const match = repoLink.match(/^https?:\/\/github\.com\/([^/]+)\/([^/#?]+)/);
  return match ? `https://opengraph.githubassets.com/1/${match[1]}/${match[2]}` : null;
}

export default function ComunidadClient({
  colaboradores,
  proyectos,
}: {
  colaboradores: Colaborador[];
  proyectos: ProyectoAlumno[];
}) {
  return (
    <>
      <StudioPageIntro
        eyebrow="EducacionIT / Comunidad"
        title={<>Este repo lo construimos<br /><em>entre todos.</em></>}
        description="Instructores, alumnos y colaboradores que fueron sumando a este repo, y las features que construyeron con Claude y Claude Code."
        aside={
          <div className="mga-page-count">
            <strong>{colaboradores.length}</strong>
            <span>colaboradores</span>
          </div>
        }
      />

      <section id="colaboradores" className="signal-editorial-index">
        <div className="signal-editorial-index__top">
          <div><span className="signal-eyebrow">Colaboradores</span><h2>Quién aportó.</h2></div>
        </div>

        <div className="signal-post-grid">
          {colaboradores.map((persona) => (
            <article key={persona.slug} className="signal-post-card">
              <div className="flex items-center gap-3 mb-3">
                {persona.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={assetPath(persona.photo)}
                    alt={persona.name}
                    width={56}
                    height={56}
                    className="rounded-full object-cover"
                    style={{ width: 56, height: 56 }}
                  />
                ) : (
                  <MascotAvatar seed={persona.slug} size={56} />
                )}
                <div>
                  <h3 className="!mb-0">{persona.name}</h3>
                  <p className="!mb-0 text-sm text-gray-400">{persona.role}</p>
                </div>
              </div>
              <div
                className="text-sm text-gray-400"
                dangerouslySetInnerHTML={{ __html: persona.bioHtml }}
              />
              <div className="signal-post-card__footer flex gap-3">
                {persona.github && (
                  <a href={persona.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github size={17} />
                  </a>
                )}
                {persona.linkedin && (
                  <a href={persona.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin size={17} />
                  </a>
                )}
                {persona.website && (
                  <a href={persona.website} target="_blank" rel="noopener noreferrer" aria-label="Sitio">
                    <Globe size={17} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {!colaboradores.length && <p className="signal-empty-state">Todavía no hay colaboradores cargados.</p>}
      </section>

      <section id="proyectos-alumnos" className="signal-editorial-index">
        <div className="signal-editorial-index__top">
          <div><span className="signal-eyebrow">Proyectos de alumnos</span><h2>Qué construyeron.</h2></div>
        </div>

        <div className="signal-post-grid">
          {proyectos.map((proyecto) => {
            const preview = githubPreview(proyecto.repoLink);
            return (
            <a
              key={proyecto.slug}
              href={proyecto.repoLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`signal-post-card${preview ? ' signal-post-card--preview' : ''}`}
            >
              {preview && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="signal-post-card__preview"
                  src={preview}
                  alt=""
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />
              )}
              <div className="signal-post-card__meta">
                <span>{proyecto.claudeFeature}</span>
                <span>{proyecto.author}</span>
              </div>
              <h3>{proyecto.title}</h3>
              <div
                className="text-sm text-gray-400"
                dangerouslySetInnerHTML={{ __html: proyecto.descriptionHtml }}
              />
              <div className="signal-post-card__footer">
                <span>{formatDate(proyecto.date)}</span>
                <span />
                <ArrowUpRight size={17} />
              </div>
            </a>
            );
          })}
        </div>

        {!proyectos.length && <p className="signal-empty-state">Todavía no hay proyectos de alumnos cargados.</p>}
      </section>
    </>
  );
}
