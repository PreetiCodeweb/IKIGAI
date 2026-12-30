import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { writingCategories } from "@/lib/constants/site";

export type WritingMeta = {
  slug: string;
  title: string;
  date: string;
  category: (typeof writingCategories)[number] | string;
  summary: string;
  readingTime: string;
};

export type WritingPost = WritingMeta & {
  content: string;
};

const writingDir = path.join(process.cwd(), "content/writing");

function readingTimeFrom(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}

export function listWriting(): WritingMeta[] {
  if (!fs.existsSync(writingDir)) return [];
  return fs
    .readdirSync(writingDir)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const raw = fs.readFileSync(path.join(writingDir, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug,
        title: String(data.title ?? slug),
        date: String(data.date ?? ""),
        category: String(data.category ?? "Research Notes"),
        summary: String(data.summary ?? ""),
        readingTime: String(data.readingTime ?? readingTimeFrom(content)),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getWriting(slug: string): WritingPost | null {
  const candidates = [`${slug}.mdx`, `${slug}.md`];
  for (const file of candidates) {
    const full = path.join(writingDir, file);
    if (!fs.existsSync(full)) continue;
    const raw = fs.readFileSync(full, "utf8");
    const { data, content } = matter(raw);
    return {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? ""),
      category: String(data.category ?? "Research Notes"),
      summary: String(data.summary ?? ""),
      readingTime: String(data.readingTime ?? readingTimeFrom(content)),
      content,
    };
  }
  return null;
}
