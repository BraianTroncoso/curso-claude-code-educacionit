'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function About() {
  const { lang } = useLanguage();
  const profileSummary = lang === 'es'
    ? 'Forward Deployed Engineer y Full Stack Developer con más de 5 años construyendo productos web end-to-end, hoy enfocado en sistemas de IA agéntica: orquestación multi-agente, servidores MCP propios, context engineering y evals. Construyó agentes con Claude en producción que redujeron el costo de generación de contenido un 70% ($10 → $2-3 por guía). Instructor de Automatización con Claude y Claude Code en EducacionIT.'
    : 'Forward Deployed Engineer & Full Stack Developer with 5+ years building web products end-to-end, now focused on agentic AI systems — multi-agent orchestration, custom MCP servers, context engineering and evals. Built AI agents with Claude in production that cut content-generation cost by 70% ($10 → $2–3 per guide). Claude & Claude Code Automation Instructor at EducacionIT.';
  const principles = lang === 'es'
    ? [
        ['01', 'Ingeniería agéntica', 'Orquestación multi-agente, servidores MCP, tool calling, RAG, evals y human-in-the-loop.'],
        ['02', 'Full-stack end-to-end', 'Desde el modelado de datos y la arquitectura de APIs hasta frontends en Vue/React y despliegues con Docker.'],
        ['03', 'Calidad como hábito', 'TDD, tests automatizados, code reviews y CI/CD en cada entrega.'],
      ]
    : [
        ['01', 'Agentic engineering', 'Multi-agent orchestration, MCP servers, tool calling, RAG, evals and human-in-the-loop.'],
        ['02', 'Full-stack ownership', 'From data modeling and API architecture to Vue/React frontends and Dockerized deployments.'],
        ['03', 'Quality as a habit', 'TDD, test automation, code reviews and CI/CD on every delivery.'],
      ];

  return (
    <section id="about" data-section="about" className="signal-portfolio-chapter signal-about-v2">
      <motion.div initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }}>
        <div className="signal-chapter-heading">
          <span className="signal-eyebrow">01 / {lang === 'es' ? 'Perfil' : 'Profile'}</span>
          <h2>{lang === 'es' ? 'Liderazgo técnico con mirada de producto.' : 'Technical leadership with a product mindset.'}</h2>
          <ArrowDownRight size={28} aria-hidden="true" />
        </div>

        <div className="signal-about-v2__grid">
          <div className="signal-about-v2__statement">
            <p>{profileSummary}</p>
          </div>
          <div className="signal-principles">
            {principles.map(([number, title, body]) => (
              <article key={number}>
                <span>{number}</span><div><h3>{title}</h3><p>{body}</p></div>
              </article>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
