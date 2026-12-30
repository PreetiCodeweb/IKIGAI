import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { getProject } from "@/lib/data/projects";

const project = getProject("polyglot-scholar");

export const metadata: Metadata = {
  title: "Polyglot Scholar",
  description: project?.summary,
  alternates: { canonical: "/projects/polyglot-scholar" },
};

export default function PolyglotPage() {
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
