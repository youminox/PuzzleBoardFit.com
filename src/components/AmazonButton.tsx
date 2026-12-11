"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  className = "btn btn-primary shine text-sm",
  forceRegion,
}: {
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  className?: string;
  forceRegion?: AmazonStoreRegion;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>(forceRegion || "US");

  useEffect(() => {
    if (forceRegion) {
      setRegion(forceRegion);
    } else {
      setRegion(detectUserAmazonRegion());
    }
  }, [forceRegion]);

  const href = buildAmazonUrl(queryUS, queryES, region, asinUS, asinES);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      data-magnetic
      className={className}
    >
      <span>{label}</span>
      <span className="text-xs opacity-85" aria-hidden="true">
        ({region === "ES" ? "Amazon.es" : "Amazon.com"} ↗)
      </span>
    </a>
  );
}
