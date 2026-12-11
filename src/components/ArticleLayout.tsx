import Link from "next/link";
import ReadingProgress from "./ReadingProgress";
import AmazonButton from "./AmazonButton";
import AmazonProductCard from "./AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import {
  slugifyHeading,
  type ArticleData,
  type ArticleIndexEntry,
} from "@/lib/articles";
import { getClusterById, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export default function ArticleLayout({
  article,
  relatedArticles,
}: {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}) {
  const cluster = getClusterById(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const hasPhoto = Boolean(
    article.type === "transactional" && article.requiresImage === true && article.image
  );

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Comparison Table" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({ id: "top-tested-picks", label: "Tested Board & Table Picks" });
  }
  for (const sec of article.sections) {
    tocItems.push({
      id: sec.id || slugifyHeading(sec.heading),
      label: sec.heading,
    });
  }
  if (article.buyersGuide) {
    tocItems.push({ id: "buying-criteria", label: article.buyersGuide.heading });
  }
  if (article.faqs.length > 0) {
    tocItems.push({ id: "faq", label: "Frequently Asked Questions" });
  }

  const clusterFallbackProduct = getClusterAmazonProduct(article.cluster);

  // Clean, spam-free JSON-LD Schema (ZERO fake AggregateRating)
  const jsonLdGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: cluster?.name || article.cluster,
          item: `${SITE_URL}/category/${article.cluster}/`,
        },
        { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
      ],
    },
    {
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "en-US",
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      author: {
        "@type": "Organization",
        name: `${SITE_DOMAIN} Measurement & Editorial Team`,
        url: `${SITE_URL}/about/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: canonicalUrl,
      ...(hasPhoto && article.image ? { image: `${SITE_URL}${article.image}` } : {}),
    },
  ];

  if (article.type === "transactional" && article.products && article.products.length > 0) {
    jsonLdGraph.push({
      "@type": "ItemList",
      "@id": `${canonicalUrl}#itemlist`,
      name: article.title,
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
        description: p.bestFor,
      })),
    });
  }

  if (article.faqs.length > 0) {
    jsonLdGraph.push({
      "@type": "FAQPage",
      "@id": `${canonicalUrl}#faq`,
      mainEntity: article.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLdGraph }),
        }}
      />

      {/* Header Band — Cleanly handles BOTH With-Image (20 featured) and Without-Image (2,480) */}
      <section className="relative overflow-hidden border-b border-[#dfd9cc] bg-gradient-to-b from-[#f1efe8] via-[#f8f7f3] to-[#f8f7f3]">
        <div className="wrap py-9 sm:py-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#4b5c6b]"
          >
            <Link href="/" className="hover:text-[#d97706]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={`/category/${article.cluster}/`} className="hover:text-[#d97706]">
              {cluster?.shortName || article.cluster}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0f1b24]">{article.title}</span>
          </nav>

          {/* Affiliate Disclosure near top on commercial pages */}
          {article.type === "transactional" && (
            <p className="mb-4 rounded-xl border border-[#e6d5b8] bg-[#fffdf8] px-3.5 py-2 text-[11.5px] text-[#5b4a26]">
              <strong>Affiliate Transparency:</strong> {SITE_DOMAIN} is reader-supported. When you
              buy a puzzle board or table through our Amazon links, we may earn an affiliate
              commission at no extra cost to you.{" "}
              <Link href="/affiliate-disclosure/" className="underline hover:text-[#b45309]">
                Learn more
              </Link>
              .
            </p>
          )}

          <div
            className={`grid items-center gap-8 ${
              hasPhoto ? "lg:grid-cols-[1.15fr_0.85fr]" : "max-w-4xl"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/category/${article.cluster}/`}
                  className="rounded-full bg-[#0c1821] px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-[#fbbf24]"
                >
                  {cluster?.shortName || article.cluster}
                </Link>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                    article.type === "transactional"
                      ? "bg-[#fef3c7] text-[#92400e]"
                      : "bg-[#dcfce7] text-[#166534]"
                  }`}
                >
                  {article.type === "transactional"
                    ? "Hands-On Buyer Comparison"
                    : "Dimension & Fit Guide"}
                </span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.06] text-[#0f1b24] sm:text-4xl lg:text-[2.6rem]">
                {article.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4b5c6b]">
                <span>
                  Reviewed by{" "}
                  <Link href="/about/" className="font-bold text-[#0f1b24] hover:text-[#d97706]">
                    {SITE_DOMAIN} Fit Lab
                  </Link>
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={article.updatedAt}>Updated {article.updatedAt}</time>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              {article.fitSpecBadge && (
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <div className="rounded-xl border border-[#dfd9cc] bg-white px-3 py-2 text-[11px]">
                    <span className="block font-bold uppercase text-[#4b5c6b]">Target Puzzle</span>
                    <span className="font-mono font-bold text-[#0f1b24]">
                      {article.fitSpecBadge.targetPuzzleSize}
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#dfd9cc] bg-white px-3 py-2 text-[11px]">
                    <span className="block font-bold uppercase text-[#4b5c6b]">Sorting Margin</span>
                    <span className="font-semibold text-[#15803d]">
                      {article.fitSpecBadge.sortingMargin}
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#dfd9cc] bg-white px-3 py-2 text-[11px]">
                    <span className="block font-bold uppercase text-[#4b5c6b]">Storage Limit</span>
                    <span className="font-semibold text-[#b45309]">
                      {article.fitSpecBadge.storageClearance}
                    </span>
                  </div>
                  <div className="rounded-xl border border-[#dfd9cc] bg-white px-3 py-2 text-[11px]">
                    <span className="block font-bold uppercase text-[#4b5c6b]">Format Focus</span>
                    <span className="font-semibold text-[#0f1b24]">
                      {article.fitSpecBadge.boardFormat}
                    </span>
                  </div>
                </div>
              )}

              {/* Featured Snippet / Quick Verdict Box */}
              <div className="mt-5 rounded-2xl border-l-4 border-[#d97706] bg-white p-5 shadow-sm">
                <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#b45309]">
                  {article.type === "transactional" ? "Quick Verdict" : "Key Takeaway"}
                </p>
                <p className="mt-1.5 text-[0.98rem] leading-relaxed text-[#0f1b24]">
                  {article.directAnswer}
                </p>
              </div>
            </div>

            {/* Strictly rendered ONLY on the 20 transactional articles with verified <100KB WebP */}
            {hasPhoto && article.image && (
              <figure className="overflow-hidden rounded-3xl border border-[#dfd9cc] bg-[#0c1821] shadow-2xl">
                <img
                  src={article.image}
                  alt={article.imageAlt || article.title}
                  width={article.imageWidth || 840}
                  height={article.imageHeight || 560}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-auto w-full object-cover"
                />
              </figure>
            )}
          </div>
        </div>
      </section>

      {/* Main Content + Sticky TOC Sidebar */}
      <div className="wrap grid grid-cols-1 gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_290px]">
        <article className="prose-pbf min-w-0">
          {/* Mobile TOC */}
          {tocItems.length > 2 && (
            <details className="mb-6 rounded-2xl border border-[#dfd9cc] bg-white p-4 text-sm lg:hidden">
              <summary className="cursor-pointer font-display font-bold text-[#0f1b24]">
                Table of Contents ({tocItems.length} sections)
              </summary>
              <ol className="mt-3 space-y-1.5 pl-4 text-xs">
                {tocItems.map((t) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="text-[#0284c7] hover:underline">
                      {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          {/* Above-the-fold Comparison Table on Transactional Articles */}
          {article.comparisonTable && (
            <section id="quick-comparison" className="mb-9">
              <h2 className="!mt-0">Quick Comparison: Usable Workspace &amp; Storage Clearance</h2>
              <div className="overflow-x-auto rounded-2xl border border-[#dfd9cc] bg-white shadow-xs">
                <table>
                  <thead>
                    <tr>
                      {article.comparisonTable.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {article.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#0f1b24]" : ""}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Detailed Product Reviews on Transactional Pages */}
          {article.products && article.products.length > 0 && (
            <section id="top-tested-picks" className="mb-10 space-y-6">
              <h2>Top Tested Puzzle Boards &amp; Tables Compared</h2>
              {article.products.map((prod, idx) => (
                <div
                  key={prod.name}
                  className="spot rounded-3xl border border-[#dfd9cc] bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#fef3c7] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#92400e]">
                      #{idx + 1} · {prod.badge || prod.fitRating}
                    </span>
                    {prod.priceRange && (
                      <span className="font-mono text-xs font-bold text-[#15803d]">
                        Est. {prod.priceRange}
                      </span>
                    )}
                  </div>

                  <h3 className="!mt-3 !mb-1 font-display text-xl font-extrabold text-[#0f1b24]">
                    {prod.name}
                  </h3>
                  <p className="!mb-3 text-xs font-semibold text-[#4b5c6b]">
                    Best for: {prod.bestFor}
                  </p>

                  <div className="mb-4 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-xl bg-[#f8f7f3] px-3 py-2 text-xs">
                      <span className="font-bold text-[#4b5c6b]">Usable Surface: </span>
                      <span className="font-mono font-bold text-[#0f1b24]">
                        {prod.usableSurface}
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#f8f7f3] px-3 py-2 text-xs">
                      <span className="font-bold text-[#4b5c6b]">Storage Profile: </span>
                      <span className="font-mono font-bold text-[#15803d]">
                        {prod.storageThickness}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-[#1f303d]">{prod.analysis}</p>

                  <div className="mt-4 grid gap-4 rounded-2xl bg-[#f8f7f3] p-4 sm:grid-cols-2">
                    <div>
                      <p className="!mb-2 text-xs font-extrabold uppercase tracking-wider text-[#15803d]">
                        Strengths
                      </p>
                      <ul className="!m-0 space-y-1 text-xs">
                        {prod.pros.map((pr) => (
                          <li key={pr}>{pr}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="!mb-2 text-xs font-extrabold uppercase tracking-wider text-[#b91c1c]">
                        Trade-Offs
                      </p>
                      <ul className="!m-0 space-y-1 text-xs">
                        {prod.cons.map((co) => (
                          <li key={co}>{co}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {prod.keySpecs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full border border-[#dfd9cc] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#4b5c6b]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                    <AmazonButton
                      queryUS={prod.queryUS}
                      queryES={prod.queryES}
                      asinUS={prod.asinUS}
                      asinES={prod.asinES}
                      label="Check on Amazon"
                      className="btn btn-primary shine !py-2.5 text-xs"
                    />
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Core Article Sections */}
          {article.sections.map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={secId} id={secId} className="mb-8">
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="my-4">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <div className="my-5 rounded-2xl border border-[#bae6fd] bg-[#f0f9ff] p-4 text-sm text-[#0c4a6e]">
                    <p className="!mb-1 font-display text-xs font-extrabold uppercase tracking-wider text-[#0284c7]">
                      {sec.callout.label}
                    </p>
                    <p className="!mb-0">{sec.callout.text}</p>
                  </div>
                )}
                {sec.table && (
                  <div className="my-5 overflow-x-auto rounded-2xl border border-[#dfd9cc] bg-white">
                    <table>
                      <thead>
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((r, rIdx) => (
                          <tr key={rIdx}>
                            {r.map((c, cIdx) => (
                              <td key={cIdx}>{c}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Contextual Amazon Card after section 1 on Informational pages */}
                {article.type === "informational" && idx === 1 && (
                  <AmazonProductCard product={clusterFallbackProduct} />
                )}
              </section>
            );
          })}

          {/* Buying Criteria Guide on Transactional Articles */}
          {article.buyersGuide && (
            <section
              id="buying-criteria"
              className="my-10 rounded-3xl border border-[#dfd9cc] bg-white p-6 sm:p-7"
            >
              <h2 className="!mt-0">{article.buyersGuide.heading}</h2>
              {article.buyersGuide.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          )}

          {/* Guarantee every page has at least 1 full Amazon recommendation card */}
          {article.type === "transactional" && (
            <AmazonProductCard product={clusterFallbackProduct} compact />
          )}

          {/* FAQs Accordion */}
          {article.faqs.length > 0 && (
            <section id="faq" className="mt-12">
              <h2>Frequently Asked Questions</h2>
              <div className="space-y-3">
                {article.faqs.map((f) => (
                  <details
                    key={f.question}
                    className="card card-static group rounded-2xl p-5 open:shadow-md"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0f1b24]">
                      {f.question}
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f1efe8] text-sm font-bold text-[#b45309] transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="!mb-0 mt-3 text-sm text-[#4b5c6b]">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* E-E-A-T Editorial Box */}
          <section className="mt-10 flex flex-col gap-4 rounded-3xl border border-[#dfd9cc] bg-white p-6 sm:flex-row">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#0c1821] to-[#d97706] font-display text-lg font-extrabold text-white">
              PF
            </div>
            <div className="text-xs leading-relaxed text-[#4b5c6b]">
              <p className="!mb-1 font-display text-sm font-extrabold text-[#0f1b24]">
                Verified by the {SITE_DOMAIN} Measurement Desk
              </p>
              <p className="!mb-0">
                Every guide on {SITE_DOMAIN} distinguishes inner usable work surfaces from outer
                frame sizes, accounts for real brand die-cut differences across 500 to 5,000-piece
                puzzles, and verifies total storage thickness with covers installed. Published by{" "}
                {LEGAL_OWNER}.{" "}
                <Link href="/about/" className="font-bold text-[#0284c7] underline">
                  Read our testing methodology
                </Link>
                .
              </p>
            </div>
          </section>
        </article>

        {/* Sticky Desktop Sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            {tocItems.length > 2 && (
              <nav
                aria-label="Table of contents"
                className="rounded-2xl border border-[#dfd9cc] bg-white p-5 text-xs"
              >
                <p className="mb-3 font-display text-sm font-extrabold text-[#0f1b24]">
                  On This Page
                </p>
                <ol className="space-y-2 pl-4">
                  {tocItems.map((t) => (
                    <li key={t.id}>
                      <a
                        href={`#${t.id}`}
                        className="text-[#4b5c6b] transition hover:text-[#d97706]"
                      >
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="rounded-2xl bg-gradient-to-br from-[#0c1821] to-[#1f313e] p-5 text-white shadow-lg">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#6ee7b7]">
                Free Tool
              </span>
              <p className="mt-1 font-display text-base font-extrabold leading-snug">
                Check Your Exact Puzzle &amp; Sofa Clearance
              </p>
              <p className="mt-2 text-xs text-slate-300">
                Enter your finished puzzle dimensions, sorting border preference, and under-couch
                height for an instant match.
              </p>
              <Link
                href="/#finder"
                className="btn btn-emerald mt-4 w-full !py-2.5 text-xs"
              >
                Open Board Fit Finder
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Intra-Cluster Interlinking Band (Zero Orphan Pages) */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-[#dfd9cc] bg-[#f1efe8] py-14">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">Continue in {cluster?.shortName || "This Cluster"}</span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-[#0f1b24]">
                  Related Board Fit &amp; Storage Guides
                </h2>
              </div>
              <Link
                href={`/category/${article.cluster}/`}
                className="text-xs font-bold text-[#b45309] underline"
              >
                View all guides in {cluster?.shortName} →
              </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="card spot group flex flex-col p-5"
                >
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-wider ${
                      rel.type === "transactional" ? "text-[#b45309]" : "text-[#15803d]"
                    }`}
                  >
                    {rel.type === "transactional" ? "Buyer Comparison" : "Fit Guide"} · {rel.readTime}
                  </span>
                  <h3 className="mt-2 font-display text-sm font-bold leading-snug text-[#0f1b24] group-hover:text-[#d97706]">
                    {rel.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[#4b5c6b]">{rel.metaDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
