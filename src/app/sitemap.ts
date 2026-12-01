import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { procedimentosPublicados } from "@/data/procedimentos";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    // Paginas individuais de procedimento (src/data/procedimentos.ts)
    ...procedimentosPublicados.map((p) => ({
      url: `${siteConfig.url}/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: p.slug === "full-face" ? 0.9 : 0.8,
    })),
    {
      url: `${siteConfig.url}/curso-vip`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
