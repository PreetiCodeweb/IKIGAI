import type { Metadata } from "next";
import { JourneyView } from "@/components/journey/JourneyView";
import "../journey.css";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "A journey of dreams and discovery — from curiosity and academic foundations to building, research, and what lies beyond.",
  alternates: { canonical: "/journey" },
};

export default function JourneyPage() {
  return <JourneyView />;
}
