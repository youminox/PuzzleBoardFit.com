"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PUZZLE_BRAND_PRESETS,
  SORTING_RESERVE_OPTIONS,
  STORAGE_LOCATION_OPTIONS,
  inToCm,
  type SortingReserveOption,
  type StorageLocationOption,
} from "@/lib/puzzle-dimensions";
import PuzzleClearanceDiagram from "./PuzzleClearanceDiagram";
import AmazonButton from "./AmazonButton";
import { openChat } from "@/lib/chat-constants";

export default function PuzzleBoardFitFinder() {
  const [presetId, setPresetId] = useState<string>("ravensburger-1500");
  const initialPreset =
    PUZZLE_BRAND_PRESETS.find((p) => p.id === "ravensburger-1500") || PUZZLE_BRAND_PRESETS[0];

  const [widthIn, setWidthIn] = useState<number>(initialPreset.widthIn);
  const [heightIn, setHeightIn] = useState<number>(initialPreset.heightIn);
  const [sortingId, setSortingId] = useState<SortingReserveOption["id"]>("drawers");
  const [storageId, setStorageId] = useState<StorageLocationOption["id"]>("standard-couch");

  const activePreset = PUZZLE_BRAND_PRESETS.find((p) => p.id === presetId);
  const sorting =
    SORTING_RESERVE_OPTIONS.find((s) => s.id === sortingId) || SORTING_RESERVE_OPTIONS[0];
  const storage =
    STORAGE_LOCATION_OPTIONS.find((s) => s.id === storageId) || STORAGE_LOCATION_OPTIONS[1];

  const handlePresetChange = (id: string) => {
    setPresetId(id);
    const p = PUZZLE_BRAND_PRESETS.find((x) => x.id === id);
    if (p) {
      setWidthIn(p.widthIn);
      setHeightIn(p.heightIn);
    }
  };

  const reqInnerW = Math.ceil((widthIn + sorting.extraWidthIn) * 2) / 2;
  const reqInnerH = Math.ceil((heightIn + sorting.extraHeightIn) * 2) / 2;
  const approxOuterW = +(reqInnerW + 1.4).toFixed(1);
  const approxOuterH = +(reqInnerH + 1.4).toFixed(1);

  let sizeTier = "1,000-Piece Standard Board (30\" × 22\" inner)";
  let amazonQueryUS = "1000 piece puzzle board with drawers and cover";
  let amazonQueryES = "tablero puzzle 1000 piezas con cajones y cubierta";
  let guideSlug = "/category/board-size-by-puzzle-dimensions/";

  if (reqInnerW > 41 || reqInnerH > 30) {
    sizeTier = "3,000-Piece Roll-Up Neoprene Mat or Folding Table (48\" × 32\"+)";
    amazonQueryUS = "3000 piece neoprene puzzle roll up mat foam tube";
    amazonQueryES = "tapete enrollable puzzle 3000 piezas neopreno";
    guideSlug = "/category/roll-up-mats-and-portapuzzles/";
  } else if (reqInnerW > 35.5 || reqInnerH > 26.8) {
    sizeTier = "2,000-Piece Oversized Board (40\"–42\" × 28\"–30\" inner)";
    amazonQueryUS = "2000 piece wooden puzzle board with drawers cover";
    amazonQueryES = "tablero puzzle 2000 piezas madera cajones cubierta";
    guideSlug = "/best-oversized-puzzle-boards-2000-piece-jigsaw-puzzles/";
  } else if (reqInnerW > 30.2 || reqInnerH > 22.4) {
    sizeTier = "1,500-Piece Board (35\" × 26\"–27\" inner)";
    amazonQueryUS = "1500 piece puzzle board with 6 drawers and cover";
    amazonQueryES = "tablero puzzle 1500 piezas 6 cajones cubierta";
    guideSlug = "/best-puzzle-boards-1500-piece-ravensburger-white-mountain/";
  }

  if (storageId === "low-couch") {
    amazonQueryUS = `slim under couch puzzle board with cover ${reqInnerW > 35.5 ? "2000" : "1500"} piece`;
    amazonQueryES = `tablero puzzle ultradelgado debajo sofa ${reqInnerW > 35.5 ? "2000" : "1500"} piezas`;
    guideSlug = "/best-slim-under-couch-storage-puzzle-boards-low-clearance/";
  } else if (storageId === "vertical-closet") {
    amazonQueryUS = "zippered portapuzzle jigsaw puzzle storage folder 1500 piece";
    amazonQueryES = "carpeta portapuzzle cremallera 1500 piezas";
    guideSlug = "/best-zippered-portapuzzle-cases-leatherette-travel-folders/";
  } else if (storageId === "roll-travel") {
    amazonQueryUS = "neoprene jigsaw puzzle roll up mat foam core tube 2000 piece";
    amazonQueryES = "tapete puzzle neopreno tubo espuma 2000 piezas";
    guideSlug = "/best-neoprene-roll-up-puzzle-mats-foam-core-tubes/";
  } else if (storageId === "dedicated-table") {
    amazonQueryUS = "tilting puzzle table folding legs 1500 piece";
    amazonQueryES = "mesa inclinable puzzle patas plegables 1500 piezas";
    guideSlug = "/best-tilting-puzzle-tables-folding-legs-back-pain/";
  }

  const exceedsStandard1000 = widthIn > 29.5 || heightIn > 21.8;
  const exceedsStandard1500 = widthIn > 34.5 || heightIn > 25.8;

  return (
    <section id="finder" className="wrap py-16">
      <div className="mb-8 max-w-3xl">
        <span className="eyebrow" data-reveal>
          Interactive Workspace &amp; Storage Calculator
        </span>
        <h2 className="section-title mt-2 text-[#0f1b24]" data-reveal>
          Puzzle Board Fit Finder: Match Finished Size, Sorting Space &amp; Storage
        </h2>
        <p className="mt-3 text-base text-[#4b5c6b]" data-reveal>
          Never buy by box piece count alone. Select a brand preset or dial in your exact finished
          puzzle dimensions, pick how much sorting perimeter you want, and tell us where you plan to
          stash the board between sessions.
        </p>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1.12fr_0.88fr]">
        {/* Controls Card */}
        <div className="card card-static p-6 sm:p-8" data-reveal>
          <div className="space-y-6">
            <div>
              <label
                htmlFor="pbf-preset"
                className="block font-display text-xs font-extrabold uppercase tracking-wider text-[#b45309]"
              >
                1. Choose a Real Brand &amp; Piece Count (or enter custom dimensions below)
              </label>
              <select
                id="pbf-preset"
                value={presetId}
                onChange={(e) => handlePresetChange(e.target.value)}
                className="mt-2 w-full rounded-xl border border-[#dfd9cc] bg-[#f8f7f3] px-4 py-3 text-sm font-semibold text-[#0f1b24] focus:border-[#d97706] focus:outline-none"
              >
                {PUZZLE_BRAND_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
              {activePreset && (
                <p className="mt-2 rounded-xl bg-[#fffbeb] px-3.5 py-2.5 text-xs text-[#92400e]">
                  <strong>Brand Fit Note:</strong> {activePreset.fitTrapNote}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="pbf-width"
                  className="block text-xs font-bold text-[#233443]"
                >
                  Finished Width (inches):{" "}
                  <span className="font-mono text-[#b45309]">
                    {widthIn.toFixed(1)}&quot; ({inToCm(widthIn)} cm)
                  </span>
                </label>
                <input
                  id="pbf-width"
                  type="range"
                  min={16}
                  max={50}
                  step={0.25}
                  value={widthIn}
                  onChange={(e) => setWidthIn(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-[#d97706]"
                />
              </div>
              <div>
                <label
                  htmlFor="pbf-height"
                  className="block text-xs font-bold text-[#233443]"
                >
                  Finished Height (inches):{" "}
                  <span className="font-mono text-[#b45309]">
                    {heightIn.toFixed(1)}&quot; ({inToCm(heightIn)} cm)
                  </span>
                </label>
                <input
                  id="pbf-height"
                  type="range"
                  min={12}
                  max={36}
                  step={0.25}
                  value={heightIn}
                  onChange={(e) => setHeightIn(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-[#d97706]"
                />
              </div>
            </div>

            <div>
              <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#b45309]">
                2. Extra Space Reserved for Piece Sorting
              </p>
              <div className="mt-2.5 grid gap-2.5">
                {SORTING_RESERVE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSortingId(opt.id)}
                    className={`rounded-2xl border p-3.5 text-left transition ${
                      sortingId === opt.id
                        ? "border-[#d97706] bg-[#fffbeb] shadow-sm"
                        : "border-[#dfd9cc] bg-white hover:border-[#cbd5e1]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#0f1b24]">
                        {opt.label}
                      </span>
                      <span
                        className={`h-4 w-4 rounded-full border-2 ${
                          sortingId === opt.id
                            ? "border-[#d97706] bg-[#d97706]"
                            : "border-[#cbd5e1]"
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-xs text-[#4b5c6b]">{opt.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="pbf-storage"
                className="block font-display text-xs font-extrabold uppercase tracking-wider text-[#b45309]"
              >
                3. Where Will You Store the Board Between Sessions?
              </label>
              <select
                id="pbf-storage"
                value={storageId}
                onChange={(e) => setStorageId(e.target.value as StorageLocationOption["id"])}
                className="mt-2 w-full rounded-xl border border-[#dfd9cc] bg-[#f8f7f3] px-4 py-3 text-sm font-semibold text-[#0f1b24] focus:border-[#d97706] focus:outline-none"
              >
                {STORAGE_LOCATION_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Live Output Verdict */}
        <div className="space-y-5" data-reveal data-reveal-delay="1">
          <div className="rounded-3xl border border-[#dfd9cc] bg-white p-6 shadow-lg">
            <span className="inline-flex rounded-full bg-[#dcfce7] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#166534]">
              Verified Fit Verdict
            </span>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#f8f7f3] p-4">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4b5c6b]">
                  Min Inner Usable Surface
                </span>
                <p className="mt-1 font-mono text-2xl font-extrabold text-[#0f1b24]">
                  {reqInnerW.toFixed(1)}&quot; × {reqInnerH.toFixed(1)}&quot;
                </p>
                <span className="font-mono text-xs text-[#4b5c6b]">
                  {inToCm(reqInnerW)} × {inToCm(reqInnerH)} cm
                </span>
              </div>
              <div className="rounded-2xl bg-[#f8f7f3] p-4">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4b5c6b]">
                  Max Storage Thickness
                </span>
                <p className="mt-1 font-mono text-2xl font-extrabold text-[#15803d]">
                  ≤ {storage.maxHeightIn.toFixed(2)}&quot;
                </p>
                <span className="font-mono text-xs text-[#4b5c6b]">
                  Outer frame ~{approxOuterW}&quot; × {approxOuterH}&quot;
                </span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 text-sm">
              <div className="rounded-2xl border border-[#ece7dc] bg-[#fffdf8] p-3.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#b45309]">
                  Recommended Board Tier
                </span>
                <p className="mt-0.5 font-display font-bold text-[#0f1b24]">{sizeTier}</p>
              </div>
              <div className="rounded-2xl border border-[#ece7dc] bg-[#f4f9f5] p-3.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#15803d]">
                  Best Mechanism for Your Storage Spot
                </span>
                <p className="mt-0.5 font-display font-bold text-[#0f1b24]">
                  {storage.recommendedFormat}
                </p>
                <p className="mt-1 text-xs text-[#3b5245]">{storage.warning}</p>
              </div>
              {exceedsStandard1500 && (
                <p className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
                  ⚠ <strong>Sizing Alert:</strong> Your finished dimensions exceed standard 35&quot; ×
                  26&quot; 1,500-piece boards. Step up to a 40&quot;+ 2,000-piece board or wide neoprene
                  roll-up mat to prevent lip overlap.
                </p>
              )}
              {!exceedsStandard1500 && exceedsStandard1000 && (
                <p className="rounded-xl bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900">
                  ⚠ <strong>Sizing Alert:</strong> Even if your box says 1,000 pieces, these
                  dimensions clip standard 30&quot; × 22&quot; boards. Choose a 1,500-piece inner
                  surface (35&quot; × 26&quot;).
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <AmazonButton
                queryUS={amazonQueryUS}
                queryES={amazonQueryES}
                label="See Matching Boards on Amazon"
                className="btn btn-primary shine text-sm"
              />
              <Link href={guideSlug} className="btn btn-ghost text-sm">
                Read Matching Fit Guide →
              </Link>
            </div>
            <button
              type="button"
              onClick={() =>
                openChat(
                  `My finished puzzle is ${widthIn}" x ${heightIn}", I prefer ${sorting.label}, and I need to store it: ${storage.label}. Which exact puzzle board fits best?`
                )
              }
              className="mt-3 text-xs font-bold text-[#0284c7] underline hover:text-[#d97706]"
            >
              Ask the AI Board Advisor to double-check my exact couch &amp; puzzle dimensions →
            </button>
          </div>

          <PuzzleClearanceDiagram
            puzzleW={widthIn}
            puzzleH={heightIn}
            boardW={reqInnerW}
            boardH={reqInnerH}
            maxClearanceIn={Math.min(storage.maxHeightIn, 6)}
          />
        </div>
      </div>
    </section>
  );
}
