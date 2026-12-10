import type { Metadata } from "next";
import HomePageClient from "@/components/home/HomePageClient";
import { buildLocalizedMetadata } from "@/lib/localizedMetadata";
import { LanguageProvider } from "@/contexts/LanguageContext";

export const metadata: Metadata = buildLocalizedMetadata({
  path: "/",
  locale: "es",
  title: "EducacionIT Claude Academy | Automatización con Claude y Claude Code",
  description:
    "Repo vivo de la clase de Automatización con Claude y Claude Code de EducacionIT. Ejemplos, agentes, skills y proyectos construidos en clase y por los alumnos.",
  openGraphTitle: "EducacionIT Claude Academy",
  openGraphDescription:
    "Cada clase suma algo nuevo: ejemplos, features hechas por alumnos y herramientas construidas con Claude.",
});

export default function HomePage() {
  return (
    <LanguageProvider initialLang="es" authoritative>
      <HomePageClient />
    </LanguageProvider>
  );
}
