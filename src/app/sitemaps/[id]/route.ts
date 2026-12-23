import { getAllArticleIndex, getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [
    { id: "core.xml" },
    { id: "transactional-1.xml" },
    { id: "transactional-2.xml" },
    { id: "informational-1.xml" },
    { id: "informational-2.xml" },
    { id: "informational-3.xml" },
  ];
}

function buildUrlSet(entries: { loc: string; lastmod: string; priority: string }[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const today = new Date().toISOString().slice(0, 10);
  const all = getAllArticleIndex();
  const trans = all.filter((a) => a.type === "transactional");
  const info = all.filter((a) => a.type === "informational");

  let entries: { loc: string; lastmod: string; priority: string }[] = [];

  if (id === "core.xml") {
    entries = [
      { loc: `${SITE_URL}/`, lastmod: today, priority: "1.0" },
      { loc: `${SITE_URL}/guides/`, lastmod: today, priority: "0.9" },
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: today, priority: "0.7" },
      { loc: `${SITE_URL}/about/`, lastmod: today, priority: "0.7" },
      { loc: `${SITE_URL}/privacy-policy/`, lastmod: today, priority: "0.4" },
      { loc: `${SITE_URL}/terms-of-service/`, lastmod: today, priority: "0.4" },
      { loc: `${SITE_URL}/affiliate-disclosure/`, lastmod: today, priority: "0.5" },
      { loc: `${SITE_URL}/contact/`, lastmod: today, priority: "0.5" },
    ];
    for (const c of CLUSTERS) {
      entries.push({ loc: `${SITE_URL}/category/${c.id}/`, lastmod: today, priority: "0.85" });
      const infoCount = getArticlesByCluster(c.id).filter((x) => x.type === "informational").length;
      const pages = Math.max(1, Math.ceil(infoCount / INFO_PER_HUB_PAGE));
      for (let p = 2; p <= pages; p++) {
        entries.push({
          loc: `${SITE_URL}/category/${c.id}/page/${p}/`,
          lastmod: today,
          priority: "0.65",
        });
      }
    }
  } else if (id === "transactional-1.xml") {
    entries = trans.slice(0, 500).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || today,
      priority: a.requiresImage ? "0.95" : "0.85",
    }));
  } else if (id === "transactional-2.xml") {
    entries = trans.slice(500).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || today,
      priority: "0.85",
    }));
  } else if (id === "informational-1.xml") {
    entries = info.slice(0, 500).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || today,
      priority: "0.75",
    }));
  } else if (id === "informational-2.xml") {
    entries = info.slice(500, 1000).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || today,
      priority: "0.75",
    }));
  } else if (id === "informational-3.xml") {
    entries = info.slice(1000).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || today,
      priority: "0.75",
    }));
  }

  return new Response(buildUrlSet(entries), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
