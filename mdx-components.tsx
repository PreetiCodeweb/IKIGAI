import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="font-serif text-4xl text-deep md:text-5xl">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-10 font-serif text-3xl text-deep">{children}</h2>
  ),
  p: ({ children }) => <p className="mt-4 text-charcoal">{children}</p>,
  a: ({ href, children }) => (
    <a href={href} className="text-plum underline decoration-lavender underline-offset-4">
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="rounded bg-lilac px-1.5 py-0.5 font-mono text-[0.9em]">{children}</code>
  ),
};

export function useMDXComponents(): MDXComponents {
  return mdxComponents;
}
