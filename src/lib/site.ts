export const SITE_DOMAIN = "PuzzleBoardFit.com";
export const SITE_NAME = "PuzzleBoardFit";
export const SITE_URL = "https://puzzleboardfit.com";
export const SITE_TAGLINE = "Match Any Jigsaw Puzzle to the Right Board, Sorting Space & Storage Spot";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = "CARLOS EDEN LINGAN BORJA";
export const LEGAL_LOCATION = "Lima, Peru";
export const LEGAL_EMAIL = "info@charlielingan.com";

export const INFO_PER_HUB_PAGE = 60;

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  icon: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "board-size-by-puzzle-dimensions",
    name: "Puzzle Dimensions & Board Size Fit",
    shortName: "Dimensions & Fit",
    eyebrow: "Cluster 01 · Finished Size Math",
    description:
      "Exact inner usable workspace charts across 300 to 5,000-piece puzzles and major brands—showing why two 1,500-piece puzzles often require completely different board footprints.",
    icon: "📐",
  },
  {
    id: "rotating-lazy-susan-boards",
    name: "Rotating & Lazy Susan Puzzle Boards",
    shortName: "Rotating Boards",
    eyebrow: "Cluster 02 · 360° Reach",
    description:
      "Compare aluminum ball-bearing rings, polymer turntables, tabletop overhang stability, and 360-degree rotating puzzle boards for effortless corner reach.",
    icon: "🔄",
  },
  {
    id: "tilting-tables-and-easels",
    name: "Tilting Puzzle Tables & Ergonomic Easels",
    shortName: "Tilting Tables",
    eyebrow: "Cluster 03 · Neck & Back Relief",
    description:
      "Angled puzzle easels, height-adjustable folding tables, rolling over-couch setups, and the surface friction math that keeps cardboard pieces from sliding at 20°–35°.",
    icon: "📐",
  },
  {
    id: "drawer-boards-and-sorting-space",
    name: "Drawer Boards & Piece Sorting Reserve",
    shortName: "Drawers & Sorting",
    eyebrow: "Cluster 04 · Sorting Space",
    description:
      "4-drawer, 6-drawer, and 8-drawer magnetic puzzle boards, side-wing extensions, and stackable trays evaluated by real piece capacity and flat sorting perimeter.",
    icon: "🗂️",
  },
  {
    id: "under-couch-and-tight-storage",
    name: "Under-Couch, Under-Bed & Slim Storage Fit",
    shortName: "Under-Couch Storage",
    eyebrow: "Cluster 05 · Clearance & Stash",
    description:
      "Measure true board-plus-cover thickness from 1.2\" to 3.8\" so your half-finished puzzle slides cleanly beneath low-clearance sofas, platform beds, or behind closet doors.",
    icon: "🛋️",
  },
  {
    id: "roll-up-mats-and-portapuzzles",
    name: "Roll-Up Mats, Portfolios & Travel Cases",
    shortName: "Mats & Portfolios",
    eyebrow: "Cluster 06 · Portable Storage",
    description:
      "Neoprene vs felt roll-up mats, foam-core vs inflatable tube diameter limits that stop piece bending, and zippered Portapuzzle folders for RV, apartment, and travel use.",
    icon: "🎒",
  },
  {
    id: "covers-cat-proofing-and-lighting",
    name: "Cat-Proof Covers, Dining Toppers & Lighting",
    shortName: "Covers & Lighting",
    eyebrow: "Cluster 07 · Protection & Glare",
    description:
      "Rigid polycarbonate covers, hinged wooden lids that reclaim your dining table safely around cats and toddlers, plus CRI 95+ anti-glare clip-on puzzle lamps.",
    icon: "🛡️",
  },
  {
    id: "materials-surfaces-and-build",
    name: "Board Surfaces: Wood, Bamboo, Felt & Neoprene",
    shortName: "Surfaces & Materials",
    eyebrow: "Cluster 08 · Surface Physics",
    description:
      "Smooth lacquered wood for sliding assembled sections vs flocked suede for angled grip, open-edge sweep slots vs 4-sided raised lips, and real board weight comparisons.",
    icon: "🪵",
  },
  {
    id: "brand-and-head-to-head-comparisons",
    name: "Brand & Mechanism Showdowns (X vs Y)",
    shortName: "Head-to-Head",
    eyebrow: "Cluster 09 · Direct Comparisons",
    description:
      "Side-by-side usable surface and storage comparisons across Bits and Pieces, Lavievert, Becko US, Jigthings, Playboda, Tektalk, Jumbl, ALL4JIG, and major formats.",
    icon: "⚖️",
  },
  {
    id: "budget-tiers-and-user-setups",
    name: "Budget Tiers, Senior Ergonomics & Room Setups",
    shortName: "Budgets & Setups",
    eyebrow: "Cluster 10 · Buyer Profiles",
    description:
      "Best value boards under $40, $75, and $120, ultra-lightweight boards under 8 lbs for seniors and arthritis relief, coffee-table footprints, and two-person puzzle stations.",
    icon: "💡",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
