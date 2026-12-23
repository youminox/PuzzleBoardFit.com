import type { MetadataRoute } from "next";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const core: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, priority: 1.0 },
    { url: `${SITE_URL}/guides/`, lastModified: now, priority: 0.9 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: now, priority: 0.7 },
    { url: `${SITE_URL}/about/`, lastModified: now, priority: 0.7 },
    { url: `${SITE_URL}/affiliate-disclosure/`, lastModified: now, priority: 0.5 },
    { url: `${SITE_URL}/privacy-policy/`, lastModified: now, priority: 0.4 },
    { url: `${SITE_URL}/terms-of-service/`, lastModified: now, priority: 0.4 },
    { url: `${SITE_URL}/contact/`, lastModified: now, priority: 0.5 },
    ...CLUSTERS.map((c) => ({
      url: `${SITE_URL}/category/${c.id}/`,
      lastModified: now,
      priority: 0.85,
    })),
  ];

  const articles = getAllArticleIndex().map((a) => ({
    url: `${SITE_URL}/${a.slug}/`,
    lastModified: new Date(a.updatedAt || now),
    priority: a.type === "transactional" ? (a.requiresImage ? 0.95 : 0.85) : 0.75,
  }));

  return [...core, ...articles];
}
