import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal notice, site ownership, and contact details for ${SITE_DOMAIN} (${LEGAL_OWNER}, ${LEGAL_LOCATION}).`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="wrap max-w-4xl py-12">
      <span className="eyebrow">Site Ownership &amp; Inquiries</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b24] sm:text-4xl">
        Legal Notice &amp; Contact — {SITE_DOMAIN}
      </h1>
      <div className="prose-pbf mt-6 space-y-5 rounded-3xl border border-[#dfd9cc] bg-white p-7 sm:p-9">
        <h2>Legal Ownership Information</h2>
        <ul>
          <li>
            <strong>Website Domain:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Owner &amp; Publisher:</strong> {LEGAL_OWNER}
          </li>
          <li>
            <strong>Domicile:</strong> {LEGAL_LOCATION}
          </li>
          <li>
            <strong>Official Contact Email:</strong>{" "}
            <a href={`mailto:${LEGAL_EMAIL}`} className="font-bold text-[#0284c7] underline">
              {LEGAL_EMAIL}
            </a>
          </li>
        </ul>

        <h2>Submit a Puzzle Dimension or Storage Question</h2>
        <p>
          Want us to verify a specific 1,500-piece or 2,000-piece puzzle brand cut, update an inner
          board measurement, or report a broken product link? Email{" "}
          <a href={`mailto:${LEGAL_EMAIL}`} className="font-bold text-[#0284c7] underline">
            {LEGAL_EMAIL}
          </a>{" "}
          with the puzzle brand, piece count, and finished box dimensions—or use the instant Board Fit
          Advisor chat widget in the bottom-right corner of any page.
        </p>
      </div>
      <AmazonProductCard product={getClusterAmazonProduct("tilting-tables-and-easels")} compact />
    </div>
  );
}
