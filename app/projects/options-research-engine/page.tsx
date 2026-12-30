import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { getProject } from "@/lib/data/projects";

const project = getProject("options-research-engine");

export const metadata: Metadata = {
  title: "Options Research Engine",
  description: project?.summary,
  alternates: { canonical: "/projects/options-research-engine" },
};

export default function OptionsPage() {
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
