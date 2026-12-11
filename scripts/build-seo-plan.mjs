#!/usr/bin/env node
/**
 * Builds data/seo-plan.json for PuzzleBoardFit.com in compact 1-line-per-object format.
 * STRICT COUNTS:
 * - 1,000 transactional items (minWords: 1100, targetWords: "1200-1800")
 * - 1,500 informational items (minWords: 850, targetWords: "900-1300", requiresImage: false)
 * - EXACTLY 20 transactional items with requiresImage: true (2 per cluster across 10 clusters)
 * - 0 duplicate slugs, 0 duplicate primaryKeywords, 0 SERP token-bag overlap, 0 orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const OUT_PATH = path.join(process.cwd(), "data", "seo-plan.json");
fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 74)
    .replace(/-+$/, "");
}

function normalizeBag(kw) {
  return kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !["a", "an", "the", "for", "of", "to", "in", "on", "with", "and", "or"].includes(w))
    .sort()
    .join("|");
}

function clampTitle(str, suffix = "") {
  const full = suffix ? `${str} ${suffix}` : str;
  if (full.length <= 64) return full;
  return full.slice(0, 61).replace(/\s+\S*$/, "").trim();
}

function clampDesc(str) {
  const clean = str.replace(/\s+/g, " ").trim();
  if (clean.length <= 155) return clean;
  return clean.slice(0, 152).replace(/\s+\S*$/, "").trim() + ".";
}

// =========================================================================
// 20 APPROVED FLAGSHIP TRANSACTIONAL ITEMS WITH requiresImage: true (2 per cluster)
// =========================================================================
const FLAGSHIP_20 = [
  {
    cluster: "board-size-by-puzzle-dimensions",
    slug: "best-puzzle-boards-1500-piece-ravensburger-white-mountain",
    primaryKeyword: "best puzzle boards for 1500 piece ravensburger and white mountain",
    secondaryKeywords: ["35x26 puzzle board inner size", "white mountain 30x24 fit", "ravensburger 1500 dimensions", "oversized sorting perimeter"],
    title: "Best Puzzle Boards for 1,500-Piece Ravensburger & White Mountain",
    metaDescription: "Compare 1,500-piece puzzle boards with true 35\" x 26\" inner surfaces for Ravensburger, White Mountain, and Educa without lip overlap.",
    amazonProductFocus: "1500 piece wooden puzzle board 35x26 inner workspace drawers cover",
    uniqueVisualBrief: "natural pine wooden jigsaw puzzle board holding a colorful 1500-piece landscape puzzle on a sunlit dining table with a brass folding ruler showing border clearance",
  },
  {
    cluster: "board-size-by-puzzle-dimensions",
    slug: "best-oversized-puzzle-boards-2000-piece-jigsaw-puzzles",
    primaryKeyword: "best oversized puzzle boards for 2000 piece jigsaw puzzles",
    secondaryKeywords: ["40x28 puzzle board", "41x31 inner surface", "buffalo 1500 vs 2000 fit", "large jigsaw table"],
    title: "Best Oversized Puzzle Boards for 2,000-Piece Jigsaw Puzzles",
    metaDescription: "Tested 40\" to 42\" wide 2,000-piece puzzle boards compared by true lip-to-lip depth, rigidity, and under-bed storage clearance.",
    amazonProductFocus: "2000 piece oversized puzzle board with drawers and cover",
    uniqueVisualBrief: "extra-large hardwood 2000-piece jigsaw puzzle board centered on a wide oak dining table with half-assembled coastline artwork and tidy edge stacks",
  },
  {
    cluster: "rotating-lazy-susan-boards",
    slug: "best-rotating-lazy-susan-puzzle-boards-1000-pieces",
    primaryKeyword: "best rotating lazy susan puzzle boards for 1000 pieces",
    secondaryKeywords: ["360 degree spinning puzzle board", "aluminum turntable ring", "low profile lazy susan board", "1000 piece swivel tray"],
    title: "Best Rotating Lazy Susan Puzzle Boards for 1,000-Piece Puzzles",
    metaDescription: "Compare smooth 360-degree rotating 1,000-piece puzzle boards by bearing glide, tabletop overhang stability, and slim couch clearance.",
    amazonProductFocus: "1000 piece rotating lazy susan puzzle board with drawers cover",
    uniqueVisualBrief: "smooth wooden rotating lazy susan puzzle board angled slightly mid-turn on a walnut dining table showing subtle turntable ring clearance",
  },
  {
    cluster: "rotating-lazy-susan-boards",
    slug: "best-large-rotating-puzzle-boards-1500-piece-jigsaws",
    primaryKeyword: "best large rotating puzzle boards for 1500 piece jigsaws",
    secondaryKeywords: ["35 inch rotating bamboo board", "heavy duty turntable ring", "zero sag swivel board", "1500 piece spinning tray"],
    title: "Best Large Rotating Puzzle Boards for 1,500-Piece Jigsaws",
    metaDescription: "Large 35-inch rotating puzzle boards tested for ball-bearing stability, corner overhang sag, and magnetic drawer retention.",
    amazonProductFocus: "1500 piece large rotating bamboo puzzle board lazy susan drawers",
    uniqueVisualBrief: "large satin bamboo rotating 1500-piece puzzle board with rounded corners and recessed side drawers in a bright contemporary living room",
  },
  {
    cluster: "tilting-tables-and-easels",
    slug: "best-tilting-puzzle-tables-folding-legs-back-pain",
    primaryKeyword: "best tilting puzzle tables with folding legs for back pain",
    secondaryKeywords: ["ergonomic angled puzzle table", "30 degree puzzle incline", "anti slip suede tabletop", "neck strain relief"],
    title: "Best Tilting Puzzle Tables With Folding Legs for Back Pain",
    metaDescription: "Ergonomic tilting puzzle tables compared by incline angle stability, flocked suede grip, leg lock rigidity, and folded under-bed height.",
    amazonProductFocus: "tilting puzzle table folding legs 1500 piece anti slip surface",
    uniqueVisualBrief: "freestanding tilting wooden puzzle table angled at thirty degrees with charcoal suede felt surface holding puzzle pieces securely beside a cozy armchair",
  },
  {
    cluster: "tilting-tables-and-easels",
    slug: "best-rolling-overbed-couch-tilting-puzzle-tables",
    primaryKeyword: "best rolling overbed and couch tilting puzzle tables",
    secondaryKeywords: ["c-frame puzzle table on wheels", "sofa cantilever puzzle stand", "height adjustable rolling puzzle desk", "lockable casters"],
    title: "Best Rolling Over-Couch & Overbed Tilting Puzzle Tables",
    metaDescription: "Cantilever rolling puzzle tables compared by caster height under low sofas, tilt lock security, and full 1,000 to 1,500-piece workspaces.",
    amazonProductFocus: "rolling height adjustable tilting puzzle table wheels couch",
    uniqueVisualBrief: "height-adjustable rolling tilting puzzle table on sleek low casters tucked neatly over a modern linen sofa cushion in natural window light",
  },
  {
    cluster: "drawer-boards-and-sorting-space",
    slug: "best-puzzle-boards-with-6-magnetic-sorting-drawers",
    primaryKeyword: "best puzzle boards with 6 magnetic sorting drawers",
    secondaryKeywords: ["6 drawer puzzle plateau", "magnetic latch puzzle trays", "color sorting compartments", "1500 piece drawer board"],
    title: "Best Puzzle Boards With 6 Magnetic Sorting Drawers",
    metaDescription: "Top 6-drawer puzzle boards compared by real per-drawer piece capacity, magnetic catch strength, and total slim storage thickness.",
    amazonProductFocus: "1500 piece puzzle board 6 magnetic sorting drawers translucent cover",
    uniqueVisualBrief: "warm hardwood puzzle board with six wooden sorting drawers pulled half-open displaying color-sorted jigsaw pieces across a calm living room table",
  },
  {
    cluster: "drawer-boards-and-sorting-space",
    slug: "best-puzzle-boards-removable-stackable-sorting-trays",
    primaryKeyword: "best puzzle boards with removable stackable sorting trays",
    secondaryKeywords: ["nesting puzzle sorting trays", "modular piece organizer trays", "high capacity sorting set", "compact table puzzling"],
    title: "Best Puzzle Boards With Removable Stackable Sorting Trays",
    metaDescription: "Compare puzzle boards and modular stacking tray systems that maximize flat piece sorting area without dominating your dining table.",
    amazonProductFocus: "puzzle board with removable stackable sorting trays organizer",
    uniqueVisualBrief: "clean tabletop puzzle board flanked by four neat nesting sorting trays stacked in a stepped tier filled with blue sky and green foliage puzzle pieces",
  },
  {
    cluster: "under-couch-and-tight-storage",
    slug: "best-slim-under-couch-storage-puzzle-boards-low-clearance",
    primaryKeyword: "best slim under couch storage puzzle boards for low clearance",
    secondaryKeywords: ["1.6 inch slim puzzle board", "low sofa clearance storage", "under sectional puzzle tray", "thin protective cover"],
    title: "Best Slim Under-Couch Puzzle Boards for Low Clearance Sofas",
    metaDescription: "Ultra-slim 1.5\" to 2.1\" puzzle boards with hard covers tested to glide cleanly beneath low-clearance couches and modern sectionals.",
    amazonProductFocus: "slim under couch puzzle board with hard cover 1500 piece",
    uniqueVisualBrief: "ultra-slim covered wooden puzzle board gliding cleanly on hardwood flooring beneath a low-clearance charcoal fabric sofa with visible gap",
  },
  {
    cluster: "under-couch-and-tight-storage",
    slug: "best-under-bed-storage-puzzle-boards-protective-lids",
    primaryKeyword: "best under bed storage puzzle boards with protective lids",
    secondaryKeywords: ["under bed jigsaw storage", "dust proof puzzle lid", "2000 piece flat bed stash", "rigid cover board"],
    title: "Best Under-Bed Storage Puzzle Boards With Protective Lids",
    metaDescription: "Compare 1,500 and 2,000-piece under-bed puzzle boards with locking covers that keep dust and pets off multi-week projects.",
    amazonProductFocus: "under bed puzzle board storage rigid protective cover 1500 2000 piece",
    uniqueVisualBrief: "flat covered jigsaw puzzle portfolio sliding smoothly beneath a Scandinavian oak platform bed on pale woven bedroom rug in morning light",
  },
  {
    cluster: "roll-up-mats-and-portapuzzles",
    slug: "best-neoprene-roll-up-puzzle-mats-foam-core-tubes",
    primaryKeyword: "best neoprene roll up puzzle mats with foam core tubes",
    secondaryKeywords: ["wrinkle free neoprene mat", "3.5 inch foam puzzle roller", "non crease roll mat", "2000 piece roll storage"],
    title: "Best Neoprene Roll-Up Puzzle Mats With Foam Core Tubes",
    metaDescription: "Compare wrinkle-free neoprene puzzle mats with thick foam-core tubes that roll 1,000 to 3,000-piece puzzles without bending cardboard tabs.",
    amazonProductFocus: "neoprene jigsaw puzzle roll up mat foam tube 2000 piece",
    uniqueVisualBrief: "matte dark green neoprene puzzle mat smoothly rolling around a wide white foam cylinder on a dining table with intact jigsaw sections",
  },
  {
    cluster: "roll-up-mats-and-portapuzzles",
    slug: "best-zippered-portapuzzle-cases-leatherette-travel-folders",
    primaryKeyword: "best zippered portapuzzle cases and travel puzzle folders",
    secondaryKeywords: ["zippered jigsaw storage case", "vertical closet puzzle folder", "rv travel puzzle carrier", "non slip foam press"],
    title: "Best Zippered Portapuzzle Cases & Travel Puzzle Folders",
    metaDescription: "Zippered puzzle portfolios tested for vertical behind-door storage, RV portability, and internal felt compression that stops piece shifting.",
    amazonProductFocus: "zippered portapuzzle jigsaw puzzle storage case 1000 1500 piece",
    uniqueVisualBrief: "open zippered charcoal fabric puzzle portfolio case on a sunlit cottage table with removable side sorting panels and assembled border",
  },
  {
    cluster: "covers-cat-proofing-and-lighting",
    slug: "best-cat-proof-puzzle-boards-hard-locking-covers",
    primaryKeyword: "best cat proof puzzle boards with hard locking covers",
    secondaryKeywords: ["rigid acrylic puzzle lid", "pet proof puzzle table", "toddler safe jigsaw cover", "dining table topper board"],
    title: "Best Cat-Proof Puzzle Boards With Hard Locking Covers",
    metaDescription: "Rigid hard-lid puzzle boards compared for cat-weight resistance, buckle security, and 10-second dining table conversion.",
    amazonProductFocus: "cat proof puzzle board rigid hard cover 1500 piece drawers",
    uniqueVisualBrief: "wooden puzzle board sealed under a crystal-clear rigid polycarbonate cover on a kitchen table while a relaxed tabby cat naps beside the frame",
  },
  {
    cluster: "covers-cat-proofing-and-lighting",
    slug: "best-clip-on-glare-free-led-lamps-puzzle-boards",
    primaryKeyword: "best clip on glare free led lamps for puzzle boards",
    secondaryKeywords: ["cri 95 puzzle light", "anti glare overhead jigsaw lamp", "glossy cardboard lighting", "warm vs neutral puzzle lamp"],
    title: "Best Clip-On Glare-Free LED Lamps for Puzzle Boards",
    metaDescription: "High-CRI asymmetric clip-on and arch LED lamps tested to eliminate glossy puzzle glare and reveal subtle blue and dark color shades.",
    amazonProductFocus: "clip on glare free high CRI LED desk lamp puzzle board",
    uniqueVisualBrief: "sleek matte black asymmetric LED bar lamp clipped to the top rim of a wooden puzzle board casting even soft glare-free illumination across colorful pieces",
  },
  {
    cluster: "materials-surfaces-and-build",
    slug: "best-smooth-hardwood-bamboo-puzzle-boards-easy-sliding",
    primaryKeyword: "best smooth hardwood and bamboo puzzle boards for easy sliding",
    secondaryKeywords: ["lacquered bamboo puzzle surface", "sliding puzzle sections", "open edge sweep board", "warp resistant wood plateau"],
    title: "Best Smooth Hardwood & Bamboo Puzzle Boards for Sliding",
    metaDescription: "Smooth lacquered bamboo and pine puzzle boards evaluated for effortless cluster sliding, warp resistance, and open-edge framing.",
    amazonProductFocus: "smooth bamboo hardwood puzzle board 1500 piece open edge",
    uniqueVisualBrief: "close-up macro view of a honey-toned satin bamboo puzzle board surface with interlocking cardboard puzzle cluster sliding smoothly near a beveled wood lip",
  },
  {
    cluster: "materials-surfaces-and-build",
    slug: "best-flocked-suede-felt-lined-non-slip-puzzle-boards",
    primaryKeyword: "best flocked suede and felt lined non slip puzzle boards",
    secondaryKeywords: ["micro suede puzzle board", "high grip puzzle surface", "lint free felt board", "angled piece grip"],
    title: "Best Flocked Suede & Felt-Lined Non-Slip Puzzle Boards",
    metaDescription: "Low-lint micro-suede and baize puzzle boards compared for tilt grip, zero tab snagging, and quiet piece placement.",
    amazonProductFocus: "flocked suede felt non slip puzzle board 1500 piece cover",
    uniqueVisualBrief: "slate-gray micro-suede lined puzzle board tilted gently on a stand holding scattered jigsaw pieces firmly without slipping in soft daylight",
  },
  {
    cluster: "brand-and-head-to-head-comparisons",
    slug: "rotating-drawer-puzzle-board-vs-tilting-puzzle-easel",
    primaryKeyword: "rotating drawer puzzle board vs tilting puzzle easel",
    secondaryKeywords: ["lazy susan vs tilting table", "reach vs ergonomics comparison", "under couch vs freestanding", "best puzzle format"],
    title: "Rotating Drawer Puzzle Board vs Tilting Puzzle Easel",
    metaDescription: "Head-to-head workspace, posture, and under-couch storage comparison between 360-degree rotating drawer boards and tilting puzzle easels.",
    amazonProductFocus: "rotating lazy susan puzzle board vs tilting puzzle easel 1500",
    uniqueVisualBrief: "editorial side-by-side home studio comparison showing a flat rotating wooden drawer puzzle board on the left and an angled suede tilting puzzle easel on the right",
  },
  {
    cluster: "brand-and-head-to-head-comparisons",
    slug: "roll-up-neoprene-puzzle-mat-vs-zippered-puzzle-portfolio",
    primaryKeyword: "roll up neoprene puzzle mat vs zippered puzzle portfolio",
    secondaryKeywords: ["puzzle mat vs portapuzzle", "small apartment puzzle storage", "piece crease comparison", "portable puzzle carrier"],
    title: "Roll-Up Neoprene Puzzle Mat vs Zippered Puzzle Portfolio",
    metaDescription: "Which compact storage wins in small apartments? Compare neoprene roll-up mats and zippered Portapuzzle folders on piece safety and speed.",
    amazonProductFocus: "neoprene roll up puzzle mat vs zippered puzzle portfolio case",
    uniqueVisualBrief: "side-by-side craft bench view comparing a rolled neoprene puzzle mat with Velcro straps beside a sleek flat zippered canvas puzzle portfolio",
  },
  {
    cluster: "budget-tiers-and-user-setups",
    slug: "best-lightweight-puzzle-boards-under-8-lbs-seniors",
    primaryKeyword: "best lightweight puzzle boards under 8 lbs for seniors",
    secondaryKeywords: ["arthritis friendly puzzle board", "abs plastic puzzle tray", "easy lift puzzle board", "ergonomic carry handle"],
    title: "Best Lightweight Puzzle Boards Under 8 lbs for Seniors",
    metaDescription: "Featherweight ABS and hollow-core puzzle boards under 8 lbs tested for easy solo lifting, smooth drawer glides, and under-sofa stashing.",
    amazonProductFocus: "lightweight ABS plastic puzzle board under 8 lbs drawers cover",
    uniqueVisualBrief: "lightweight modern white and sage matte composite puzzle board with integrated carry cut-out resting on a bright sunroom table",
  },
  {
    cluster: "budget-tiers-and-user-setups",
    slug: "best-compact-coffee-table-puzzle-boards-500-1000-pieces",
    primaryKeyword: "best compact coffee table puzzle boards for 500 and 1000 pieces",
    secondaryKeywords: ["small living room puzzle board", "24x18 vs 30x22 footprint", "apartment coffee table overhang", "portable tray"],
    title: "Best Compact Coffee Table Puzzle Boards (500–1,000 Pieces)",
    metaDescription: "Compact 24\" to 30\" puzzle boards sized to sit steadily on apartment coffee tables without tipping or crowding living room walkways.",
    amazonProductFocus: "compact coffee table puzzle board 1000 piece drawers cover",
    uniqueVisualBrief: "compact warm oak puzzle board fitting neatly centered on a rectangular apartment coffee table in front of a beige sectional sofa",
  },
];

// =========================================================================
// ORTHOGONAL MATRIX DEFINITIONS PER CLUSTER (Exact 1,000 Trans + 1,500 Info)
// =========================================================================
const CLUSTER_QUOTAS = {
  "board-size-by-puzzle-dimensions": { trans: 120, info: 220 },
  "rotating-lazy-susan-boards": { trans: 115, info: 145 },
  "tilting-tables-and-easels": { trans: 115, info: 155 },
  "drawer-boards-and-sorting-space": { trans: 115, info: 165 },
  "under-couch-and-tight-storage": { trans: 110, info: 170 },
  "roll-up-mats-and-portapuzzles": { trans: 105, info: 145 },
  "covers-cat-proofing-and-lighting": { trans: 90, info: 140 },
  "materials-surfaces-and-build": { trans: 75, info: 135 },
  "brand-and-head-to-head-comparisons": { trans: 85, info: 110 },
  "budget-tiers-and-user-setups": { trans: 70, info: 115 },
};

const BRANDS_SIZES = [
  { id: "ravensburger-500", label: "Ravensburger 500-Piece (19.5x14.25)", dim: "19.5\" × 14.25\"", tier: "500-piece" },
  { id: "ravensburger-1000", label: "Ravensburger 1,000-Piece (27.5x19.7)", dim: "27.5\" × 19.7\"", tier: "1000-piece" },
  { id: "ravensburger-1500", label: "Ravensburger 1,500-Piece (31.5x23.5)", dim: "31.5\" × 23.5\"", tier: "1500-piece" },
  { id: "ravensburger-2000", label: "Ravensburger 2,000-Piece (38.5x29.5)", dim: "38.5\" × 29.5\"", tier: "2000-piece" },
  { id: "ravensburger-3000", label: "Ravensburger 3,000-Piece (47.5x31.5)", dim: "47.5\" × 31.5\"", tier: "3000-piece" },
  { id: "white-mountain-1000", label: "White Mountain 1,000-Piece (30x24)", dim: "30\" × 24\"", tier: "1000-piece oversized" },
  { id: "buffalo-1000", label: "Buffalo Games 1,000-Piece (26.75x19.75)", dim: "26.75\" × 19.75\"", tier: "1000-piece" },
  { id: "buffalo-1500", label: "Buffalo Games 1,500-Piece (38.5x26.5)", dim: "38.5\" × 26.5\"", tier: "1500-piece wide" },
  { id: "buffalo-2000", label: "Buffalo Games 2,000-Piece (38.5x26.5)", dim: "38.5\" × 26.5\"", tier: "2000-piece" },
  { id: "springbok-1000", label: "Springbok 1,000-Piece (30x24)", dim: "30\" × 24\"", tier: "1000-piece oversized" },
  { id: "cobble-hill-1000", label: "Cobble Hill 1,000-Piece (26.6x19.25)", dim: "26.6\" × 19.25\"", tier: "1000-piece" },
  { id: "cobble-hill-2000", label: "Cobble Hill 2,000-Piece (39.25x26.6)", dim: "39.25\" × 26.6\"", tier: "2000-piece" },
  { id: "educa-1500", label: "Educa 1,500-Piece (33.5x23.6)", dim: "33.5\" × 23.6\"", tier: "1500-piece" },
  { id: "educa-3000", label: "Educa 3,000-Piece (47.25x33.5)", dim: "47.25\" × 33.5\"", tier: "3000-piece" },
  { id: "clementoni-1500", label: "Clementoni 1,500-Piece (33.2x23.3)", dim: "33.2\" × 23.3\"", tier: "1500-piece" },
  { id: "eurographics-1000", label: "Eurographics 1,000-Piece (26.5x19.25)", dim: "26.5\" × 19.25\"", tier: "1000-piece" },
  { id: "galison-1000-square", label: "Galison 1,000-Piece Square (27x27)", dim: "27\" × 27\"", tier: "1000-piece square" },
  { id: "galison-panoramic", label: "Galison 1,000-Piece Panoramic (38.5x13)", dim: "38.5\" × 13\"", tier: "panoramic" },
  { id: "dowdle-1000", label: "Dowdle 1,000-Piece (26.6x19.25)", dim: "26.6\" × 19.25\"", tier: "1000-piece" },
  { id: "magic-puzzle-1000", label: "Magic Puzzle Company 1,000-Piece (28x21)", dim: "28\" × 21\"", tier: "1000-piece" },
  { id: "ny-puzzle-co-1000", label: "New York Puzzle Co 1,000-Piece (26.6x19.25)", dim: "26.6\" × 19.25\"", tier: "1000-piece" },
  { id: "jumbo-wasgij-1000", label: "Jumbo Wasgij 1,000-Piece (26.8x19.3)", dim: "26.8\" × 19.3\"", tier: "1000-piece" },
  { id: "eeboo-1000-square", label: "eeBoo 1,000-Piece Square (23x23)", dim: "23\" × 23\"", tier: "1000-piece square" },
  { id: "eeboo-round-500", label: "eeBoo 500-Piece Round (23\" Diameter)", dim: "23\" round", tier: "round" },
  { id: "masterpieces-1000-pan", label: "MasterPieces Panoramic (39x13)", dim: "39\" × 13\"", tier: "panoramic" },
  { id: "castorland-1500", label: "Castorland 1,500-Piece (26.8x18.5)", dim: "26.8\" × 18.5\"", tier: "1500-piece mini" },
  { id: "schmidt-1000", label: "Schmidt 1,000-Piece (27.3x19.4)", dim: "27.3\" × 19.4\"", tier: "1000-piece" },
  { id: "trefl-1500", label: "Trefl 1,500-Piece (33.5x22.8)", dim: "33.5\" × 22.8\"", tier: "1500-piece" },
  { id: "pomegranate-1000", label: "Pomegranate 1,000-Piece (25x20)", dim: "25\" × 20\"", tier: "1000-piece" },
  { id: "anatolian-1500", label: "Anatolian 1,500-Piece (33.5x23.6)", dim: "33.5\" × 23.6\"", tier: "1500-piece" },
  { id: "heye-2000", label: "Heye 2,000-Piece (38.1x27.1)", dim: "38.1\" × 27.1\"", tier: "2000-piece" },
  { id: "bits-pieces-750", label: "Bits and Pieces 750-Piece Shaped (27x20)", dim: "27\" × 20\"", tier: "750-piece" },
  { id: "ceaco-1500", label: "Ceaco 1,500-Piece (32x24)", dim: "32\" × 24\"", tier: "1500-piece" },
  { id: "sunsout-1000-round", label: "SunsOut 1,000-Piece Round (26\" Diameter)", dim: "26\" round", tier: "round" },
  { id: "ravensburger-5000", label: "Ravensburger 5,000-Piece (60x40)", dim: "60\" × 40\"", tier: "5000-piece" },
  { id: "educa-4000", label: "Educa 4,000-Piece (53.5x37.8)", dim: "53.5\" × 37.8\"", tier: "4000-piece" },
];

const CLUSTER_GENERATORS = {
  "board-size-by-puzzle-dimensions": {
    transAngles: [
      { id: "wooden-drawer-board", label: "Wooden Drawer Board", focus: "wooden puzzle board drawers cover" },
      { id: "slim-under-sofa-board", label: "Slim Under-Sofa Board", focus: "slim under couch puzzle board cover" },
      { id: "tilting-easel-board", label: "Tilting Easel Board", focus: "tilting puzzle board easel anti slip" },
      { id: "neoprene-rollup-mat", label: "Neoprene Roll-Up Mat", focus: "neoprene roll up puzzle mat foam tube" },
    ],
    infoAngles: [
      { id: "inner-lip-clearance-guide", label: "Inner Lip-to-Lip Board Clearance Guide" },
      { id: "why-box-count-mismatches-boards", label: "Why Standard Piece-Count Boards Clip This Cut" },
      { id: "sorting-border-gutter-math", label: "Open-Border Sorting Gutter Width Calculation" },
      { id: "dining-table-overhang-check", label: "Dining Table Overhang & Stability Check" },
      { id: "metric-to-inch-board-conversion", label: "Centimeter-to-Inch Usable Board Size Chart" },
      { id: "portrait-vs-landscape-board-fit", label: "Portrait vs Landscape Orientation Board Fit" },
      { id: "cover-height-clearance-rules", label: "Protective Cover Clearance & Lip Height Specs" },
    ],
  },
  "rotating-lazy-susan-boards": {
    subjects: [
      "1000-piece-wood-lazy-susan", "1500-piece-bamboo-lazy-susan", "2000-piece-heavy-turntable",
      "500-piece-compact-swivel", "abs-plastic-rotating-board", "6-drawer-rotating-board",
      "4-drawer-rotating-board", "cat-cover-rotating-board", "felt-top-rotating-board",
      "smooth-lacquered-rotating-board", "round-table-lazy-susan-board", "glass-top-table-rotating-board",
      "narrow-dining-table-swivel", "two-person-coop-rotating-board", "senior-low-torque-rotating-board",
      "under-couch-slim-rotating-board", "detachable-ring-rotating-board", "aluminum-ball-bearing-board",
      "white-mountain-30x24-rotating", "ravensburger-1500-rotating", "buffalo-1500-wide-rotating",
      "panoramic-swivel-puzzle-board", "square-puzzle-rotating-board", "open-edge-sweep-rotating-board",
      "recessed-handle-rotating-board", "rubber-foot-grip-rotating-board", "quiet-bearing-rotating-board",
      "removable-tray-rotating-board", "budget-under-70-rotating-board", "heirloom-oak-rotating-board",
    ],
    transMods: [
      { id: "buyer-review", label: "Best", tail: "Tested for Spin & Storage" },
      { id: "drawer-lock-test", label: "Top", tail: "With Locking Sorting Drawers" },
      { id: "overhang-stability", label: "Best Stable", tail: "for Small Tables" },
      { id: "slim-clearance", label: "Best Slim", tail: "for Under-Couch Storage" },
    ],
    infoMods: [
      { id: "bearing-ring-diameter-math", label: "Turntable Ring Diameter & Tip-Over Math" },
      { id: "table-scratch-prevention", label: "Preventing Dining Table Scratches Under Rotating Rings" },
      { id: "corner-overhang-sag-guide", label: "Corner Overhang Sag Limits on Wood vs ABS" },
      { id: "total-stowed-height-guide", label: "Measuring Total Height With Lazy Susan Ring Attached" },
      { id: "spin-lubrication-maintenance", label: "Keeping Ball-Bearing Puzzle Rings Silent & Smooth" },
    ],
  },
  "tilting-tables-and-easels": {
    subjects: [
      "1000-piece-tabletop-easel", "1500-piece-folding-leg-table", "2000-piece-rolling-tilt-table",
      "over-couch-c-frame-table", "overbed-hospital-style-puzzle-table", "30-degree-suede-easel",
      "45-degree-steep-puzzle-stand", "height-adjustable-standing-table", "wheelchair-accessible-tilt-table",
      "neck-pain-ergonomic-easel", "lower-back-relief-puzzle-desk", "4-drawer-tilting-table",
      "6-drawer-tilting-wood-table", "cat-cover-tilting-puzzle-table", "fold-flat-under-bed-table",
      "metal-frame-tilting-table", "pine-wood-tilting-easel", "bamboo-desktop-angle-board",
      "senior-recliner-puzzle-table", "small-apartment-folding-table", "lockable-caster-puzzle-table",
      "wide-38-inch-tilting-table", "portable-lap-tilting-easel", "lightweight-aluminum-tilt-board",
      "bifocal-glasses-angle-easel", "two-player-wide-tilting-table", "hard-lid-convertible-tilt-table",
      "budget-under-100-tilting-table", "heavy-duty-1500-tilt-stand", "corner-living-room-tilt-table",
    ],
    transMods: [
      { id: "top-rated", label: "Best", tail: "Compared by Grip & Stability" },
      { id: "folding-storage", label: "Best Folding", tail: "for Easy Storage" },
      { id: "ergonomic-picks", label: "Top Ergonomic", tail: "for Multi-Hour Sessions" },
      { id: "anti-slip-review", label: "Best Non-Slip", tail: "With Micro-Suede Tops" },
    ],
    infoMods: [
      { id: "critical-slide-angle-physics", label: "Critical Piece-Slide Angle: Felt vs Suede vs Wood" },
      { id: "ergonomic-viewing-distance", label: "Ideal Tilt Angle & Eye-to-Board Distance Guide" },
      { id: "knee-and-armrest-clearance", label: "Measuring Sofa Armrest & Knee Clearance" },
      { id: "folded-thickness-storage-guide", label: "Folded Thickness & Under-Bed Stashing Rules" },
      { id: "drawer-spill-prevention-tilt", label: "Preventing Drawer Spills While Adjusting Incline" },
      { id: "glare-reduction-by-angle", label: "How 20-Degree Tilt Eliminates Overhead Ceiling Glare" },
    ],
  },
  "drawer-boards-and-sorting-space": {
    subjects: [
      "4-drawer-1000-piece-board", "6-drawer-1500-piece-board", "8-drawer-2000-piece-board",
      "magnetic-latch-drawer-board", "spring-loaded-drawer-board", "felt-lined-drawer-board",
      "smooth-wood-drawer-board", "stackable-sorting-tray-set", "color-coded-sorting-trays",
      "side-wing-extension-board", "removable-carrying-drawers", "extra-deep-border-piece-drawers",
      "shallow-single-layer-drawers", "abs-plastic-drawer-board", "bamboo-6-drawer-plateau",
      "open-border-plus-4-inch-board", "open-border-plus-8-inch-board", "white-mountain-drawer-board",
      "ravensburger-1500-drawer-board", "buffalo-1500-wide-drawer-board", "panoramic-sorting-tray-board",
      "senior-easy-pull-drawer-board", "cat-proof-drawer-lock-board", "travel-clip-sorting-trays",
      "under-couch-slim-drawer-board", "two-person-dual-side-drawers", "high-contrast-white-trays",
      "dark-piece-light-tray-sorting", "budget-under-65-drawer-board", "modular-foam-sorting-boards",
    ],
    transMods: [
      { id: "top-comparison", label: "Best", tail: "for Fast Piece Sorting" },
      { id: "capacity-review", label: "Top High-Capacity", tail: "Tested by Piece Count" },
      { id: "spill-proof", label: "Best Spill-Proof", tail: "With Secure Drawer Latches" },
      { id: "compact-table", label: "Best Space-Saving", tail: "for Small Dining Tables" },
    ],
    infoMods: [
      { id: "flat-sorting-area-math", label: "Calculating Flat Sorting Area per 250 Pieces" },
      { id: "drawers-vs-open-border-math", label: "Built-In Drawers vs +6\" Open Sorting Perimeter" },
      { id: "single-layer-tray-capacity", label: "How Many Standard Pieces Fit Face-Up per Drawer" },
      { id: "drawer-pull-clearance-check", label: "Tabletop Edge Clearance Needed to Pull Drawers Open" },
      { id: "contrast-color-sorting-science", label: "White vs Gray vs Wood Drawer Contrast for Dark Pieces" },
      { id: "magnetic-vs-friction-catches", label: "Magnetic vs Ball-Detent Drawer Catches During Storage" },
    ],
  },
  "under-couch-and-tight-storage": {
    subjects: [
      "low-sofa-1-5-inch-clearance", "modern-sectional-2-inch-gap", "standard-couch-3-inch-gap",
      "high-leg-midcentury-sofa-4-inch", "platform-bed-3-5-inch-gap", "standard-bed-frame-6-inch",
      "recliner-sofa-center-bar-gap", "sleeper-sofa-tight-clearance", "behind-bedroom-door-vertical",
      "hall-closet-narrow-slot", "under-coffee-table-lower-shelf", "under-dining-buffet-credenza",
      "behind-sectional-wall-gap", "studio-apartment-zero-closet", "rv-bunk-under-mattress-stash",
      "dorm-room-bed-riser-storage", "nursery-toddler-safe-stash", "carpet-pile-drag-clearance",
      "hardwood-felt-slider-storage", "1000-piece-under-couch-board", "1500-piece-under-couch-board",
      "2000-piece-under-bed-board", "hard-lid-under-sofa-tray", "zippered-under-couch-case",
      "ultra-thin-baize-board-storage", "handle-grab-under-sofa-board", "pet-hair-sealed-couch-board",
      "one-person-lightweight-stash", "folding-board-closet-storage", "wall-mounted-puzzle-rack",
    ],
    transMods: [
      { id: "clearance-picks", label: "Best Puzzle Boards for", tail: "Verified Thickness" },
      { id: "slim-cover-review", label: "Best Covered Boards for", tail: "With Zero Spills" },
      { id: "easy-slide-guide", label: "Best Easy-Slide Boards for", tail: "Under 10 lbs" },
      { id: "dust-proof-picks", label: "Best Sealed Boards for", tail: "Pet & Dust Safe" },
    ],
    infoMods: [
      { id: "tape-measure-sofa-guide", label: "How to Measure True Under-Sofa Clearance & Center Legs" },
      { id: "carpet-compression-math", label: "Accounting for High-Pile Rug Drag Under Low Sofas" },
      { id: "vertical-storage-avalanche-test", label: "Why Smooth Wood Boards Fail Vertical Behind-Door Storage" },
      { id: "board-plus-cover-height-chart", label: "Real Total Height Chart: Board + Raised Lip + Hard Cover" },
      { id: "dust-and-pet-hair-seal-guide", label: "Keeping Dust Bunnies & Pet Hair Out of Under-Couch Boards" },
      { id: "solo-lift-weight-thresholds", label: "Safe Board Weight Limits for Daily Under-Sofa Stashing" },
    ],
  },
  "roll-up-mats-and-portapuzzles": {
    subjects: [
      "1000-piece-neoprene-mat", "1500-piece-neoprene-mat", "2000-piece-neoprene-mat",
      "3000-piece-oversized-roll-mat", "panoramic-46-inch-roll-mat", "rigid-foam-tube-puzzle-mat",
      "inflatable-cylinder-roll-mat", "wool-felt-classic-roll-mat", "jersey-smooth-neoprene-mat",
      "1000-piece-zippered-portapuzzle", "1500-piece-zippered-portapuzzle", "leatherette-deluxe-portfolio",
      "oxford-fabric-carry-case", "removable-panel-puzzle-folder", "rv-camper-travel-puzzle-mat",
      "cabin-vacation-puzzle-carrier", "airline-carryon-puzzle-folder", "small-kitchen-roll-mat",
      "high-contrast-gray-neoprene-mat", "printed-grid-lines-puzzle-mat", "velcro-strap-roll-storage",
      "carrying-bag-shoulder-strap-mat", "sorting-tray-bundle-roll-mat", "budget-under-30-roll-mat",
      "washable-neoprene-puzzle-mat", "cat-proof-zippered-puzzle-case", "vertical-hang-puzzle-folder",
      "white-mountain-30x24-portfolio", "ravensburger-1500-roll-mat", "educa-2000-neoprene-mat",
    ],
    transMods: [
      { id: "tested-picks", label: "Best", tail: "for Crease-Free Storage" },
      { id: "travel-review", label: "Top Portable", tail: "for Apartments & Travel" },
      { id: "piece-safety", label: "Best Piece-Safe", tail: "Without Tab Bending" },
      { id: "value-guide", label: "Best Value", tail: "Compared by Tube & Grip" },
    ],
    infoMods: [
      { id: "tube-diameter-bend-physics", label: "Minimum Roller Tube Diameter to Stop Cardboard Tab Curl" },
      { id: "flattening-creased-felt-mats", label: "How to Flatten Fold Creases on Felt vs Neoprene Mats" },
      { id: "rolling-loose-cut-puzzles", label: "Rolling Loose-Cut vs Tight-Interlock Puzzles Safely" },
      { id: "zippered-foam-compression-guide", label: "How Zippered Portfolio Foam Keeps Vertical Puzzles Intact" },
      { id: "cleaning-pet-hair-off-mats", label: "Removing Cat Hair & Dust From Neoprene vs Felt Mats" },
    ],
  },
  "covers-cat-proofing-and-lighting": {
    subjects: [
      "rigid-polycarbonate-cover-1000", "rigid-polycarbonate-cover-1500", "rigid-acrylic-cover-2000",
      "flexible-tpu-dust-sheet", "hinged-wooden-lid-table", "felt-flap-velcro-cover",
      "cat-jumping-load-test-board", "toddler-buckle-lock-board", "dining-table-conversion-topper",
      "coffee-table-protective-lid", "clip-on-asymmetric-led-lamp", "overhead-arch-puzzle-light",
      "floor-standing-cri-95-lamp", "rechargeable-cordless-board-lamp", "warm-4000k-anti-glare-light",
      "daylight-5000k-color-sort-lamp", "magnifying-led-puzzle-lamp", "glossy-buffalo-puzzle-lighting",
      "dark-blue-sky-color-lamp", "spill-resistant-dinner-cover", "heavy-dinner-plate-safe-lid",
      "clear-view-protective-cover", "magnetic-snap-cover-board", "strap-secured-lid-board",
      "multi-cat-household-puzzle-case",
    ],
    transMods: [
      { id: "top-tested", label: "Best", tail: "for Pets & Dining Tables" },
      { id: "clarity-glare", label: "Top Rated", tail: "Reviewed for Durability" },
      { id: "buyer-guide", label: "Best Heavy-Duty", tail: "for Multi-Week Puzzles" },
      { id: "apartment-picks", label: "Best Compact", tail: "for Shared Living Spaces" },
    ],
    infoMods: [
      { id: "cat-weight-cover-deflection", label: "Hard Acrylic vs Soft TPU Cover Deflection Under a 12-lb Cat" },
      { id: "reclaiming-dining-table-safely", label: "How to Serve Dinner Over a Covered Puzzle Board Safely" },
      { id: "cri-95-color-discrimination", label: "Why CRI 95+ Beats Standard Warm Bulbs on Dark Puzzle Pieces" },
      { id: "eliminating-glossy-cardboard-glare", label: "Light Placement Angles That Eliminate Glossy Cardboard Glare" },
      { id: "static-cling-cover-prevention", label: "Preventing Static Cling From Lifting Pieces Off Plastic Covers" },
      { id: "condensation-and-warping-care", label: "Protecting Cardboard Puzzles From Table Spills & Humidity" },
    ],
  },
  "materials-surfaces-and-build": {
    subjects: [
      "lacquered-pine-puzzle-board", "natural-bamboo-puzzle-board", "mdf-engineered-wood-board",
      "molded-abs-plastic-board", "flocked-micro-suede-board", "wool-baize-green-board",
      "non-slip-neoprene-surface", "natural-cork-lined-board", "3-sided-lip-open-front-board",
      "4-sided-enclosed-rim-board", "beveled-edge-comfort-board", "dovetail-corner-wood-board",
      "waterproof-wipe-clean-board", "lightweight-hollow-core-board", "heavy-solid-hardwood-table",
      "matte-anti-glare-surface", "felt-drawer-bottom-linings", "silicone-anti-slip-feet",
      "scratch-free-table-backing", "warp-resistant-ply-core",
    ],
    transMods: [
      { id: "best-overall", label: "Best", tail: "Compared by Friction & Weight" },
      { id: "1500-piece-pick", label: "Best 1,500-Piece", tail: "for Long-Term Durability" },
      { id: "smooth-vs-grip", label: "Top Tested", tail: "for Sliding vs Grip" },
      { id: "ergonomic-finish", label: "Best Low-Glare", tail: "for Comfortable Puzzling" },
    ],
    infoMods: [
      { id: "sliding-friction-coefficient", label: "Surface Friction Guide: Sliding Clusters on Bamboo vs Suede" },
      { id: "open-front-sweep-edge-benefits", label: "3-Sided Raised Rim vs 4-Sided Lip: Framing & Glue Transfer" },
      { id: "humidity-warping-wood-vs-abs", label: "Preventing Board Warping in Humid Climates: Pine vs Bamboo vs ABS" },
      { id: "board-weight-by-material-chart", label: "True Board Weight Comparison: Solid Pine, Bamboo, MDF & ABS" },
      { id: "lint-and-cardboard-dust-cleanup", label: "Cleaning Puzzle Dust Off Felt, Suede, Cork & Lacquered Wood" },
      { id: "lip-height-vs-piece-thickness", label: "Ideal Perimeter Lip Height for Thick 2.2mm vs Thin Pieces" },
      { id: "wrist-comfort-edge-bevels", label: "Why Beveled Front Edges Prevent Forearm Fatigue" },
    ],
  },
  "brand-and-head-to-head-comparisons": {
    matchups: [
      ["all4jig-1500-board", "lavievert-1500-board", "ALL4JIG vs Lavievert 1,500-Piece Board"],
      ["becko-us-tilting-table", "lavievert-tilting-easel", "Becko US vs Lavievert Tilting Puzzle Table"],
      ["bits-and-pieces-plateau", "jumbl-1500-drawer-board", "Bits and Pieces Plateau vs Jumbl Drawer Board"],
      ["playboda-rotating-board", "all4jig-rotating-board", "Playboda vs ALL4JIG Rotating Lazy Susan Board"],
      ["tektalk-slim-board", "lavievert-slim-board", "Tektalk vs Lavievert Slim Under-Couch Board"],
      ["jigthings-jigboard-1500", "portapuzzle-deluxe-1500", "Jigthings Jigboard vs Portapuzzle Deluxe 1500"],
      ["ravensburger-sort-and-go", "stackable-wood-sorting-trays", "Ravensburger Sort & Go vs Wooden Sorting Trays"],
      ["neoprene-roll-mat", "wool-felt-roll-mat", "Neoprene vs Wool Felt Roll-Up Puzzle Mat"],
      ["4-drawer-board", "6-drawer-puzzle-board", "4-Drawer vs 6-Drawer Puzzle Board"],
      ["6-drawer-board", "8-drawer-2000-board", "6-Drawer vs 8-Drawer Oversized Puzzle Board"],
      ["abs-plastic-board", "natural-pine-wood-board", "Lightweight ABS Plastic vs Solid Pine Puzzle Board"],
      ["bamboo-puzzle-board", "mdf-felt-puzzle-board", "Smooth Bamboo vs MDF Felt-Lined Puzzle Board"],
      ["rotating-lazy-susan-board", "under-couch-slim-drawer-board", "Rotating Lazy Susan vs Ultra-Slim Drawer Board"],
      ["folding-leg-puzzle-table", "dining-table-puzzle-board", "Folding-Leg Puzzle Table vs Dining Table Board"],
      ["hard-polycarbonate-lid", "flexible-tpu-cover-sheet", "Rigid Polycarbonate Cover vs Flexible TPU Sheet"],
      ["foam-core-roller-tube", "inflatable-roll-up-tube", "Rigid Foam-Core Tube vs Inflatable Roll-Up Tube"],
      ["open-border-2000-board", "compact-1500-drawer-board", "Oversized 2,000-Piece Open Board vs 1,500 Drawer Board"],
      ["rolling-over-couch-table", "tabletop-tilting-easel", "Rolling Over-Couch Table vs Tabletop Tilting Easel"],
      ["zippered-puzzle-folder", "rigid-cover-under-bed-board", "Zippered Puzzle Folder vs Hard-Cover Under-Bed Board"],
      ["clip-on-led-bar-lamp", "overhead-floor-arch-lamp", "Clip-On LED Bar vs Floor Arch Puzzle Lamp"],
      ["becko-us-drawer-board", "playboda-abs-drawer-board", "Becko US Wood vs Playboda ABS Drawer Board"],
      ["jumbl-2000-board", "all4jig-2000-board", "Jumbl vs ALL4JIG 2,000-Piece Puzzle Board"],
      ["bits-and-pieces-swivel", "lavievert-lazy-susan", "Bits and Pieces Swivel vs Lavievert Lazy Susan"],
      ["tektalk-tilting-easel", "becko-us-tabletop-easel", "Tektalk vs Becko US Tabletop Tilting Easel"],
      ["portapuzzle-1000-standard", "lavievert-zippered-case", "Jumbo Portapuzzle vs Lavievert Zippered Case"],
      ["3-sided-open-edge-board", "4-sided-framed-board", "3-Sided Open-Edge vs 4-Sided Framed Puzzle Board"],
      ["suede-non-slip-board", "cork-lined-puzzle-board", "Flocked Suede vs Cork-Lined Puzzle Board"],
      ["magnetic-drawer-locks", "wooden-pin-drawer-stops", "Magnetic Drawer Latches vs Wooden Pin Stops"],
      ["1000-piece-30x22-board", "1500-piece-35x26-board", "30x22 (1,000 pc) vs 35x26 (1,500 pc) Board"],
      ["2000-piece-40x28-board", "3000-piece-neoprene-mat", "40x28 Rigid Board vs 3,000-Piece Neoprene Mat"],
    ],
    transAngles: [
      { id: "full-showdown", prefix: "", suffix: "Full Workspace & Storage Showdown" },
      { id: "under-couch-verdict", prefix: "", suffix: "Under-Couch Storage Verdict" },
      { id: "1500-piece-fit-test", prefix: "", suffix: "1,500-Piece Dimension & Drawer Test" },
    ],
    infoAngles: [
      { id: "usable-area-breakdown", suffix: "Inner Usable Surface Math Explained" },
      { id: "weight-and-portability", suffix: "Weight, Stiffness & Daily Handling Differences" },
      { id: "sorting-workflow-impact", suffix: "How Each Design Changes Your Sorting Routine" },
      { id: "longevity-and-wear-guide", suffix: "Long-Term Wear, Hinge & Bearing Durability Guide" },
    ],
  },
  "budget-tiers-and-user-setups": {
    subjects: [
      "under-40-budget-puzzle-boards", "under-60-drawer-puzzle-boards", "under-75-rotating-boards",
      "under-100-1500-piece-boards", "under-150-tilting-tables", "heirloom-furniture-puzzle-tables",
      "seniors-with-arthritis-hands", "bad-back-and-neck-puzzlers", "wheelchair-height-puzzling",
      "small-studio-apartments", "two-person-couples-puzzling", "family-with-kids-and-dogs",
      "multi-cat-living-rooms", "compact-coffee-table-setups", "round-kitchen-table-setups",
      "rv-and-vanlife-puzzlers", "snowbird-seasonal-travelers", "gift-buyers-for-avid-puzzlers",
      "speed-puzzling-competition-setup", "classroom-and-senior-center-use",
      "left-handed-sorting-ergonomics", "low-vision-high-contrast-setup", "tall-puzzlers-chair-height",
      "narrow-breakfast-nook-tables", "minimalist-hidden-storage-homes",
    ],
    transMods: [
      { id: "best-picks", label: "Best Puzzle Boards for", tail: "by Usable Space" },
      { id: "top-storage", label: "Best Easy-Storage Boards for", tail: "Tested" },
      { id: "value-rank", label: "Top Value Puzzle Tables for", tail: "Compared" },
    ],
    infoMods: [
      { id: "footprint-planning-guide", label: "Room Footprint & Table Clearance Planning Guide" },
      { id: "ergonomic-posture-setup", label: "Chair Height, Reach Distance & Posture Setup" },
      { id: "cost-per-feature-breakdown", label: "Where Extra Budget Matters: Bearings, Covers & Drawers" },
      { id: "sorting-and-cleanup-routine", label: "5-Minute Pause & Under-Couch Cleanup Workflow" },
      { id: "common-buying-mistakes", label: "5 Sizing & Storage Mistakes to Avoid Before Buying" },
    ],
  },
};

const plan = [];
const usedSlugs = new Set();
const usedKws = new Set();
const usedBags = new Set();
const usedTitles = new Set();
const usedDescs = new Set();

function tryAdd(entry) {
  const slug = slugify(entry.slug);
  const kw = entry.primaryKeyword.toLowerCase().trim();
  const bag = `${entry.type}::${normalizeBag(kw)}`;
  const title = clampTitle(entry.title);
  const desc = clampDesc(entry.metaDescription);

  if (entry.type === "informational" && /\bbest\b/i.test(title)) {
    throw new Error(`Informational title contains 'Best': ${title}`);
  }
  if (/\b202[4-9]\b/.test(slug)) {
    throw new Error(`Year in slug: ${slug}`);
  }
  if (usedSlugs.has(slug) || usedKws.has(kw) || usedBags.has(bag) || usedTitles.has(title) || usedDescs.has(desc)) {
    return false;
  }

  usedSlugs.add(slug);
  usedKws.add(kw);
  usedBags.add(bag);
  usedTitles.add(title);
  usedDescs.add(desc);

  plan.push({
    id: `pbf-${String(plan.length + 1).padStart(4, "0")}`,
    type: entry.type,
    cluster: entry.cluster,
    slug,
    primaryKeyword: kw,
    secondaryKeywords: entry.secondaryKeywords,
    searchIntentSummary: entry.searchIntentSummary,
    title,
    metaDescription: desc,
    relatedClusterSlugs: [],
    amazonProductFocus: entry.amazonProductFocus,
    targetWords: entry.type === "transactional" ? "1200-1800" : "900-1300",
    minWords: entry.type === "transactional" ? 1100 : 850,
    requiresImage: Boolean(entry.requiresImage),
    uniqueVisualBrief: entry.requiresImage ? entry.uniqueVisualBrief : null,
    status: "pending",
  });
  return true;
}

// 1. Seed the 20 Flagship requiresImage:true transactional items FIRST
for (const f of FLAGSHIP_20) {
  const ok = tryAdd({
    type: "transactional",
    cluster: f.cluster,
    slug: f.slug,
    primaryKeyword: f.primaryKeyword,
    secondaryKeywords: f.secondaryKeywords,
    searchIntentSummary: `Commercial buyer comparison for ${f.primaryKeyword} evaluating inner usable workspace, sorting capacity, and storage thickness.`,
    title: f.title,
    metaDescription: f.metaDescription,
    amazonProductFocus: f.amazonProductFocus,
    requiresImage: true,
    uniqueVisualBrief: f.uniqueVisualBrief,
  });
  if (!ok) throw new Error(`Flagship collision on ${f.slug}`);
}

const clusterCounts = {};
for (const c of Object.keys(CLUSTER_QUOTAS)) {
  clusterCounts[c] = {
    trans: plan.filter((p) => p.cluster === c && p.type === "transactional").length,
    info: plan.filter((p) => p.cluster === c && p.type === "informational").length,
  };
}

// 2. Cluster 1: board-size-by-puzzle-dimensions
{
  const cid = "board-size-by-puzzle-dimensions";
  const cfg = CLUSTER_GENERATORS[cid];
  for (const b of BRANDS_SIZES) {
    for (const a of cfg.transAngles) {
      if (clusterCounts[cid].trans >= CLUSTER_QUOTAS[cid].trans) break;
      const ok = tryAdd({
        type: "transactional",
        cluster: cid,
        slug: `best-${a.id}-${b.id}`,
        primaryKeyword: `best ${a.label.toLowerCase()} for ${b.label.toLowerCase()}`,
        secondaryKeywords: [`${b.dim} puzzle fit`, `${b.tier} board size`, `${a.label.toLowerCase()} clearance`, "inner usable workspace"],
        searchIntentSummary: `Compare ${a.label.toLowerCase()} options sized specifically for ${b.label} finished puzzle dimensions (${b.dim}).`,
        title: `Best ${a.label} for ${b.label}`,
        metaDescription: `Find the right ${a.label.toLowerCase()} for ${b.label} (${b.dim}) with verified inner lip clearance, sorting space, and slim storage.`,
        amazonProductFocus: `${a.focus} ${b.tier}`,
        requiresImage: false,
      });
      if (ok) clusterCounts[cid].trans++;
    }
    for (const info of cfg.infoAngles) {
      if (clusterCounts[cid].info >= CLUSTER_QUOTAS[cid].info) break;
      const ok = tryAdd({
        type: "informational",
        cluster: cid,
        slug: `${b.id}-${info.id}`,
        primaryKeyword: `${b.label.toLowerCase()} ${info.label.toLowerCase()}`,
        secondaryKeywords: [`${b.dim} finished size`, `${b.tier} workspace math`, "lip-to-lip board sizing", "sorting gutter space"],
        searchIntentSummary: `Technical dimension guide explaining ${info.label.toLowerCase()} for ${b.label} (${b.dim}) puzzles.`,
        title: `${b.label}: ${info.label}`,
        metaDescription: `Exact ${b.dim} dimension breakdown for ${b.label}: learn ${info.label.toLowerCase()} so your puzzle never overlaps board lips.`,
        amazonProductFocus: `${b.tier} puzzle board with drawers and cover`,
        requiresImage: false,
      });
      if (ok) clusterCounts[cid].info++;
    }
  }
}

// 3. Clusters 2–8 and 10 (Subject × Modifier orthogonal matrices)
for (const cid of [
  "rotating-lazy-susan-boards",
  "tilting-tables-and-easels",
  "drawer-boards-and-sorting-space",
  "under-couch-and-tight-storage",
  "roll-up-mats-and-portapuzzles",
  "covers-cat-proofing-and-lighting",
  "materials-surfaces-and-build",
  "budget-tiers-and-user-setups",
]) {
  const cfg = CLUSTER_GENERATORS[cid];
  const quota = CLUSTER_QUOTAS[cid];

  for (const subj of cfg.subjects) {
    const subjHuman = subj
      .split("-")
      .map((w) => (w === "abs" || w === "rv" || w === "led" || w === "tpu" || w === "mdf" ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
      .join(" ");

    for (const mod of cfg.transMods) {
      if (clusterCounts[cid].trans >= quota.trans) break;
      const slug = `${mod.id}-${subj}`;
      const kw = `${mod.label} ${subjHuman} ${mod.tail}`.toLowerCase();
      const ok = tryAdd({
        type: "transactional",
        cluster: cid,
        slug,
        primaryKeyword: kw,
        secondaryKeywords: [subjHuman.toLowerCase(), `${cid.replace(/-/g, " ")}`, "usable puzzle workspace", "under couch storage height"],
        searchIntentSummary: `Buyer comparison for ${subjHuman} focusing on ${mod.tail.toLowerCase()}, real inner surface size, and storage ease.`,
        title: `${mod.label} ${subjHuman} ${mod.tail}`,
        metaDescription: `Compare ${subjHuman.toLowerCase()} models ${mod.tail.toLowerCase()}: verified inner surface dimensions, sorting capacity, and storage clearance.`,
        amazonProductFocus: `${subjHuman} puzzle board cover drawers`,
        requiresImage: false,
      });
      if (ok) clusterCounts[cid].trans++;
    }

    for (const info of cfg.infoMods) {
      if (clusterCounts[cid].info >= quota.info) break;
      const slug = `${subj}-${info.id}`;
      const kw = `${subjHuman} ${info.label}`.toLowerCase();
      const ok = tryAdd({
        type: "informational",
        cluster: cid,
        slug,
        primaryKeyword: kw,
        secondaryKeywords: [subjHuman.toLowerCase(), info.label.toLowerCase(), "puzzle board clearance", "real workspace dimensions"],
        searchIntentSummary: `Educational guide covering ${info.label.toLowerCase()} for ${subjHuman.toLowerCase()} setups.`,
        title: `${subjHuman}: ${info.label}`,
        metaDescription: `Practical measurement guide for ${subjHuman.toLowerCase()}: ${info.label.toLowerCase()} with inch and centimeter clearance charts.`,
        amazonProductFocus: `${subjHuman} puzzle board`,
        requiresImage: false,
      });
      if (ok) clusterCounts[cid].info++;
    }
  }
}

// 4. Cluster 9: brand-and-head-to-head-comparisons
{
  const cid = "brand-and-head-to-head-comparisons";
  const cfg = CLUSTER_GENERATORS[cid];
  const quota = CLUSTER_QUOTAS[cid];

  for (const [slugA, slugB, label] of cfg.matchups) {
    for (const a of cfg.transAngles) {
      if (clusterCounts[cid].trans >= quota.trans) break;
      const ok = tryAdd({
        type: "transactional",
        cluster: cid,
        slug: `${slugA}-vs-${slugB}-${a.id}`,
        primaryKeyword: `${label.toLowerCase()} ${a.suffix.toLowerCase()}`,
        secondaryKeywords: [label.toLowerCase(), "puzzle board head to head", "usable surface vs storage", "amazon board comparison"],
        searchIntentSummary: `Direct commercial head-to-head comparison of ${label} evaluating ${a.suffix.toLowerCase()}.`,
        title: `${label}: ${a.suffix}`,
        metaDescription: `Compare ${label} side-by-side: ${a.suffix.toLowerCase()}, real inner dimensions, sorting drawers, and under-couch fit.`,
        amazonProductFocus: `${label} puzzle board`,
        requiresImage: false,
      });
      if (ok) clusterCounts[cid].trans++;
    }
    for (const info of cfg.infoAngles) {
      if (clusterCounts[cid].info >= quota.info) break;
      const ok = tryAdd({
        type: "informational",
        cluster: cid,
        slug: `${slugA}-vs-${slugB}-${info.id}`,
        primaryKeyword: `${label.toLowerCase()} ${info.suffix.toLowerCase()}`,
        secondaryKeywords: [label.toLowerCase(), info.suffix.toLowerCase(), "jigsaw board engineering", "fit trade-offs"],
        searchIntentSummary: `Objective engineering breakdown comparing ${label} on ${info.suffix.toLowerCase()}.`,
        title: `${label} — ${info.suffix}`,
        metaDescription: `Detailed technical breakdown of ${label}: ${info.suffix.toLowerCase()} with side-by-side measurements and fit trade-offs.`,
        amazonProductFocus: `${label} puzzle board`,
        requiresImage: false,
      });
      if (ok) clusterCounts[cid].info++;
    }
  }
}

// Verify exact counts per cluster before linking
for (const [cid, q] of Object.entries(CLUSTER_QUOTAS)) {
  const t = clusterCounts[cid].trans;
  const inf = clusterCounts[cid].info;
  if (t !== q.trans || inf !== q.info) {
    throw new Error(`Cluster ${cid} quota mismatch: got trans=${t}/${q.trans}, info=${inf}/${q.info}`);
  }
}

// 5. Build Zero-Orphan Intra-Cluster Interlinking Graph
// Every informational links to 2 transactional + 2 informational in same cluster
// Every transactional links to 2 transactional + 2 informational in same cluster
const byCluster = new Map();
for (const item of plan) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, { trans: [], info: [] });
  byCluster.get(item.cluster)[item.type === "transactional" ? "trans" : "info"].push(item);
}

for (const { trans, info } of byCluster.values()) {
  for (let i = 0; i < trans.length; i++) {
    const item = trans[i];
    const t1 = trans[(i + 1) % trans.length].slug;
    const t2 = trans[(i + 2) % trans.length].slug;
    const i1 = info[i % info.length].slug;
    const i2 = info[(i + 1) % info.length].slug;
    item.relatedClusterSlugs = Array.from(new Set([t1, t2, i1, i2])).filter((s) => s !== item.slug);
  }
  for (let i = 0; i < info.length; i++) {
    const item = info[i];
    const t1 = trans[i % trans.length].slug;
    const t2 = trans[(i + 1) % trans.length].slug;
    const i1 = info[(i + 1) % info.length].slug;
    const i2 = info[(i + 2) % info.length].slug;
    item.relatedClusterSlugs = Array.from(new Set([t1, t2, i1, i2])).filter((s) => s !== item.slug);
  }
}

// Save in compact 1-line-per-object JSON format
const lines = [
  "[",
  ...plan.map((item, idx) => `  ${JSON.stringify(item)}${idx < plan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(OUT_PATH, lines.join("\n") + "\n", "utf8");

console.log(
  `Built data/seo-plan.json: ${plan.length} total (${plan.filter((i) => i.type === "transactional").length} transactional, ${plan.filter((i) => i.type === "informational").length} informational, ${plan.filter((i) => i.requiresImage).length} requiresImage:true).`
);
