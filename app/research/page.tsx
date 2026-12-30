import type { Metadata } from "next";
import { ResearchView } from "@/components/research/ResearchView";

export const metadata: Metadata = {
  title: "Research",
  description: "Research explorations across machine learning, quantitative modelling, and physics-informed neural networks.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return <ResearchView />;
}
