import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { publishedTechnologies } from "@/content/technologies";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/technology", "/solutions", "/projects", "/about", "/contact", "/privacy"].map((p) => ({
    url: `${siteUrl}${p}`,
    changeFrequency: "monthly" as const,
    priority: p === "" ? 1 : 0.8,
  }));
  const tech = publishedTechnologies.map((t) => ({ url: `${siteUrl}/technology/${t.slug}`, changeFrequency: "monthly" as const, priority: 0.7 }));
  const proj = projects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: p.photoDate,
    changeFrequency: "yearly" as const,
    priority: 0.6,
    images: p.photos.map((ph) => `${siteUrl}/images/projects/${ph.dir}/${ph.fallback}.jpg`),
  }));
  return [...pages, ...tech, ...proj];
}
