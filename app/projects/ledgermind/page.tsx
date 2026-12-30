import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { getProject } from "@/lib/data/projects";

const project = getProject("ledgermind");

export const metadata: Metadata = {
  title: "LedgerMind",
  description: project?.summary,
  alternates: { canonical: "/projects/ledgermind" },
};

export default function LedgerMindPage() {
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
