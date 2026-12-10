import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import ScrollTracker from '@/components/shared/ScrollTracker';
import ComunidadClient from '@/components/comunidad/ComunidadClient';
import { buildLocalizedMetadata } from '@/lib/localizedMetadata';
import { getAllColaboradores } from '@/lib/colaboradores';
import { getAllProyectosAlumnos } from '@/lib/proyectosAlumnos';

export const metadata: Metadata = buildLocalizedMetadata({
  path: '/comunidad/',
  locale: 'es',
  title: 'Comunidad | EducacionIT Claude Academy',
  description:
    'Quiénes colaboran en este repo y qué construyeron con Claude y Claude Code: instructores, alumnos y sus features.',
});

export default async function ComunidadPage() {
  const [colaboradores, proyectos] = await Promise.all([
    getAllColaboradores(),
    getAllProyectosAlumnos(),
  ]);

  return (
    <main id="main-content" className="min-h-screen signal-editorial-page">
      <ScrollTracker site_section="comunidad" />
      <Navbar />
      <ComunidadClient colaboradores={colaboradores} proyectos={proyectos} />
      <Footer />
    </main>
  );
}
