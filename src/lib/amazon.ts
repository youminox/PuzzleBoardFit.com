export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  usableSurface: string;
  storageProfile: string;
  priceRange: string;
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate URL using exact regional tracking tags:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA & Rest of World (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  queryUS: string,
  queryES: string,
  region: AmazonStoreRegion,
  asinUS?: string,
  asinES?: string
): string {
  if (region === "ES") {
    if (asinES) {
      return `https://www.amazon.es/dp/${asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  if (asinUS) {
    return `https://www.amazon.com/dp/${asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the visitor is browsing from Spain/Europe vs USA/Americas
 * based on browser timezone and locale. Defaults to US for SSR (100% English site).
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") {
    return "US";
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CLUSTER_AMAZON_CATALOG: Record<string, AmazonProductRecommendation> = {
  "board-size-by-puzzle-dimensions": {
    id: "pbf-1500-drawer-board",
    badge: "Best Oversized 1,500-Piece Fit",
    title: "ALL4JIG 1,500-Piece Wooden Puzzle Board with 6 Drawers & Cover",
    subtitle:
      "Generous 35.4\" × 26.8\" inner workspace handles Ravensburger 1,500, White Mountain 1,000 (30\" × 24\"), and Educa 1,500 without rim clipping.",
    features: [
      "35.4\" × 26.8\" (90 × 68 cm) usable work surface inside raised lips",
      "6 magnetic sliding sorting drawers + clear PP dust & cat cover",
      "2.1\" slim storage profile slides under most standard sofas",
    ],
    usableSurface: "35.4\" × 26.8\" (90 × 68 cm)",
    storageProfile: "2.1\" thick · Under-couch friendly",
    priceRange: "$79 – $99",
    queryUS: "ALL4JIG 1500 piece wooden puzzle board with drawers and cover",
    queryES: "tablero puzzle 1500 piezas madera con cajones y cubierta",
    ctaLabel: "Check Price on Amazon",
  },
  "rotating-lazy-susan-boards": {
    id: "pbf-rotating-lazy-susan",
    badge: "Best 360° Lazy Susan Spin",
    title: "Playboda 1,500-Piece Rotating Puzzle Board with Lazy Susan & 4 Drawers",
    subtitle:
      "Smooth aluminum ball-bearing ring lets you spin large puzzles effortlessly without stretching across the dining table.",
    features: [
      "34.2\" × 25.2\" smooth ABS & hardwood-style low-friction top",
      "360° Lazy Susan turntable base with low-profile silicone feet",
      "4 secure pull-out sorting drawers + snap-on protective cover",
    ],
    usableSurface: "34.2\" × 25.2\" (87 × 64 cm)",
    storageProfile: "2.3\" thick · Lightweight 9.8 lbs",
    priceRange: "$74 – $95",
    queryUS: "Playboda rotating lazy susan puzzle board 1500 piece with drawers",
    queryES: "tablero puzzle giratorio 1500 piezas con cajones y tapa",
    ctaLabel: "Check Rotating Board on Amazon",
  },
  "tilting-tables-and-easels": {
    id: "pbf-tilting-table",
    badge: "Best Ergonomic Neck & Back Relief",
    title: "BeckO US Tilting Puzzle Table with Folding Legs & Flocked Suede Top",
    subtitle:
      "Adjusts from 0° flat to 30° incline with high-friction micro-suede felt that holds cardboard pieces steady while relieving neck strain.",
    features: [
      "35.4\" × 25.6\" anti-slip flannelette work surface for 1,500-pc jigsaws",
      "5-stage angle tilt bracket + height-adjustable folding legs (29\"–37\")",
      "Includes felt protective cover sheet and 4 sorting drawers",
    ],
    usableSurface: "35.4\" × 25.6\" (90 × 65 cm)",
    storageProfile: "3.9\" folded · Under-bed or wall lean",
    priceRange: "$139 – $179",
    queryUS: "Becko US tilting puzzle table folding legs 1500 piece",
    queryES: "mesa puzzle inclinable patas plegables 1500 piezas",
    ctaLabel: "Check Tilting Table on Amazon",
  },
  "drawer-boards-and-sorting-space": {
    id: "pbf-6drawer-sorting",
    badge: "Best High-Capacity Sorting",
    title: "Lavievert 1,500-Piece Pinewood Puzzle Board with 6 Sorting Drawers",
    subtitle:
      "Six deep felt-lined drawers eliminate dining-table sprawl by organizing edge pieces and 5 color zones directly under the board.",
    features: [
      "35.4\" × 26.8\" open-front sweep edge + 3 raised containment lips",
      "6 spring-latch drawers prevent accidental spills during transport",
      "Includes translucent protective cover to pause mid-project",
    ],
    usableSurface: "35.4\" × 26.8\" (90 × 68 cm)",
    storageProfile: "1.95\" slim height · Under-sofa ready",
    priceRange: "$84 – $109",
    queryUS: "Lavievert 1500 piece puzzle board 6 drawers cover",
    queryES: "Lavievert tablero puzzle 1500 piezas 6 cajones cubierta",
    ctaLabel: "Check 6-Drawer Board on Amazon",
  },
  "under-couch-and-tight-storage": {
    id: "pbf-slim-under-couch",
    badge: "Best Ultra-Slim Under-Couch Fit",
    title: "Tektalk 1,500-Piece Slim Under-Couch Puzzle Board with Hard Cover",
    subtitle:
      "At just 1.65\" total thickness with cover installed, it glides effortlessly beneath low-profile modern sectionals and platform beds.",
    features: [
      "1.65\" ultra-slim total height clears tight 2\"+ sofa skirts",
      "35.0\" × 26.0\" non-slip flannelette surface + rigid TPU/PP lid",
      "Magnetic side drawer locks stay shut while sliding under furniture",
    ],
    usableSurface: "35.0\" × 26.0\" (89 × 66 cm)",
    storageProfile: "1.65\" ultra-slim · Low-sofa certified",
    priceRange: "$69 – $89",
    queryUS: "Tektalk slim puzzle board with drawers and cover 1500 piece",
    queryES: "tablero puzzle ultradelgado con tapa guardar debajo sofa",
    ctaLabel: "Check Slim Board on Amazon",
  },
  "roll-up-mats-and-portapuzzles": {
    id: "pbf-neoprene-rollup",
    badge: "Best Wrinkle-Free Roll-Up Mat",
    title: "Neoprene Non-Slip Jigsaw Puzzle Roll-Up Mat with Foam Core Tube",
    subtitle:
      "Smooth jersey-topped neoprene lays flat immediately with zero felt creases, paired with a wide foam-core cylinder that prevents piece bending.",
    features: [
      "46\" × 26\" large footprint fits 1,000, 1,500, and most 2,000-pc puzzles",
      "3.5\" wide foam roller prevents tab separation and cardboard curl",
      "Includes 4 color-coded sorting trays, Velcro straps, and carry bag",
    ],
    usableSurface: "46.0\" × 26.0\" (117 × 66 cm)",
    storageProfile: "4.5\" rolled cylinder · Closet / RV ready",
    priceRange: "$34 – $46",
    queryUS: "neoprene jigsaw puzzle roll up mat foam tube 2000 piece",
    queryES: "tapete enrollable puzzle neopreno tubo espuma 2000 piezas",
    ctaLabel: "Check Neoprene Mat on Amazon",
  },
  "covers-cat-proofing-and-lighting": {
    id: "pbf-cat-proof-cover",
    badge: "Best Cat-Proof Hard Shield",
    title: "Jumbl 1,500-Piece Puzzle Board with Rigid Cat-Proof Cover & Drawers",
    subtitle:
      "Heavy-duty clear rigid shield resists paw weight and curious cats while letting you reclaim your dining table in 10 seconds.",
    features: [
      "Rigid scratch-resistant transparent lid supports accidental pet weight",
      "34.5\" × 26.5\" smooth lacquered hardwood play surface",
      "6 deep drawers with magnetic catches lock loose pieces safely away",
    ],
    usableSurface: "34.5\" × 26.5\" (88 × 67 cm)",
    storageProfile: "2.2\" thick · Pet & toddler safe",
    priceRange: "$89 – $119",
    queryUS: "Jumbl 1500 piece puzzle board with hard cover drawers",
    queryES: "tablero puzzle con tapa rigida protector gatos 1500 piezas",
    ctaLabel: "Check Cat-Proof Board on Amazon",
  },
  "materials-surfaces-and-build": {
    id: "pbf-smooth-bamboo",
    badge: "Best Smooth-Slide Bamboo Surface",
    title: "Bits and Pieces Smooth-Slide Natural Bamboo Puzzle Plateau (1,500 pc)",
    subtitle:
      "Satin-finished bamboo lets you glide multi-piece assembled clusters smoothly across the board without catching cardboard corners.",
    features: [
      "35\" × 26\" low-friction lacquered bamboo surface for effortless sliding",
      "3-sided raised retaining rim + 1 open sweep-off edge for completed puzzles",
      "4 reinforced hardwood drawers with finger-groove pulls",
    ],
    usableSurface: "35.0\" × 26.0\" (89 × 66 cm)",
    storageProfile: "2.0\" thick · Warp-resistant bamboo",
    priceRange: "$85 – $110",
    queryUS: "Bits and Pieces wooden puzzle plateau 1500 piece drawers",
    queryES: "tablero puzzle bambu liso 1500 piezas cajones",
    ctaLabel: "Check Bamboo Board on Amazon",
  },
  "brand-and-head-to-head-comparisons": {
    id: "pbf-jigboard-pro",
    badge: "Best Modular Lightweight Classic",
    title: "Jigthings Jigboard 1500 Ultra-Rigid Baize-Lined Puzzle Board",
    subtitle:
      "Green baize wool-blend surface holds pieces securely during transport while keeping board weight lower than heavy drawer tables.",
    features: [
      "36\" × 26\" inner workspace accommodates wide European & US 1,500 cuts",
      "Classic British baize lining grips pieces gently without snagging",
      "Ultra-thin 0.9\" edge profile stores vertically or under any sofa",
    ],
    usableSurface: "36.0\" × 26.0\" (91 × 66 cm)",
    storageProfile: "0.9\" ultra-thin · Zero drawer bulk",
    priceRange: "$79 – $99",
    queryUS: "Jigthings Jigboard 1500 puzzle board",
    queryES: "tablero puzzle ligero fieltro 1500 piezas",
    ctaLabel: "Check Jigboard on Amazon",
  },
  "budget-tiers-and-user-setups": {
    id: "pbf-lightweight-abs",
    badge: "Best Lightweight Board Under 8 lbs",
    title: "Playboda Lightweight ABS Plastic Puzzle Board with Drawers (Under 8 lbs)",
    subtitle:
      "Engineered for seniors, arthritis comfort, and easy solo lifting—half the weight of solid pine boards with built-in carrying handle.",
    features: [
      "Weighs under 7.5 lbs so anyone can lift and stash it under a couch",
      "Waterproof wipe-clean ABS surface resists coffee spills and warping",
      "4 sliding sorting drawers + clear dust cover included",
    ],
    usableSurface: "30.3\" × 22.4\" (77 × 57 cm)",
    storageProfile: "1.6\" ultra-light · Senior friendly",
    priceRange: "$49 – $64",
    queryUS: "Playboda plastic lightweight puzzle board with drawers cover",
    queryES: "tablero puzzle plastico ligero con cajones y tapa",
    ctaLabel: "Check Lightweight Board on Amazon",
  },
};

export function getClusterAmazonProduct(clusterId: string): AmazonProductRecommendation {
  return (
    CLUSTER_AMAZON_CATALOG[clusterId] ||
    CLUSTER_AMAZON_CATALOG["board-size-by-puzzle-dimensions"]
  );
}
