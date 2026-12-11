import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return {};
  const canonical = `${SITE_URL}/category/${cluster.id}/`;
  return {
    title: `${cluster.name} — Fit Charts & Board Reviews`,
    description: cluster.description,
    alternates: { canonical },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) notFound();

  const items = getArticlesByCluster(cluster.id);
  const transactional = items.filter((i) => i.type === "transactional");
  const informational = items.filter((i) => i.type === "informational");

  const totalInfoPages = Math.max(1, Math.ceil(informational.length / INFO_PER_HUB_PAGE));
  const page1Info = informational.slice(0, INFO_PER_HUB_PAGE);
  const clusterProduct = getClusterAmazonProduct(cluster.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster.name,
        item: `${SITE_URL}/category/${cluster.id}/`,
      },
    ],
  };

  return (
    <div className="wrap py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#4b5c6b]">
        <Link href="/" className="hover:text-[#d97706]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#0f1b24]">{cluster.shortName}</span>
      </nav>

      <header className="rounded-3xl bg-gradient-to-br from-[#0c1821] via-[#132634] to-[#291a0d] p-7 text-white sm:p-10">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#fbbf24]">
          {cluster.eyebrow}
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{cluster.name}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
          {cluster.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-full bg-white/10 px-3 py-1 text-[#fde68a]">
            {transactional.length} Transactional Board Comparisons
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[#6ee7b7]">
            {informational.length} Dimension &amp; Storage Guides
          </span>
        </div>
      </header>

      <AmazonProductCard product={clusterProduct} />

      {/* ALL Transactional Articles linked directly here (2 clicks from Home) */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-extrabold text-[#0f1b24]">
          Puzzle Board &amp; Table Buying Comparisons ({transactional.length})
        </h2>
        <p className="mt-1 text-xs text-[#4b5c6b]">
          Every buyer comparison below evaluates inner usable work surface, piece sorting capacity,
          and real storage thickness.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {transactional.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="card spot group flex flex-col overflow-hidden"
            >
              {art.requiresImage && art.image && (
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#0c1821]">
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#b45309]">
                  {art.requiresImage ? "Featured Photo Comparison" : "Board Fit Comparison"}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[#0f1b24] group-hover:text-[#d97706]">
                  {art.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5c6b]">{art.metaDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Informational Guides Page 1 + Direct Static Pagination Links (<= 3 clicks from Home) */}
      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0f1b24]">
              Dimension, Sorting &amp; Clearance Guides ({informational.length})
            </h2>
            <p className="mt-1 text-xs text-[#4b5c6b]">
              Page 1 of {totalInfoPages} · Static crawlable HTML directory
            </p>
          </div>
          {totalInfoPages > 1 && (
            <nav aria-label="Informational guides pagination" className="flex flex-wrap gap-1.5">
              <span className="rounded-lg bg-[#0c1821] px-3 py-1.5 text-xs font-bold text-white">
                1
              </span>
              {Array.from({ length: totalInfoPages - 1 }, (_, i) => i + 2).map((p) => (
                <Link
                  key={p}
                  href={`/category/${cluster.id}/page/${p}/`}
                  className="rounded-lg border border-[#dfd9cc] bg-white px-3 py-1.5 text-xs font-bold text-[#0f1b24] hover:border-[#d97706] hover:text-[#d97706]"
                >
                  {p}
                </Link>
              ))}
            </nav>
          )}
        </div>

        <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {page1Info.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="card group flex flex-col p-4"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#15803d]">
                Fit Guide · {art.readTime}
              </span>
              <h3 className="mt-1 font-display text-sm font-bold text-[#0f1b24] group-hover:text-[#d97706]">
                {art.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5c6b]">{art.metaDescription}</p>
            </Link>
          ))}
        </div>

        {totalInfoPages > 1 && (
          <nav
            aria-label="Bottom pagination"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            <span className="rounded-lg bg-[#0c1821] px-3.5 py-2 text-xs font-bold text-white">
              Page 1
            </span>
            {Array.from({ length: totalInfoPages - 1 }, (_, i) => i + 2).map((p) => (
              <Link
                key={p}
                href={`/category/${cluster.id}/page/${p}/`}
                className="rounded-lg border border-[#dfd9cc] bg-white px-3.5 py-2 text-xs font-bold text-[#0f1b24] hover:border-[#d97706] hover:text-[#d97706]"
              >
                Page {p}
              </Link>
            ))}
          </nav>
        )}
      </section>
    </div>
  );
}
