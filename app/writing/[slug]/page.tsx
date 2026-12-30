import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getWriting, listWriting } from "@/lib/utils/writing";
import { mdxComponents } from "@/mdx-components";

export function generateStaticParams() {
  const posts = listWriting();
  if (posts.length === 0) return [{ slug: "__placeholder__" }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getWriting(slug);
  if (!post) return { title: "Note" };
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/writing/${slug}` },
  };
}

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "__placeholder__") notFound();
  const post = getWriting(slug);
  if (!post) notFound();

  return (
    <article className="px-5 pb-24 pt-32 md:px-10">
      <div className="measure mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-plum">
          {post.category} · {post.readingTime}
        </p>
        <h1 className="mt-4 font-serif text-5xl text-deep">{post.title}</h1>
        <div className="mt-8">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>
      </div>
    </article>
  );
}
