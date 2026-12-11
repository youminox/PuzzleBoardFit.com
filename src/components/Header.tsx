"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#dfd9cc]/90 bg-[#f8f7f3]/92 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-[#0f1b24] no-underline">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#0c1821] to-[#1e3342] text-lg shadow-sm ring-1 ring-[#d97706]/40">
            🧩
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            PuzzleBoard<span className="text-[#d97706]">Fit</span>
            <span className="text-xs font-semibold text-[#4b5c6b]">.com</span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-sm font-semibold text-[#233443] lg:flex">
          <Link href="/#finder" className="hover:text-[#d97706]">
            Board Fit Finder
          </Link>
          <Link href="/#featured-comparisons" className="hover:text-[#d97706]">
            Top Comparisons
          </Link>
          <Link href="/category/board-size-by-puzzle-dimensions/" className="hover:text-[#d97706]">
            1,500-Piece Fit
          </Link>
          <Link href="/category/under-couch-and-tight-storage/" className="hover:text-[#d97706]">
            Under-Couch Storage
          </Link>
          <Link href="/guides/" className="hover:text-[#d97706]">
            All 2,500 Guides
          </Link>
          <Link href="/about/" className="hover:text-[#d97706]">
            Methodology
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openChat()}
            className="hidden rounded-full bg-[#0f1b24] px-4 py-2 font-display text-xs font-bold text-white transition hover:bg-[#d97706] sm:inline-flex"
          >
            Ask Fit Advisor
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#dfd9cc] bg-white text-[#0f1b24] lg:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#dfd9cc] bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-3 text-sm font-semibold text-[#0f1b24]">
            <Link href="/#finder" onClick={() => setMenuOpen(false)}>
              Interactive Board Fit Finder
            </Link>
            <Link href="/#featured-comparisons" onClick={() => setMenuOpen(false)}>
              Featured Photo Comparisons
            </Link>
            <Link href="/guides/" onClick={() => setMenuOpen(false)}>
              All 2,500 Guides Directory
            </Link>
            <Link href="/about/" onClick={() => setMenuOpen(false)}>
              Measurement Methodology
            </Link>
            <div className="mt-2 border-t border-[#ece7dc] pt-3">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#4b5c6b]">
                {SITE_DOMAIN} Topic Hubs
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {CLUSTERS.map((c) => (
                  <Link
                    key={c.id}
                    href={`/category/${c.id}/`}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-lg bg-[#f8f7f3] px-2.5 py-2 text-[#1f303d] hover:text-[#d97706]"
                  >
                    {c.shortName}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
