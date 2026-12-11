import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates disclosure for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="wrap max-w-4xl py-12">
      <span className="eyebrow">FTC &amp; Amazon Associates Compliance</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b24] sm:text-4xl">
        Amazon Affiliate Disclosure — {SITE_DOMAIN}
      </h1>
      <div className="prose-pbf mt-6 space-y-4 rounded-3xl border border-[#dfd9cc] bg-white p-7 sm:p-9">
        <p className="rounded-2xl border-l-4 border-[#d97706] bg-[#fffbeb] p-4 font-semibold text-[#92400e]">
          As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
        </p>
        <p>
          <strong>{SITE_DOMAIN}</strong> is owned and operated by <strong>{LEGAL_OWNER}</strong>,
          domiciled in <strong>{LEGAL_LOCATION}</strong> (contact:{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>). In compliance with the Federal Trade
          Commission (FTC) Endorsement Guides and the Amazon Associates Operating Agreement, we
          disclose that outbound links to <strong>Amazon.com</strong> (tracking ID{" "}
          <code>charlielingan-20</code>) and <strong>Amazon.es</strong> (tracking ID{" "}
          <code>charlielingan-21</code>) are affiliate links marked with{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code>.
        </p>
        <h2>How Affiliate Commissions Affect Our Reviews</h2>
        <p>
          Clicking an Amazon link on {SITE_DOMAIN} never increases the price you pay. Commissions
          earned from qualifying purchases fund our dimension charts, calculator maintenance, and
          independent board-clearance research. Our fit verdicts are determined strictly by inner
          usable workspace, sorting capacity, surface friction, and real storage thickness—never by
          commission rates.
        </p>
        <h2>Pricing &amp; Availability Notice</h2>
        <p>
          Product prices, promotions, and stock levels displayed in our guides represent typical
          ranges observed during editorial review and are subject to change on Amazon at any time.
          The exact price shown on Amazon at the time of checkout governs your purchase.
        </p>
      </div>
      <AmazonProductCard product={getClusterAmazonProduct("drawer-boards-and-sorting-space")} compact />
    </div>
  );
}
