"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { writingCategories } from "@/lib/constants/site";
import type { WritingMeta } from "@/lib/utils/writing";

export function WritingIndex({ posts }: { posts: WritingMeta[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const haystack = `${post.title} ${post.summary} ${post.category}`.toLowerCase();
      return matchesCategory && haystack.includes(query.toLowerCase());
    });
  }, [posts, query, category]);

  return (
    <div className="px-5 pb-24 pt-32 md:px-10">
      <div className="mx-auto max-w-4xl">
        <SectionLabel>Writing</SectionLabel>
        <h1 className="mt-4 font-serif text-5xl text-deep">
          A quiet <em className="italic">notebook</em>.
        </h1>
        {posts.length === 0 ? (
          <p className="panel mt-10 rounded-[1.6rem] p-8 font-serif text-2xl text-deep">
            Notes will appear here as they are written.
          </p>
        ) : (
          <>
            <div className="mt-8 flex flex-col gap-3 md:flex-row">
              <label className="sr-only" htmlFor="writing-search">
                Search notes
              </label>
              <input
                id="writing-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search notes"
                className="min-h-11 flex-1 rounded-full border border-plum/20 bg-ivory/80 px-4"
              />
              <label className="sr-only" htmlFor="writing-category">
                Filter by category
              </label>
              <select
                id="writing-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="min-h-11 rounded-full border border-plum/20 bg-ivory/80 px-4"
              >
                <option>All</option>
                {writingCategories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>
            <ul className="mt-8 space-y-4">
              {filtered.map((post) => (
                <li key={post.slug} className="panel rounded-[1.4rem] p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-plum">
                    {post.category} · {post.readingTime}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-deep">
                    <Link href={`/writing/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-2">{post.summary}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
