import Link from "next/link";
import { CLUSTERS, LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#dfd9cc] bg-[#0c1821] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1.6fr_0.9fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 text-white no-underline">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 text-lg">🧩</span>
              <span className="font-display text-lg font-extrabold">
                PuzzleBoard<span className="text-[#fbbf24]">Fit</span>.com
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              Independent dimension charts, sorting-space math, and storage clearance reviews for
              rotating puzzle boards, tilting tables, roll-up neoprene mats, and drawer boards.
            </p>
            <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-slate-400">
              <strong className="text-slate-200">Amazon Associates Disclosure:</strong> As an Amazon
              Associate, {SITE_DOMAIN} earns from qualifying purchases through geo-routed US and
              Spain affiliate links at zero extra cost to you.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#fbbf24]">
              10 Topic Silos (2,500 Guides)
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-[#6ee7b7]">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#fbbf24]">
              Trust &amp; Legal
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/guides/" className="hover:text-white">
                  Full Guides Directory
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-white">
                  About &amp; Measurement Methodology
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-[11px] text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} · This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-white underline decoration-[#fbbf24]/70 underline-offset-4 hover:text-[#fbbf24]"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p>
            Contact:{" "}
            <a href={`mailto:${LEGAL_EMAIL}`} className="text-slate-300 underline hover:text-white">
              {LEGAL_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
