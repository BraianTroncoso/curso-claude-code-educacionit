import type { Metadata } from "next";
import HomePageClient from "@/components/home/HomePageClient";
import { buildLocalizedMetadata } from "@/lib/localizedMetadata";

export const metadata: Metadata = buildLocalizedMetadata({
  path: "/",
  locale: "en",
  title: "EducacionIT Claude Academy | Automation with Claude and Claude Code",
  description:
    "Living repo for EducacionIT's Automation with Claude and Claude Code class. Examples, agents, skills and projects built in class and by students.",
  openGraphTitle: "EducacionIT Claude Academy",
  openGraphDescription:
    "Every class adds something new: examples, student-built features and tools made with Claude.",
});

export default function EnglishHomePage() {
  return <HomePageClient />;
}
