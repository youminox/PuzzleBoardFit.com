import type { Metadata } from "next";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER} in ${LEGAL_LOCATION}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap max-w-4xl py-12">
      <span className="eyebrow">Legal Documentation</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0f1b24] sm:text-4xl">
        Privacy Policy — {SITE_DOMAIN}
      </h1>
      <div className="prose-pbf mt-6 space-y-4 rounded-3xl border border-[#dfd9cc] bg-white p-7 sm:p-9">
        <p>
          <strong>Effective Date:</strong> December 10, 2026
        </p>
        <p>
          This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER}</strong>, domiciled in <strong>{LEGAL_LOCATION}</strong> (contact:{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), collects, uses, and protects
          information when you visit our website.
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          We do not require user accounts to browse guides or use the Puzzle Board Fit Finder. When
          you interact with our optional AI Board Fit Advisor chat widget, we store anonymous
          session identifiers, page URLs, and chat messages to deliver accurate dimension
          recommendations and monitor service quality.
        </p>
        <h2>2. Cookies, Analytics &amp; Advertising (Google AdSense)</h2>
        <p>
          {SITE_DOMAIN} uses Google AdSense to serve advertisements. Third-party vendors, including
          Google, use cookies to serve ads based on your prior visits to this website or other
          websites. You may opt out of personalized advertising by visiting Google Ads Settings.
        </p>
        <h2>3. Amazon Associates Regional Routing</h2>
        <p>
          To direct visitors to the most relevant Amazon storefront (Amazon.com for the United States
          and Americas, or Amazon.es for Spain and Europe), our client-side script checks standard
          browser timezone and locale settings locally in your browser without storing precise
          geolocation coordinates on our servers.
        </p>
        <h2>4. Data Retention &amp; Your Rights</h2>
        <p>
          You may request access to, correction of, or deletion of any inquiry or chat record
          associated with your email or session by writing to{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
        </p>
      </div>
      <AmazonProductCard product={getClusterAmazonProduct("under-couch-and-tight-storage")} compact />
    </div>
  );
}
