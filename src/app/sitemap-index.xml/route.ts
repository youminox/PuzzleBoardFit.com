import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const SITEMAP_IDS = [
  "core.xml",
  "transactional-1.xml",
  "transactional-2.xml",
  "informational-1.xml",
  "informational-2.xml",
  "informational-3.xml",
];

export async function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP_IDS.map(
  (id) => `  <sitemap>
    <loc>${SITE_URL}/sitemaps/${id}</loc>
    <lastmod>${today}</lastmod>
  </sitemap>`
).join("\n")}
</sitemapindex>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
