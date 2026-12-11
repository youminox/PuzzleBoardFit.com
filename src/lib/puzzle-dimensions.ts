export interface PuzzleBrandPreset {
  id: string;
  brand: string;
  pieceCount: number;
  label: string;
  widthIn: number;
  heightIn: number;
  orientation: "Landscape" | "Panoramic" | "Square" | "Round";
  pieceStyle: string;
  fitTrapNote: string;
}

export const PUZZLE_BRAND_PRESETS: PuzzleBrandPreset[] = [
  {
    id: "ravensburger-500",
    brand: "Ravensburger",
    pieceCount: 500,
    label: "Ravensburger 500 pc (19.5\" × 14.25\")",
    widthIn: 19.5,
    heightIn: 14.25,
    orientation: "Landscape",
    pieceStyle: "Softclick grid-cut thick blueboard",
    fitTrapNote: "Fits easily on compact 24\" × 18\" coffee-table boards with room for loose edge sorting.",
  },
  {
    id: "ravensburger-1000",
    brand: "Ravensburger",
    pieceCount: 1000,
    label: "Ravensburger 1,000 pc (27.5\" × 19.7\")",
    widthIn: 27.5,
    heightIn: 19.7,
    orientation: "Landscape",
    pieceStyle: "European 70 × 50 cm grid cut",
    fitTrapNote: "Fits virtually all standard 30\" × 22\" 1,000-piece boards with ~1.25\" perimeter clearance.",
  },
  {
    id: "white-mountain-1000",
    brand: "White Mountain",
    pieceCount: 1000,
    label: "White Mountain 1,000 pc (30\" × 24\")",
    widthIn: 30.0,
    heightIn: 24.0,
    orientation: "Landscape",
    pieceStyle: "Oversized thick American pieces",
    fitTrapNote: "TRAP: Too tall (24\") for standard 30\" × 22\" 1,000-piece boards—requires a 1,500-piece board (min 32\" × 25\" inner).",
  },
  {
    id: "buffalo-1000",
    brand: "Buffalo Games",
    pieceCount: 1000,
    label: "Buffalo Games 1,000 pc (26.75\" × 19.75\")",
    widthIn: 26.75,
    heightIn: 19.75,
    orientation: "Landscape",
    pieceStyle: "Precision-snap glossy cardboard",
    fitTrapNote: "Compact footprint works on 30\" × 22\" boards; glossy finish benefits from low-glare CRI 95+ lighting.",
  },
  {
    id: "springbok-1000",
    brand: "Springbok",
    pieceCount: 1000,
    label: "Springbok 1,000 pc (30\" × 24\")",
    widthIn: 30.0,
    heightIn: 24.0,
    orientation: "Landscape",
    pieceStyle: "Random-cut extra-thick interlocking",
    fitTrapNote: "Matches White Mountain's oversized 30\" × 24\" footprint; skip narrow 22\"-deep 1,000-piece boards.",
  },
  {
    id: "cobble-hill-1000",
    brand: "Cobble Hill",
    pieceCount: 1000,
    label: "Cobble Hill 1,000 pc (26.6\" × 19.25\")",
    widthIn: 26.6,
    heightIn: 19.25,
    orientation: "Landscape",
    pieceStyle: "Random-cut linen finish",
    fitTrapNote: "Linen texture grips well on angled tilting easels up to 30° without piece slide.",
  },
  {
    id: "galison-1000-panoramic",
    brand: "Galison / Ravensburger",
    pieceCount: 1000,
    label: "1,000 pc Panoramic (38.5\" × 13\")",
    widthIn: 38.5,
    heightIn: 13.0,
    orientation: "Panoramic",
    pieceStyle: "Ultra-wide panoramic cut",
    fitTrapNote: "TRAP: Exceeds the width of standard 35\" 1,500-piece boards—requires a 2,000-piece board (40\"+ wide) or panoramic roll-up mat.",
  },
  {
    id: "ravensburger-1500",
    brand: "Ravensburger",
    pieceCount: 1500,
    label: "Ravensburger 1,500 pc (31.5\" × 23.5\")",
    widthIn: 31.5,
    heightIn: 23.5,
    orientation: "Landscape",
    pieceStyle: "80 × 60 cm European precision cut",
    fitTrapNote: "Fits cleanly on 35\" × 26\" boards with 3.5\" horizontal and 2.5\" vertical breathing room.",
  },
  {
    id: "buffalo-1500",
    brand: "Buffalo Games",
    pieceCount: 1500,
    label: "Buffalo Games 1,500 pc (38.5\" × 26.5\")",
    widthIn: 38.5,
    heightIn: 26.5,
    orientation: "Landscape",
    pieceStyle: "Large-format American 1,500 cut",
    fitTrapNote: "CRITICAL TRAP: 7\" wider and 3\" taller than Ravensburger 1,500! Fails on 35\" × 26\" boards—requires a 40\" × 28\" (2,000-piece) board.",
  },
  {
    id: "educa-1500",
    brand: "Educa / Clementoni",
    pieceCount: 1500,
    label: "Educa / Clementoni 1,500 pc (33.5\" × 23.6\")",
    widthIn: 33.5,
    heightIn: 23.6,
    orientation: "Landscape",
    pieceStyle: "85 × 60 cm European cut",
    fitTrapNote: "Needs at least 34.5\" inner width—verify inner lip-to-lip span rather than outer wood frame size.",
  },
  {
    id: "ravensburger-2000",
    brand: "Ravensburger",
    pieceCount: 2000,
    label: "Ravensburger 2,000 pc (38.5\" × 29.5\")",
    widthIn: 38.5,
    heightIn: 29.5,
    orientation: "Landscape",
    pieceStyle: "98 × 75 cm European cut",
    fitTrapNote: "Needs a true 41\" × 31\" inner surface; many budget '2,000-piece' boards stop at 28\" depth and clip 1.5\" off the edge.",
  },
  {
    id: "buffalo-2000",
    brand: "Buffalo Games",
    pieceCount: 2000,
    label: "Buffalo Games 2,000 pc (38.5\" × 26.5\")",
    widthIn: 38.5,
    heightIn: 26.5,
    orientation: "Landscape",
    pieceStyle: "Same footprint as Buffalo 1,500 (smaller pieces)",
    fitTrapNote: "Fits 40\" × 28\" boards comfortably, unlike taller 29.5\" European 2,000-piece cuts.",
  },
  {
    id: "ravensburger-3000",
    brand: "Ravensburger",
    pieceCount: 3000,
    label: "Ravensburger 3,000 pc (47.5\" × 31.5\")",
    widthIn: 47.5,
    heightIn: 31.5,
    orientation: "Landscape",
    pieceStyle: "121 × 80 cm collector format",
    fitTrapNote: "Exceeds almost all portable drawer boards; use a 50\" × 34\" neoprene roll-up mat, modular dual-board setup, or dedicated folding table.",
  },
];

export interface SortingReserveOption {
  id: "drawers" | "compact-rim" | "generous-flat";
  label: string;
  extraWidthIn: number;
  extraHeightIn: number;
  description: string;
}

export const SORTING_RESERVE_OPTIONS: SortingReserveOption[] = [
  {
    id: "drawers",
    label: "Drawers or Stackable Trays (+1.5\" margin)",
    extraWidthIn: 1.5,
    extraHeightIn: 1.5,
    description: "Keep the main board compact by sorting sky, edges, and color groups inside 4–6 slide-out drawers or side trays.",
  },
  {
    id: "compact-rim",
    label: "Light Open-Border Sorting (+4.5\" W / +3.0\" H)",
    extraWidthIn: 4.5,
    extraHeightIn: 3.0,
    description: "Leaves a tidy 2\"+ gutter around the assembled frame for active edge pieces and small clusters.",
  },
  {
    id: "generous-flat",
    label: "Full Flat Sorting Zone (+8.5\" W / +5.5\" H)",
    extraWidthIn: 8.5,
    extraHeightIn: 5.5,
    description: "Best for puzzlers who prefer laying hundreds of pieces face-up right beside the border without drawers.",
  },
];

export interface StorageLocationOption {
  id: "low-couch" | "standard-couch" | "under-bed" | "vertical-closet" | "roll-travel" | "dedicated-table";
  label: string;
  maxHeightIn: number;
  recommendedFormat: string;
  warning: string;
}

export const STORAGE_LOCATION_OPTIONS: StorageLocationOption[] = [
  {
    id: "low-couch",
    label: "Under Low-Clearance Couch (≤ 2.25\" height)",
    maxHeightIn: 2.25,
    recommendedFormat: "Ultra-Slim ABS/Hardwood Drawer Board or Zippered Portapuzzle",
    warning: "Skip tall Lazy Susan rings (2.4\"–3.2\" total height) and folding-leg tables—they snag low sofa skirts.",
  },
  {
    id: "standard-couch",
    label: "Under Standard Sofa (2.5\" – 3.75\" height)",
    maxHeightIn: 3.75,
    recommendedFormat: "6-Drawer Wood/Bamboo Board with Rigid Translucent Cover (or Slim Rotating Board)",
    warning: "Measure both the sofa frame skirt AND center support leg spacing before choosing a 35\"+ board.",
  },
  {
    id: "under-bed",
    label: "Under Bed (4.0\" – 6.5\" height)",
    maxHeightIn: 6.0,
    recommendedFormat: "Oversized 1,500–2,000 pc Drawer Board or Fold-Flat Tilting Table",
    warning: "Use a locking hard cover or zippered portfolio so dust bunnies and stray feet never scatter pieces.",
  },
  {
    id: "vertical-closet",
    label: "Vertical Behind Door / Inside Closet",
    maxHeightIn: 2.0,
    recommendedFormat: "Zippered Foam-Press Portapuzzle Portfolio",
    warning: "Never stand a smooth wood drawer board vertically—loose pieces will avalanche inside the rim.",
  },
  {
    id: "roll-travel",
    label: "Closet Shelf / RV / Travel Bag",
    maxHeightIn: 5.5,
    recommendedFormat: "Neoprene Roll-Up Mat with 3.5\"+ Rigid Foam Core Tube",
    warning: "Avoid skinny < 2\" inflatable tubes that bend or unhook thick Ravensburger/Springbok cardboard tabs.",
  },
  {
    id: "dedicated-table",
    label: "Dedicated Corner / Folding-Leg Table",
    maxHeightIn: 32.0,
    recommendedFormat: "Height-Adjustable Tilting Puzzle Table or Large 360° Lazy Susan Station",
    warning: "Check knee clearance and confirm surface suede friction if tilting beyond 25°.",
  },
];

export function inToCm(inches: number): string {
  return (inches * 2.54).toFixed(1);
}
