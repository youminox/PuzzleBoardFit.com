import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_LOCATION, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of PuzzleBoardFit.com",
  description:
    "Official ownership and editorial accountability profile for PuzzleBoardFit.com, owned by CARLOS EDEN LINGAN BORJA (Charlie Lingan). Transparent E-E-A-T standards for jigsaw puzzle board dimension guides.",
  alternates: {
    canonical: CANONICAL,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: CANONICAL,
    siteName: SITE_DOMAIN,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of PuzzleBoardFit.com",
    description:
      "Meet the founder and legal owner of PuzzleBoardFit.com, independent sizing charts for rotating puzzle boards, tilting tables, and roll-up mats.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${CANONICAL}#profilepage`,
  url: CANONICAL,
  name: "Ownership & Editorial Profile of PuzzleBoardFit.com — Carlos Eden Lingan Borja",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Legal Owner & Editorial Director of PuzzleBoardFit.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
    knowsAbout: [
      "Jigsaw puzzle finished dimensions and inner usable board sizing",
      "Rotating Lazy Susan puzzle boards and tilting ergonomic tables",
      "Piece sorting drawer reserve calculations",
      "Under-couch and low-clearance puzzle storage solutions",
    ],
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <div className="pb-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileSchema),
        }}
      />

      {/* Compact Editorial Header Band — Layout Variant 3 */}
      <section className="border-b border-[#dfd9cc] bg-[#f1efe8] py-12 sm:py-16">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4b5c6b]">
            <Link href="/" className="hover:text-[#b45309]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-[#0f1b24]">Carlos Eden Lingan Borja</span>
          </nav>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="eyebrow">Official Site Owner &amp; Publisher</span>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0f1b24] sm:text-5xl">
                CARLOS EDEN LINGAN BORJA
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#1f303d] sm:text-lg">
                <strong>puzzleboardfit.com</strong> is owned and published by{" "}
                <strong>CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan</strong>, who
                serves as founder, legal owner, and editorial director responsible for every puzzle
                board dimension chart, clearance comparison, and storage review on this domain.
              </p>
            </div>

            <div className="shrink-0 rounded-2xl border border-[#dfd9cc] bg-white px-5 py-4 text-xs shadow-xs">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#b45309]">
                Publisher Record
              </p>
              <p className="mt-1.5 font-display text-sm font-extrabold text-[#0f1b24]">
                CARLOS EDEN LINGAN BORJA
              </p>
              <p className="mt-0.5 text-[#4b5c6b]">
                Charlie Lingan · {LEGAL_LOCATION}
              </p>
              <p className="mt-1 font-mono text-[#0284c7]">
                <a href="mailto:info@charlielingan.com" className="hover:underline">
                  info@charlielingan.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bento 3-Band Structured Layout — Layout Variant 3 */}
      <div className="wrap mt-10 space-y-8">
        {/* Band 1: Two Balanced Editorial Cards */}
        <div className="grid gap-7 md:grid-cols-2">
          <section className="card card-static p-7 sm:p-8">
            <span className="eyebrow">Accountability &amp; Standards</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0f1b24]">
              Ownership and Editorial Governance Behind PuzzleBoardFit.com
            </h2>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-[#1f303d]">
              Every sizing table, turntable comparison, and board tolerance specification across{" "}
              {SITE_DOMAIN} is published under the direct responsibility of{" "}
              <strong>CARLOS EDEN LINGAN BORJA (Charlie Lingan)</strong>. Naming the individual
              founder and editorial director publicly guarantees clear legal accountability and
              independent review criteria free from hidden brand sponsorships.
            </p>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-[#1f303d]">
              This ownership statement fulfills our transparency commitments under{" "}
              <strong>Google AdSense</strong> publisher standards, the{" "}
              <strong>Amazon Associates Operating Agreement</strong>, and Google&apos;s{" "}
              <strong>E-E-A-T</strong> (Experience, Expertise, Authoritativeness, and
              Trustworthiness) guidelines for consumer hardware reference sites.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#dfd9cc] bg-[#f8f7f3] px-3 py-1 font-mono text-[11px] font-semibold text-[#0f1b24]">
                Google E-E-A-T
              </span>
              <span className="rounded-full border border-[#dfd9cc] bg-[#f8f7f3] px-3 py-1 font-mono text-[11px] font-semibold text-[#0f1b24]">
                Amazon Associates Compliant
              </span>
              <span className="rounded-full border border-[#dfd9cc] bg-[#f8f7f3] px-3 py-1 font-mono text-[11px] font-semibold text-[#0f1b24]">
                Google AdSense Standards
              </span>
            </div>
          </section>

          <section className="card card-static p-7 sm:p-8">
            <span className="eyebrow">Real-World Sizing Purpose</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0f1b24]">
              Why PuzzleBoardFit.com Measures Inner Usable Workspace, Sorting Reserve, and
              Under-Couch Clearance
            </h2>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-[#1f303d]">
              Puzzlers repeatedly buy a board marketed for &ldquo;1,000 pieces&rdquo; or
              &ldquo;1,500 pieces&rdquo; only to find that a White Mountain, Ravensburger, or
              panoramic die-cut spills past the raised wooden rim, or that the board&apos;s stacked
              height with its cover catches on a low sofa frame.
            </p>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-[#1f303d]">
              PuzzleBoardFit.com exists to eliminate guesswork before checkout. We compare true
              lip-to-lip interior dimensions, 360-degree Lazy Susan stability, angled tilting easel
              grip, drawer sorting capacity, and stowed roll-up mat diameters so shoppers pick the
              exact board or table that fits their puzzles and living space on the first order.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/#finder" className="btn btn-primary text-xs">
                Open Board Fit Finder
              </Link>
              <Link href="/guides/" className="btn btn-ghost text-xs">
                Browse 2,500 Sizing Guides
              </Link>
            </div>
          </section>
        </div>

        {/* Band 2: Full-Width Dark Credential Spotlight — ZERO external links */}
        <section className="rounded-[24px] border border-[#0f1b24] bg-[#0c1821] p-7 text-white shadow-xl sm:p-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-[#fbbf24]/30 bg-[#fbbf24]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#fbbf24]">
              Entrepreneurial Trajectory
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Ventures Built by Charlie Lingan Backing PuzzleBoardFit.com Measurement Guides
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              As a digital entrepreneur and builder of established commercial brands, Charlie
              Lingan brings practical product rigor and operational reliability to
              PuzzleBoardFit.com—shaped through real-world business initiatives including:
            </p>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6ee7b7]">
                Digital Systems &amp; Media
              </p>
              <h3 className="mt-2 font-display text-xl font-extrabold text-white">You Minox</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Technology and digital venture platform focused on structured online publications,
                data-driven product guides, and scalable web architecture.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#fbbf24]">
                Consumer Brand Building
              </p>
              <h3 className="mt-2 font-display text-xl font-extrabold text-white">Venzzio</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Commercial brand built around tangible product standards, clear buyer value, and
                disciplined quality positioning in competitive retail categories.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
                Operational Supply &amp; Service
              </p>
              <h3 className="mt-2 font-display text-xl font-extrabold text-white">Proflimsa</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Established operational enterprise grounded in dependable fulfillment, verifiable
                specifications, and long-term customer accountability.
              </p>
            </div>
          </div>
        </section>

        {/* Band 3: Direct Contact & Single External Founder Link */}
        <div className="grid gap-7 md:grid-cols-[1.15fr_1fr]">
          <section className="card card-static p-7 sm:p-8">
            <span className="eyebrow">Direct Publisher Desk</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0f1b24]">
              Reach the PuzzleBoardFit.com Publisher for Dimension Corrections or Board Inquiries
            </h2>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-[#1f303d]">
              Have a rare puzzle cut you want added to our inner-workspace charts, spotted a board
              dimension update from a manufacturer, or want to discuss editorial and commercial
              inquiries? Send an email directly to the site owner:
            </p>
            <div className="mt-5 rounded-2xl border border-[#dfd9cc] bg-[#f8f7f3] p-5">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4b5c6b]">
                Official Contact Email
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block font-display text-xl font-extrabold text-[#b45309] hover:underline"
              >
                info@charlielingan.com
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#dfd9cc] pt-4 text-xs font-semibold text-[#0284c7]">
              <Link href="/about/" className="hover:underline">
                Measurement Methodology
              </Link>
              <Link href="/affiliate-disclosure/" className="hover:underline">
                Affiliate Disclosure
              </Link>
              <Link href="/privacy-policy/" className="hover:underline">
                Privacy Policy
              </Link>
              <Link href="/contact/" className="hover:underline">
                Legal Notice
              </Link>
            </div>
          </section>

          <section className="card card-static flex flex-col justify-between border-[#d97706]/35 bg-gradient-to-br from-white to-[#fffbeb] p-7 sm:p-8">
            <div>
              <span className="eyebrow">Founder Hub</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0f1b24]">
                Explore More Projects from the Founder of PuzzleBoardFit.com
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-[#1f303d]">
                Readers, retail partners, and publishers looking for background on the broader
                portfolio of specialized buyer guides and digital brands led by the creator of
                PuzzleBoardFit.com can visit the official website of{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#b45309] underline decoration-[#d97706]/60 underline-offset-4 hover:text-[#0f1b24]"
                >
                  Charlie Lingan
                </a>{" "}
                for full biographical context and active business updates.
              </p>
            </div>
            <p className="mt-6 rounded-xl border border-[#dfd9cc] bg-white/80 px-4 py-3 text-xs text-[#4b5c6b]">
              Verified legal ownership: <strong>CARLOS EDEN LINGAN BORJA</strong> ·{" "}
              {SITE_DOMAIN}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
