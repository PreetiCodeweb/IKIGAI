import type { Metadata } from "next";
import { AboutView } from "@/components/about/AboutView";
import { person, taglines } from "@/lib/data/person";
import "../about.css";

export const metadata: Metadata = {
  title: "About",
  description: `${person.name} — ${person.locationNote}. ${taglines.secondary}`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutView />;
}
