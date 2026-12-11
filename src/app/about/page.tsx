import type { Metadata } from "next";
import Link from "next/link";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Board Measurement Methodology",
  description:
    "How PuzzleBoardFit.com measures inner usable workspaces, compares brand die-cut dimensions, and verifies under-couch storage clearances.",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="wrap max-w-4xl py-12">
      <span className="eyebrow">E-E-A-T &amp; Editorial Standards</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b24] sm:text-4xl">
        About {SITE_DOMAIN} &amp; How We Evaluate Puzzle Boards
      </h1>

      <div className="prose-pbf mt-6 space-y-5 rounded-3xl border border-[#dfd9cc] bg-white p-7 sm:p-9">
        <p>
          <strong>{SITE_DOMAIN}</strong> was created to solve one stubborn buying mistake that
          frustrates jigsaw puzzlers every week: buying a puzzle board labeled &ldquo;1,000-piece&rdquo;
          or &ldquo;1,500-piece&rdquo; only to discover on assembly night that the finished puzzle
          hangs over the wooden lip—or that the board is half an inch too tall to slide underneath
          the living room couch.
        </p>

        <h2>How We Research &amp; Measure Every Product</h2>
        <ul>
          <li>
            <strong>Inner Usable Surface vs. Outer Frame:</strong> Manufacturers routinely list
            exterior frame dimensions. We always separate the true lip-to-lip interior workspace
            (inches and centimeters) from the outer wood or ABS border.
          </li>
          <li>
            <strong>Real Brand Die-Cut Matrix:</strong> We benchmark boards against actual
            finished dimensions from Ravensburger, White Mountain, Buffalo Games, Springbok, Cobble
            Hill, Educa, Clementoni, Eurographics, Galison, and panoramic editions—showing clearly
            why two 1,500-piece puzzles can need different board tiers.
          </li>
          <li>
            <strong>Sorting Space Reserve Math:</strong> We calculate usable drawer surface area
            and open-border gutters so you know whether 4 drawers, 6 drawers, stackable trays, or a
            larger flat board best matches your sorting workflow.
          </li>
          <li>
            <strong>Storage Profile &amp; Clearance Testing:</strong> Every rotating Lazy Susan
            ring, tilting folding-leg hinge, hard cat-proof cover, and foam-core roll-up tube is
            evaluated by total stowed height, weight (lbs/kg), and piece retention under motion.
          </li>
        </ul>

        <h2>Editorial Independence &amp; Ownership</h2>
        <p>
          {SITE_DOMAIN} is owned and published by <strong>{LEGAL_OWNER}</strong>, domiciled in{" "}
          <strong>{LEGAL_LOCATION}</strong>. Our recommendations are never paid placements by board
          manufacturers; we fund our research through reader-supported Amazon Associates affiliate
          links (USA and Spain) and non-intrusive display ads. Questions, dimension corrections, or
          press inquiries can be sent directly to{" "}
          <a href={`mailto:${LEGAL_EMAIL}`} className="font-bold text-[#0284c7] underline">
            {LEGAL_EMAIL}
          </a>
          .
        </p>

        <div className="pt-2">
          <Link href="/#finder" className="btn btn-primary text-sm">
            Try the Interactive Board Fit Finder
          </Link>
        </div>
      </div>

      <AmazonProductCard product={getClusterAmazonProduct("board-size-by-puzzle-dimensions")} compact />
    </div>
  );
}
