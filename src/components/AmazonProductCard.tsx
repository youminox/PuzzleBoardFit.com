"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(
    product.queryUS,
    product.queryES,
    region,
    product.asinUS,
    product.asinES
  );

  return (
    <aside
      aria-label="Recommended puzzle board on Amazon"
      className={`spot my-7 rounded-3xl border border-[#e6d5b8] bg-gradient-to-br from-[#fffdf8] via-white to-[#f4f9f5] ${
        compact ? "p-5" : "p-6 sm:p-7"
      } shadow-[0_18px_40px_-28px_rgba(15,27,36,0.35)]`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef3c7] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#92400e]">
          ★ {product.badge}
        </span>
        <div className="flex items-center gap-1 rounded-full border border-[#dfd9cc] bg-white p-0.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`rounded-full px-2.5 py-0.5 transition ${
              region === "US" ? "bg-[#0f1b24] text-white" : "text-[#4b5c6b] hover:text-[#0f1b24]"
            }`}
          >
            US (.com)
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`rounded-full px-2.5 py-0.5 transition ${
              region === "ES" ? "bg-[#0f1b24] text-white" : "text-[#4b5c6b] hover:text-[#0f1b24]"
            }`}
          >
            ES (.es)
          </button>
        </div>
      </div>

      <h3 className="mt-3 font-display text-xl font-extrabold text-[#0f1b24]">{product.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[#4b5c6b]">{product.subtitle}</p>

      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <div className="rounded-xl bg-[#f8f7f3] px-3 py-2 text-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4b5c6b]">
            Usable Surface
          </span>
          <span className="font-mono font-bold text-[#0f1b24]">{product.usableSurface}</span>
        </div>
        <div className="rounded-xl bg-[#f8f7f3] px-3 py-2 text-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4b5c6b]">
            Storage Profile
          </span>
          <span className="font-semibold text-[#15803d]">{product.storageProfile}</span>
        </div>
        <div className="rounded-xl bg-[#f8f7f3] px-3 py-2 text-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#4b5c6b]">
            Typical Price
          </span>
          <span className="font-mono font-bold text-[#b45309]">{product.priceRange}</span>
        </div>
      </div>

      <ul className="mt-4 space-y-1.5 text-xs text-[#233443]">
        {product.features.map((feat) => (
          <li key={feat} className="flex items-start gap-2">
            <span className="mt-0.5 text-[#15803d]" aria-hidden="true">
              ✓
            </span>
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ece7dc] pt-4">
        <a
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          data-magnetic
          className="btn btn-primary shine text-sm"
        >
          {product.ctaLabel} ({region === "ES" ? "Amazon.es" : "Amazon.com"} ↗)
        </a>
        <span className="text-[11px] text-[#5b6b78]">
          Affiliate link · Auto-routed to {region === "ES" ? "Amazon Spain" : "Amazon USA"}
        </span>
      </div>
    </aside>
  );
}
