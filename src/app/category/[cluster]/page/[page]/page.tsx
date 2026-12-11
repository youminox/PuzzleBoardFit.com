import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { cluster: string; page: string }[] = [];
  for (const c of CLUSTERS) {
    const infoCount = getArticlesByCluster(c.id).filter((i) => i.type === "informational").length;
    const totalPages = Math.max(1, Math.ceil(infoCount / INFO_PER_HUB_PAGE));
    for (let p = 2; p <= totalPages; p++) {
      params.push({ cluster: c.id, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return {};
  const canonical = `${SITE_URL}/category/${cluster.id}/page/${page}/`;
  return {
    title: `${cluster.name} — Guides Page ${page}`,
    description: `${cluster.description} (Informational fit & clearance guides — page ${page}).`,
    alternates: { canonical },
  };
}

export default async function CategoryHubPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const informational = getArticlesByCluster(cluster.id).filter((i) => i.type === "informational");
  const totalPages = Math.max(1, Math.ceil(informational.length / INFO_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * INFO_PER_HUB_PAGE;
  const slice = informational.slice(start, start + INFO_PER_HUB_PAGE);
  const clusterProduct = getClusterAmazonProduct(cluster.id);

  return (
    <div className="wrap py-10">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#4b5c6b]">
        <Link href="/" className="hover:text-[#d97706]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/category/${cluster.id}/`} className="hover:text-[#d97706]">
          {cluster.shortName}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#0f1b24]">Page {pageNum}</span>
      </nav>

      <header className="rounded-3xl bg-[#0c1821] p-7 text-white">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#6ee7b7]">
          {cluster.eyebrow} · Page {pageNum} of {totalPages}
        </span>
        <h1 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
          {cluster.name} — Fit &amp; Storage Guides (Page {pageNum})
        </h1>
      </header>

      <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card group flex flex-col p-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#15803d]">
              Fit Guide · {art.readTime}
            </span>
            <h2 className="mt-1 font-display text-sm font-bold text-[#0f1b24] group-hover:text-[#d97706]">
              {art.title}
            </h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5c6b]">{art.metaDescription}</p>
          </Link>
        ))}
      </div>

      <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-center gap-2">
        <Link
          href={`/category/${cluster.id}/`}
          className="rounded-lg border border-[#dfd9cc] bg-white px-3.5 py-2 text-xs font-bold text-[#0f1b24] hover:border-[#d97706]"
        >
          Page 1
        </Link>
        {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) =>
          p === pageNum ? (
            <span key={p} className="rounded-lg bg-[#0c1821] px-3.5 py-2 text-xs font-bold text-white">
              Page {p}
            </span>
          ) : (
            <Link
              key={p}
              href={`/category/${cluster.id}/page/${p}/`}
              className="rounded-lg border border-[#dfd9cc] bg-white px-3.5 py-2 text-xs font-bold text-[#0f1b24] hover:border-[#d97706]"
            >
              Page {p}
            </Link>
          )
        )}
      </nav>

      <AmazonProductCard product={clusterProduct} compact />
    </div>
  );
}
