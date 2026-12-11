import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing the use of ${SITE_DOMAIN}, owned by ${LEGAL_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="wrap max-w-4xl py-12">
      <span className="eyebrow">Legal Documentation</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b24] sm:text-4xl">
        Terms of Service — {SITE_DOMAIN}
      </h1>
      <div className="prose-pbf mt-6 space-y-4 rounded-3xl border border-[#dfd9cc] bg-white p-7 sm:p-9">
        <p>
          <strong>Last Updated:</strong> December 10, 2026
        </p>
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER}</strong>, domiciled in <strong>{LEGAL_LOCATION}</strong> (email:{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), you agree to be bound by these Terms
          of Service.
        </p>
        <h2>1. Informational &amp; Measurement Disclaimer</h2>
        <p>
          All puzzle dimensions, inner workspace figures, sorting margin calculations, and
          under-couch storage clearances published on {SITE_DOMAIN} are provided for informational
          and buyer-guidance purposes. Manufacturers occasionally revise product dimensions or box
          cuts without notice; always verify the retailer&apos;s current listing specifications and
          your own furniture clearance with a tape measure before purchasing.
        </p>
        <h2>2. Intellectual Property</h2>
        <p>
          All original editorial guides, interactive fit tools, tables, diagrams, and site code on{" "}
          {SITE_DOMAIN} are the property of {LEGAL_OWNER}. Brand names such as Ravensburger, White
          Mountain, Buffalo Games, Springbok, Cobble Hill, Educa, Lavievert, Becko, Jumbl, and
          Amazon belong to their respective trademark holders and are referenced strictly for
          factual compatibility analysis.
        </p>
        <h2>3. External Links &amp; Purchases</h2>
        <p>
          {SITE_DOMAIN} links to third-party merchants including Amazon.com and Amazon.es. All
          orders, pricing, shipping, warranties, and returns are governed solely by the merchant&apos;s
          terms at checkout.
        </p>
      </div>
      <AmazonProductCard product={getClusterAmazonProduct("rotating-lazy-susan-boards")} compact />
    </div>
  );
}
