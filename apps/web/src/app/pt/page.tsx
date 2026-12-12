import type { Metadata } from "next";
import HomePageClient from "@/components/home/HomePageClient";
import { buildLocalizedMetadata } from "@/lib/localizedMetadata";

export const metadata: Metadata = buildLocalizedMetadata({
  path: "/",
  locale: "pt",
  title: "EducacionIT Claude Academy | Automação com Claude e Claude Code",
  description:
    "Repo vivo da aula de Automação com Claude e Claude Code da EducacionIT. Exemplos, agentes, skills e projetos construídos em aula e por alunos.",
  openGraphTitle: "EducacionIT Claude Academy",
  openGraphDescription:
    "Cada aula soma algo novo: exemplos, features feitas por alunos e ferramentas construídas com Claude.",
});

export default function PortugueseHomePage() {
  return <HomePageClient />;
}
