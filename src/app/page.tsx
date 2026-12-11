import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import SplitHeading from "@/components/SplitHeading";
import PuzzleBoardFitFinder from "@/components/PuzzleBoardFitFinder";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import {
  getAllArticleIndex,
  getArticlesByCluster,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const MARQUEE_1 = [
  "Ravensburger 1,500 pc: 31.5\" × 23.5\"",
  "Buffalo Games 1,500 pc: 38.5\" × 26.5\"",
  "White Mountain 1,000 pc: 30\" × 24\"",
  "Educa 1,500 pc: 33.5\" × 23.6\"",
  "Ravensburger 2,000 pc: 38.5\" × 29.5\"",
  "1,000 pc Panoramic: 38.5\" × 13\"",
  "Cobble Hill 1,000 pc: 26.6\" × 19.25\"",
  "Springbok 1,000 pc: 30\" × 24\"",
];

const MARQUEE_2 = [
  "360° Lazy Susan Turntable Boards",
  "15°–35° Anti-Slip Tilting Tables",
  "1.65\" Slim Under-Couch Storage",
  "6-Drawer Magnetic Sorting Trays",
  "Neoprene 3.5\" Foam-Core Roll Mats",
  "Cat-Proof Rigid Translucent Covers",
  "Smooth Bamboo vs Flocked Suede",
  "Under-8-lb Senior Ergonomic Boards",
];

const HOME_FAQS = [
  {
    q: "Why do two 1,500-piece jigsaw puzzles need completely different board sizes?",
    a: "Piece size and die-cut aspect ratio vary dramatically between European and American publishers. A 1,500-piece Ravensburger finishes at 31.5\" × 23.5\" (80 × 60 cm) and fits standard 35\" × 26\" boards with room to spare, whereas a 1,500-piece Buffalo Games puzzle finishes at 38.5\" × 26.5\"—requiring a 2,000-piece board (minimum 40\" × 28\" inner workspace).",
  },
  {
    q: "How much extra surface space should I reserve for sorting pieces?",
    a: "If you sort into 4–6 slide-out drawers or stackable trays, adding just 1.5\" around the finished puzzle footprint is enough for easy lip clearance. If you prefer open-border flat sorting directly on the board, reserve +4.5\" width and +3\" height (or +8.5\" × +5.5\" for full perimeter sorting).",
  },
  {
    q: "What thickness fits underneath a living room couch?",
    a: "Most low-profile modern sofas have 2.0\" to 2.5\" of floor-to-skirt clearance, while standard couches allow 3.0\" to 4.0\". Always measure total height with the protective lid installed and check for recessed center support legs that can block a 35\"-wide board.",
  },
  {
    q: "Are rotating Lazy Susan puzzle boards better than tilting puzzle tables?",
    a: "Rotating boards shine on dining or kitchen tables when you want 360-degree access to top corners without standing up, and most store flat under a couch. Tilting tables excel for neck and upper-back relief over long sessions, provided the surface uses high-friction suede or felt to stop pieces sliding above 20°.",
  },
  {
    q: "Do roll-up neoprene mats damage assembled puzzle sections?",
    a: "Thin felt mats paired with skinny < 2\" inflatable tubes often curl cardboard tabs and cause loose sections to separate. A jersey-faced neoprene mat rolled around a rigid 3.5\"+ foam core keeps interlocking tabs flat and wrinkle-free.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  const featuredPhotoArticles = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfoGuides = getFeaturedInformationalArticles(6);
  const heroRecommendedProduct = getClusterAmazonProduct("board-size-by-puzzle-dimensions");

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_DOMAIN,
        inLanguage: "en-US",
        description:
          "Interactive puzzle board dimension calculator, sorting space math, under-couch clearance guides, and hands-on puzzle board comparisons.",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
        founder: { "@type": "Person", name: LEGAL_OWNER },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: HOME_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* 1. 60fps Dark Aurora Hero (prunex1.com DNA adapted for PuzzleBoardFit.com) */}
      <section className="hero py-16 sm:py-22">
        <div className="hero-aurora" />
        <div className="hero-grid" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="chip text-[#fde68a]">📐 Inner Usable Surface Math</span>
              <span className="chip text-[#6ee7b7]">🛋️ Under-Couch Storage Verified</span>
            </div>
            <h1 className="hero-title mt-5">
              Match Your Puzzle to the{" "}
              <span className="hw">Exact Board, Sorting Space &amp; Storage Spot</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Two 1,500-piece jigsaw puzzles can differ by over <strong className="text-white">7 inches in width</strong>.
              Stop guessing by box piece count—calculate your true usable board footprint, reserve
              room for sorting pieces, and compare rotating boards, tilting tables, roll-up mats,
              and drawer trays that actually slide under your sofa.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#finder" data-magnetic className="btn btn-primary shine text-sm sm:text-base">
                Launch Board Fit Finder
              </a>
              <a href="#featured-comparisons" data-magnetic className="btn btn-glass text-sm sm:text-base">
                See Tested Board Comparisons
              </a>
            </div>
          </div>

          {/* Floating Glass Spec Card */}
          <div className="glass p-6 sm:p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#6ee7b7]">
              Why Box Piece Counts Mislead Buyers
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-2xl bg-white/8 p-4">
                <div className="flex items-center justify-between font-display font-bold">
                  <span>Ravensburger 1,500 pc</span>
                  <span className="font-mono text-[#6ee7b7]">31.5&quot; × 23.5&quot;</span>
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  Fits standard 35&quot; × 26&quot; boards with generous sorting perimeter.
                </p>
              </div>
              <div className="rounded-2xl border border-[#fbbf24]/40 bg-[#d97706]/15 p-4">
                <div className="flex items-center justify-between font-display font-bold">
                  <span>Buffalo Games 1,500 pc</span>
                  <span className="font-mono text-[#fde68a]">38.5&quot; × 26.5&quot;</span>
                </div>
                <p className="mt-1 text-xs text-amber-100">
                  Overflows 1,500-piece boards by 3.5&quot;—requires a 40&quot;+ 2,000-piece surface.
                </p>
              </div>
              <div className="rounded-2xl bg-white/8 p-4">
                <div className="flex items-center justify-between font-display font-bold">
                  <span>White Mountain 1,000 pc</span>
                  <span className="font-mono text-[#fbbf24]">30.0&quot; × 24.0&quot;</span>
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  2&quot; too tall for 30&quot; × 22&quot; boards—step up to a 1,500-piece tray.
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">
              <span>Live Editorial Library</span>
              <span className="font-mono font-bold text-white">
                {allArticles.length.toLocaleString()} Guides Published
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dual Marquee Spec Ribbon */}
      <div className="border-b border-[#dfd9cc] bg-white py-4">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-sm font-bold text-[#0f1b24]/85 sm:text-base"
              aria-hidden={k === 1}
            >
              {MARQUEE_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[2px] bg-gradient-to-br from-[#34d399] to-[#d97706]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2.5" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track text-xs font-bold uppercase tracking-[0.14em] text-[#b45309]/80"
            >
              {MARQUEE_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#15803d]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Interactive Puzzle Board Fit Finder + SVG Clearance Blueprint */}
      <PuzzleBoardFitFinder />

      {/* 4. MANDATORY HOME GALLERY: Featured Transactional Articles With Real WebP Photos (<100 KB) ONLY */}
      {featuredPhotoArticles.length > 0 && (
        <section
          id="featured-comparisons"
          className="border-y border-[#dfd9cc] bg-gradient-to-b from-white to-[#f1efe8] py-18"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="eyebrow" data-reveal>
                  Photographed Buying Comparisons
                </span>
                <SplitHeading
                  text="Top Tested Puzzle Boards,"
                  accent={{ text: "Tables & Storage Systems", className: "text-[#b45309]" }}
                  className="section-title mt-2 text-[#0f1b24]"
                />
                <p className="mt-3 text-sm text-[#4b5c6b]" data-reveal>
                  Our flagship hands-on commercial comparisons across rotating Lazy Susans, tilting
                  easels, slim under-couch boards, magnetic drawer stations, and neoprene roll-up
                  mats—evaluated by true inner workspace and storage profile.
                </p>
              </div>
              <Link href="/guides/" className="btn btn-ghost text-xs">
                Browse All {allArticles.length.toLocaleString()} Guides →
              </Link>
            </div>

            <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredPhotoArticles.map((art, i) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="card spot group flex flex-col overflow-hidden"
                  data-reveal
                  data-reveal-delay={String(i % 4)}
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#0c1821]">
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading={i < 4 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#0c1821]/85 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#fbbf24]">
                      Tested Comparison
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="font-display text-base font-extrabold leading-snug text-[#0f1b24] group-hover:text-[#d97706]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4b5c6b]">
                      {art.metaDescription}
                    </p>
                    <span className="mt-auto pt-3 font-display text-xs font-bold text-[#15803d]">
                      Compare Workspace &amp; Storage →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Four Core Mechanisms Compared (Rotating vs Tilting vs Roll-Up Mat vs Drawer Tray) */}
      <section className="wrap py-18">
        <div className="max-w-2xl">
          <span className="eyebrow" data-reveal>
            Format Architecture Showdown
          </span>
          <SplitHeading
            text="Rotating, Tilting, Roll-Up or Drawers:"
            accent={{ text: "Pick by Storage & Reach", className: "text-[#15803d]" }}
            className="section-title mt-2 text-[#0f1b24]"
          />
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: "🔄",
              title: "Rotating Lazy Susan",
              surface: "30\"×22\" to 35\"×26\" smooth wood/ABS",
              storage: "2.3\"–3.1\" height · Standard couch",
              best: "Spins far corners directly to you without stretching across dining tables.",
              href: "/category/rotating-lazy-susan-boards/",
            },
            {
              icon: "📐",
              title: "Tilting Puzzle Table",
              surface: "35\"×26\" anti-slip micro-suede felt",
              storage: "3.8\"–5\" folded · Under-bed or corner",
              best: "Relieves neck and upper-back flexion across multi-hour 1,500-piece sessions.",
              href: "/category/tilting-tables-and-easels/",
            },
            {
              icon: "🗂️",
              title: "6-Drawer Tray Board",
              surface: "35.4\"×26.8\" + 6 magnetic drawers",
              storage: "1.65\"–2.1\" slim · Low-couch ready",
              best: "Hides 1,000+ unsorted pieces inside flush drawers so the board stays slim.",
              href: "/category/drawer-boards-and-sorting-space/",
            },
            {
              icon: "🎒",
              title: "Neoprene Roll-Up Mat",
              surface: "46\"×26\" to 52\"×34\" (up to 3,000 pc)",
              storage: "4.5\" cylinder · Closet, RV & travel",
              best: "Only zero-footprint option for tiny apartments or giant 2,000–3,000 pc cuts.",
              href: "/category/roll-up-mats-and-portapuzzles/",
            },
          ].map((item, idx) => (
            <Link
              key={item.title}
              href={item.href}
              className="card spot group flex flex-col p-6"
              data-reveal
              data-reveal-delay={String(idx)}
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#f1efe8] text-2xl">
                {item.icon}
              </span>
              <h3 className="mt-4 font-display text-xl font-extrabold text-[#0f1b24] group-hover:text-[#d97706]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4b5c6b]">{item.best}</p>
              <div className="mt-4 space-y-1.5 border-t border-[#ece7dc] pt-3 text-[11px]">
                <p>
                  <strong className="text-[#0f1b24]">Surface:</strong> {item.surface}
                </p>
                <p>
                  <strong className="text-[#15803d]">Storage:</strong> {item.storage}
                </p>
              </div>
              <span className="mt-auto pt-4 font-display text-xs font-bold text-[#b45309]">
                Explore {item.title}s →
              </span>
            </Link>
          ))}
        </div>

        <AmazonProductCard product={heroRecommendedProduct} />
      </section>

      {/* 6. Bento Grid of All 10 SEO Topic Silos (<= 2 clicks from Home) */}
      <section className="border-t border-[#dfd9cc] bg-[#0c1821] py-18 text-white">
        <div className="wrap">
          <div className="max-w-2xl">
            <span className="eyebrow !text-[#6ee7b7]" data-reveal>
              Complete 10-Silo Authority Library
            </span>
            <SplitHeading
              text="Explore Every Dimension,"
              accent={{ text: "Board Type & Storage Guide", className: "text-gradient" }}
              className="section-title mt-2"
            />
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {CLUSTERS.map((c, idx) => {
              const count = getArticlesByCluster(c.id).length;
              return (
                <Link
                  key={c.id}
                  href={`/category/${c.id}/`}
                  className="spot spot-dark group flex flex-col rounded-2xl border border-white/12 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-[#fbbf24]/60 hover:bg-white/10"
                  data-reveal
                  data-reveal-delay={String(idx % 4)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl" aria-hidden="true">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#6ee7b7]">
                      {count} guides
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-extrabold leading-snug text-white group-hover:text-[#fde68a]">
                    {c.shortName}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-300">
                    {c.description}
                  </p>
                  <span className="mt-auto pt-4 font-display text-xs font-bold text-[#fbbf24]">
                    Open Hub →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Essential Measurement & Storage Guides (Informational Highlights) */}
      {featuredInfoGuides.length > 0 && (
        <section className="wrap py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow" data-reveal>
                Dimension &amp; Fit Science
              </span>
              <h2 className="section-title mt-2 text-[#0f1b24]" data-reveal>
                Popular Measurement &amp; Clearance Guides
              </h2>
            </div>
            <Link href="/category/board-size-by-puzzle-dimensions/" className="btn btn-ghost text-xs">
              View Dimension Hub →
            </Link>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredInfoGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/${g.slug}/`}
                className="card spot group flex flex-col p-5"
                data-reveal
              >
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#15803d]">
                  Fit Guide · {g.readTime}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-[#0f1b24] group-hover:text-[#d97706]">
                  {g.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs text-[#4b5c6b]">{g.metaDescription}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 8. Home FAQs */}
      <section className="wrap pb-10 pt-6">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr]">
          <div>
            <span className="eyebrow" data-reveal>
              Quick Answers
            </span>
            <h2 className="section-title mt-2 text-[#0f1b24]" data-reveal>
              Puzzle Board Sizing &amp; Storage FAQ
            </h2>
            <p className="mt-3 text-sm text-[#4b5c6b]" data-reveal>
              Still deciding between a 35&quot; rotating board, a tilting easel, or a 1.65&quot;
              under-couch tray? Use the live Board Fit Advisor in the corner for a 1-on-1 clearance
              check.
            </p>
          </div>
          <div className="space-y-3">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="card card-static group rounded-2xl p-5 open:shadow-md"
                data-reveal
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0f1b24]">
                  {f.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f1efe8] text-sm font-bold text-[#b45309] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#4b5c6b]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
