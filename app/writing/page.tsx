import type { Metadata } from "next";
import { WritingIndex } from "@/components/writing/WritingIndex";
import { listWriting } from "@/lib/utils/writing";

export const metadata: Metadata = {
  title: "Writing",
  description: "A technical writing journal. Notes appear here as they are written.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  const posts = listWriting();
  return <WritingIndex posts={posts} />;
}
