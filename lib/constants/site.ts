export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/journey", label: "Journey" },
  { href: "/contact", label: "Contact" },
] as const;

export const writingCategories = [
  "Machine Learning",
  "Deep Learning",
  "LLM Engineering",
  "Agentic AI",
  "Software Engineering",
  "Research Notes",
] as const;
