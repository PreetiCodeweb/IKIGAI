import type { Metadata } from "next";
import { ProjectsView } from "@/components/projects/ProjectsView";
import "../projects-showcase.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "A glimpse into the projects I've built, explored and am currently working on.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsView />;
}
