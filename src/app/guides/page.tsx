import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getAllArticleIndex, getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Puzzle Board Fit Guides & Comparisons Directory",
  description:
    "Browse all 10 topic silos and 2,500 puzzle board sizing, sorting-space, and under-couch storage guides on PuzzleBoardFit.com.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesDirectoryPage() {
  const all = getAllArticleIndex();
  const transCount = all.filter((a) => a.type === "transactional").length;
  const infoCount = all.filter((a) => a.type === "informational").length;

  return (
    <div className="wrap py-12">
      <header className="rounded-3xl bg-gradient-to-br from-[#0c1821] to-[#1e313e] p-8 text-white sm:p-10">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#fbbf24]">
          {SITE_DOMAIN} Master Index
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
          Complete Directory of Puzzle Board Fit &amp; Storage Guides
        </h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-300">
          Every guide is organized into 10 non-overlapping topic hubs so both readers and search
          engines reach any dimension guide or product comparison within 2 to 3 clicks from the
          homepage.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-full bg-white/10 px-3 py-1 text-[#fde68a]">
            {transCount.toLocaleString()} Buyer Comparisons
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[#6ee7b7]">
            {infoCount.toLocaleString()} Dimension &amp; Storage Guides
          </span>
        </div>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {CLUSTERS.map((c) => {
          const items = getArticlesByCluster(c.id);
          const featuredTrans = items.filter((i) => i.type === "transactional").slice(0, 4);
          const featuredInfo = items.filter((i) => i.type === "informational").slice(0, 4);

          return (
            <section key={c.id} className="card card-static p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#b45309]">
                    {c.eyebrow}
                  </span>
                  <h2 className="mt-1 font-display text-xl font-extrabold text-[#0f1b24]">
                    <Link href={`/category/${c.id}/`} className="hover:text-[#d97706]">
                      {c.icon} {c.name}
                    </Link>
                  </h2>
                </div>
                <span className="shrink-0 rounded-full bg-[#f1efe8] px-3 py-1 font-mono text-xs font-bold text-[#0f1b24]">
                  {items.length}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4b5c6b]">{c.description}</p>

              <div className="mt-4 grid gap-4 border-t border-[#ece7dc] pt-4 text-xs sm:grid-cols-2">
                <div>
                  <p className="mb-2 font-display font-bold uppercase tracking-wider text-[#b45309]">
                    Top Comparisons
                  </p>
                  <ul className="space-y-1.5">
                    {featuredTrans.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/${a.slug}/`} className="text-[#1f303d] hover:text-[#d97706] hover:underline">
                          → {a.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 font-display font-bold uppercase tracking-wider text-[#15803d]">
                    Dimension Guides
                  </p>
                  <ul className="space-y-1.5">
                    {featuredInfo.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/${a.slug}/`} className="text-[#1f303d] hover:text-[#15803d] hover:underline">
                          → {a.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 pt-2">
                <Link
                  href={`/category/${c.id}/`}
                  className="font-display text-xs font-extrabold text-[#0284c7] underline hover:text-[#d97706]"
                >
                  Browse all {items.length} guides in {c.shortName} →
                </Link>
              </div>
            </section>
          );
        })}
      </div>

      <AmazonProductCard product={getClusterAmazonProduct("drawer-boards-and-sorting-space")} />
    </div>
  );
}
