import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/constants/site";
import { projects } from "@/lib/data/projects";
import { listWriting } from "@/lib/utils/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/projects",
    "/research",
    "/journey",
    "/writing",
    "/contact",
    ...projects.map((project) => `/projects/${project.slug}`),
    ...listWriting().map((post) => `/writing/${post.slug}`),
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route || "/"}`,
    lastModified: new Date(),
  }));
}
