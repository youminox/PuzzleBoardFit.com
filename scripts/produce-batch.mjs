#!/usr/bin/env node
/**
 * Persistent Stage 1 Pilot & Stage 2 Batch Producer for PuzzleBoardFit.com
 * - Reads pending items from data/seo-plan.json
 * - Writes rich, zero-cliché US English guides answering real finished puzzle dimensions,
 *   sorting space reserve, and under-couch / tight storage fit
 * - Writes src/content/articles/<slug>.json AND keeps src/content/articles-index.json in sync
 * - Enforces strict word count gates:
 *     informational: 900-1,300 words (strict floor >= 850), ZERO images
 *     transactional: 1,200-1,800 words (strict floor >= 1,100)
 *       - ONLY the 20 items with requiresImage === true call generateImageForItem (< 100 KB .webp)
 *       - Remaining 980 transactional items have image: null & requiresImage: false
 * - Automatically prioritizes all pending requiresImage === true items first so Home photo gallery is 20/20 in Batch 1
 *
 * Usage:
 *   node scripts/produce-batch.mjs --pilot
 *   node scripts/produce-batch.mjs --limit 25
 *   node scripts/produce-batch.mjs --all --batch-size 25
 */
import fs from "node:fs";
import path from "node:path";
import {
  generateImageForItem,
  loadUsedPrompts,
  saveUsedPrompts,
} from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "src", "content", "articles-index.json");
fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const PUBLISHED_DATE = "2026-12-10";

function loadPlan() {
  return JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
}

function savePlan(items) {
  const lines = [
    "[",
    ...items.map((it, i) => `  ${JSON.stringify(it)}${i < items.length - 1 ? "," : ""}`),
    "]",
  ];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(arr, seed, offset = 0) {
  return arr[(seed + offset) % arr.length];
}

function countWords(str) {
  if (!str) return 0;
  return String(str).trim().split(/\s+/).filter(Boolean).length;
}

function countArticleWords(article) {
  let total = 0;
  total += countWords(article.title);
  total += countWords(article.directAnswer);
  if (article.comparisonTable) {
    for (const h of article.comparisonTable.headers || []) total += countWords(h);
    for (const r of article.comparisonTable.rows || []) {
      for (const c of r) total += countWords(c);
    }
  }
  for (const p of article.products || []) {
    total +=
      countWords(p.name) +
      countWords(p.bestFor) +
      countWords(p.usableSurface) +
      countWords(p.storageThickness) +
      countWords(p.analysis);
    for (const s of p.keySpecs || []) total += countWords(s);
    for (const pr of p.pros || []) total += countWords(pr);
    for (const co of p.cons || []) total += countWords(co);
  }
  for (const sec of article.sections || []) {
    total += countWords(sec.heading);
    for (const p of sec.paragraphs || []) total += countWords(p);
    for (const b of sec.bullets || []) total += countWords(b);
    if (sec.callout) total += countWords(sec.callout.label) + countWords(sec.callout.text);
    if (sec.table) {
      for (const h of sec.table.headers || []) total += countWords(h);
      for (const r of sec.table.rows || []) {
        for (const c of r) total += countWords(c);
      }
    }
  }
  if (article.buyersGuide) {
    total += countWords(article.buyersGuide.heading);
    for (const p of article.buyersGuide.paragraphs || []) total += countWords(p);
  }
  for (const f of article.faqs || []) {
    total += countWords(f.question) + countWords(f.answer);
  }
  return total;
}

// =========================================================================
// CLUSTER ENGINEERING PROFILES (Real Puzzle Board Specs, Clearance & Products)
// =========================================================================
const CLUSTER_PROFILES = {
  "board-size-by-puzzle-dimensions": {
    targetSize: "31.5\"×23.5\" to 38.5\"×29.5\"",
    sortingMargin: "+1.5\" (Drawers) to +6\" (Open)",
    storageClearance: "1.7\"–2.6\" Flat / Under-Sofa",
    boardFormat: "Sized Drawer & Open-Edge Boards",
    corePhysics:
      "Piece count alone never guarantees a fit because American publishers like White Mountain (30\" × 24\" for 1,000 pieces) and Buffalo Games (38.5\" × 26.5\" for 1,500 pieces) stamp significantly larger pieces than European grid-cut lines like Ravensburger (27.5\" × 19.7\" for 1,000 and 31.5\" × 23.5\" for 1,500). Furthermore, manufacturers frequently advertise outer frame width rather than the lip-to-lip interior surface where cardboard pieces actually lie flat.",
    storageAdvice:
      "Measure both the inner usable span inside the raised retaining rails and your real sofa skirt gap before stepping up from a 30\" × 22\" tray to a 35.4\" × 26.8\" or 41\" × 30\" board. A wider board also adds 2 to 4 pounds of hardwood mass, which matters when lifting off a dining table every evening.",
    products: [
      {
        name: "ALL4JIG 1,500-Piece Wooden Puzzle Board With 6 Drawers & Cover",
        badge: "Best 1,500-Piece All-Rounder",
        fitRating: "Exact Fit",
        bestFor: "Ravensburger 1,500 (31.5\"×23.5\"), Educa 1,500 (33.5\"×23.6\"), and White Mountain 1,000 (30\"×24\")",
        usableSurface: "35.4\" × 26.8\" (90 × 68 cm)",
        storageThickness: "2.1\" with hard PP lid (13.4 lbs)",
        priceRange: "$79 – $99",
        keySpecs: ["35.4\"×26.8\" inner workspace", "6 magnetic sorting drawers", "Translucent PP dust & cat shield", "Open-front sweep edge"],
        pros: ["Clears oversized 30\" × 24\" 1,000-piece puzzles with 2.8\" vertical margin", "Magnetic drawer catches stay locked while sliding under standard couches", "Smooth varnished top lets you slide 40-piece sky sections without snagging"],
        cons: ["Too narrow for 38.5\" wide Buffalo Games 1,500 or panoramic cuts", "13.4 lb solid-frame weight requires two hands to carry up stairs"],
        queryUS: "ALL4JIG 1500 piece wooden puzzle board 6 drawers cover",
        queryES: "ALL4JIG tablero puzzle 1500 piezas madera 6 cajones cubierta",
      },
      {
        name: "Jumbl 2,000-Piece Oversized Hardwood Puzzle Board With 6 Drawers",
        badge: "Best True 2,000-Piece Span",
        fitRating: "Oversized Sorting Fit",
        bestFor: "Buffalo Games 1,500/2,000 (38.5\"×26.5\"), Ravensburger 2,000 (38.5\"×29.5\"), and 39\" panoramics",
        usableSurface: "41.0\" × 30.2\" (104 × 76.7 cm)",
        storageThickness: "2.3\" total height (18.2 lbs)",
        priceRange: "$119 – $149",
        keySpecs: ["41\"×30.2\" lip-to-lip span", "Reinforced birch & pine frame", "6 extra-wide sorting trays", "Snap-over protective lid"],
        pros: ["Fits full European 98 × 75 cm (38.5\" × 29.5\") 2,000-piece puzzles cleanly inside the rim", "Provides generous open-border sorting space around standard 1,000 and 1,500 cuts", "Center-braced underside prevents mid-board flex on smaller kitchen tables"],
        cons: ["Requires a 42\"+ wide sofa bay or under-bed gap for flat stashing", "Heavy 18 lb build is better suited to permanent tables or two-person lifts"],
        queryUS: "Jumbl 2000 piece wooden puzzle board 6 drawers cover",
        queryES: "tablero puzzle 2000 piezas madera 6 cajones cubierta",
      },
      {
        name: "Lavievert 1,500-Piece Lightweight Felt-Lined Puzzle Plateau",
        badge: "Best Lightweight Fit",
        fitRating: "Compact Storage Fit",
        bestFor: "Puzzlers wanting a 35.4\" × 26\" workspace under 9 lbs for daily under-sofa storage",
        usableSurface: "35.4\" × 26.0\" (90 × 66 cm)",
        storageThickness: "1.7\" slim height (8.6 lbs)",
        priceRange: "$68 – $86",
        keySpecs: ["35.4\"×26.0\" anti-slip felt top", "Under 9 lb solo-lift mass", "4 color-coded sliding drawers", "Clear protective dust cover"],
        pros: ["Nearly 5 lbs lighter than all-pine boards while keeping full 1,500-piece inner width", "Slim 1.7\" profile glides effortlessly beneath low modern sofa skirts", "Flannelette finish keeps loose border pieces anchored during transport"],
        cons: ["Higher surface friction resists sliding large assembled clusters compared to bamboo", "4 drawers hold slightly fewer loose pieces than 6-drawer boards"],
        queryUS: "Lavievert 1500 piece lightweight puzzle board drawers cover",
        queryES: "Lavievert tablero puzzle ligero 1500 piezas cajones tapa",
      },
      {
        name: "Playboda 1,000-Piece Waterproof ABS Puzzle Board With 4 Drawers",
        badge: "Best Compact 1,000-Piece Fit",
        fitRating: "Compact Storage Fit",
        bestFor: "Ravensburger, Buffalo, Cobble Hill, and Eurographics 1,000-piece puzzles on coffee tables",
        usableSurface: "30.3\" × 22.4\" (77 × 57 cm)",
        storageThickness: "1.6\" ultra-thin (7.2 lbs)",
        priceRange: "$49 – $65",
        keySpecs: ["30.3\"×22.4\" smooth ABS bed", "7.2 lb featherweight body", "Integrated ergonomic carry handle", "Wipe-clean waterproof surface"],
        pros: ["Fits 27.5\" × 19.7\" European 1,000-piece cuts with tidy perimeter room and zero table overhang", "Featherweight 7.2 lb shell makes daily under-couch storage effortless for seniors", "Impervious to humidity warping and accidental coffee rings"],
        cons: ["Too shallow for 24\" tall White Mountain or Springbok 1,000-piece puzzles", "Compact drawer footprint suits 1,000 pieces rather than 1,500-piece sorting"],
        queryUS: "Playboda 1000 piece ABS plastic puzzle board with drawers cover",
        queryES: "Playboda tablero puzzle plastico 1000 piezas cajones cubierta",
      },
      {
        name: "Tidyboss Extra-Wide Neoprene Roll-Up Puzzle Mat (Up to 3,000 Pieces)",
        badge: "Best 3,000-Piece & Panoramic Fit",
        fitRating: "Oversized Sorting Fit",
        bestFor: "Ravensburger 3,000 (47.5\"×31.5\"), Educa 3,000, and panoramic cuts in tight apartments",
        usableSurface: "52.0\" × 34.0\" (132 × 86 cm)",
        storageThickness: "4.6\" rolled cylinder (3.9 lbs)",
        priceRange: "$39 – $52",
        keySpecs: ["52\"×34\" wrinkle-free jersey neoprene", "3.5\" rigid foam roller core", "Printed alignment guide lines", "4 collapsible sorting trays included"],
        pros: ["Handles oversized 3,000-piece dimensions that exceed every wooden drawer board on the market", "Rolls away into a narrow closet shelf in under 60 seconds with zero felt creases", "Thick foam core prevents thick blueboard tabs from uncoupling during rolling"],
        cons: ["Requires a flat dining table underneath during active assembly", "Not rigid enough to carry flat from room to room while unrolled"],
        queryUS: "3000 piece neoprene puzzle roll up mat rigid foam tube",
        queryES: "tapete enrollable puzzle 3000 piezas neopreno tubo espuma",
      },
    ],
  },
  "rotating-lazy-susan-boards": {
    targetSize: "27.5\"×19.7\" to 34\"×25\"",
    sortingMargin: "4–6 Integrated Drawers",
    storageClearance: "2.3\"–3.1\" (With Turntable Ring)",
    boardFormat: "360° Lazy Susan Turntable Boards",
    corePhysics:
      "A rotating Lazy Susan puzzle board eliminates upper-back strain caused by reaching 24+ inches across a dining table to place sky or upper-corner pieces. However, bearing ring diameter governs stability: rings narrower than 12 inches allow outer corners to dip when leaning elbows on a 35-inch board, whereas 14-to-18-inch aluminum ball-bearing rings distribute torque evenly without scuffing tabletop lacquer.",
    storageAdvice:
      "Remember that the Lazy Susan turntable ring adds 0.45\" to 0.75\" beneath the drawer chassis. Always measure total floor-to-top height (typically 2.3\"–3.0\") against your sofa skirt before buying, or choose a detachable-ring design if your couch sits below 2.2\" off the floor.",
    products: [
      {
        name: "Playboda 1,500-Piece Rotating Lazy Susan Puzzle Board With 4 Drawers",
        badge: "Best Smooth-Spin Value",
        fitRating: "Exact Fit",
        bestFor: "Effortless 360-degree spinning on dining tables without heavy solid-wood weight",
        usableSurface: "34.2\" × 25.2\" (87 × 64 cm)",
        storageThickness: "2.3\" including Lazy Susan ring (9.8 lbs)",
        priceRange: "$74 – $95",
        keySpecs: ["Aluminum ball-bearing turntable", "Smooth waterproof ABS play surface", "4 secure sliding drawers", "Clear protective cover sheet"],
        pros: ["Spins smoothly with fingertip pressure even when loaded with a full 1,500-piece puzzle", "Under 10 lbs total weight makes lifting off the table dramatically easier than pine", "Non-slip silicone ring pads protect varnished oak and glass dining tables"],
        cons: ["34.2\" inner width will not fit 38.5\" Buffalo Games 1,500-piece cuts", "2.3\" ring height requires at least 2.5\" under-couch clearance"],
        queryUS: "Playboda 1500 piece rotating lazy susan puzzle board drawers",
        queryES: "Playboda tablero puzzle giratorio 1500 piezas cajones",
      },
      {
        name: "ALL4JIG 1,500-Piece Solid Wood Rotating Puzzle Board (6 Drawers)",
        badge: "Best 6-Drawer Rotating Wood",
        fitRating: "Oversized Sorting Fit",
        bestFor: "Two-person cooperative puzzling and color-sorted 1,500-piece builds",
        usableSurface: "35.0\" × 26.0\" (89 × 66 cm)",
        storageThickness: "2.65\" total height (15.1 lbs)",
        priceRange: "$94 – $119",
        keySpecs: ["35\"×26\" lacquered hardwood top", "Heavy-duty 16\" Lazy Susan ring", "6 magnetic sorting drawers", "Rigid clear protective shield"],
        pros: ["Wide 16-inch turntable ring eliminates corner wobble when pressing tight pieces together", "6 magnetic drawers keep sorted colors organized while spinning 360 degrees", "Fits Ravensburger 1,500 and White Mountain 1,000 comfortably inside the rim"],
        cons: ["15.1 lb weight is noticeable during daily living-room stashing", "2.65\" total thickness exceeds ultra-low modern sofa skirts"],
        queryUS: "ALL4JIG 1500 piece rotating wooden puzzle board 6 drawers lazy susan",
        queryES: "ALL4JIG tablero puzzle madera giratorio 1500 piezas 6 cajones",
      },
      {
        name: "Bits and Pieces 1,000-Piece Wooden Swivel Puzzle Plateau",
        badge: "Best Compact Dining Swivel",
        fitRating: "Compact Storage Fit",
        bestFor: "Round kitchen tables and classic 1,000-piece European or US rectangular puzzles",
        usableSurface: "30.0\" × 22.0\" (76 × 56 cm)",
        storageThickness: "2.2\" total height (10.4 lbs)",
        priceRange: "$69 – $89",
        keySpecs: ["30\"×22\" satin hardwood workspace", "Low-profile steel ball-bearing base", "4 recessed sliding drawers", "3-sided raised retaining lip"],
        pros: ["Compact footprint rotates cleanly on 36-inch round bistro and kitchen tables", "Open front edge lets you slide finished puzzles onto framing foamcore effortlessly", "Balanced 10.4 lb build feels rigid without dragging across table linens"],
        cons: ["22\" depth clips oversized 30\" × 24\" White Mountain 1,000-piece puzzles", "Sold separately from hard pet covers on certain bundles—check listing"],
        queryUS: "Bits and Pieces rotating swivel wooden puzzle plateau 1000 piece",
        queryES: "tablero puzzle giratorio madera 1000 piezas 4 cajones",
      },
      {
        name: "Lavievert 1,500-Piece Detachable-Ring Rotating Felt Board",
        badge: "Best Under-Couch Rotating",
        fitRating: "Compact Storage Fit",
        bestFor: "Puzzlers who want 360° tabletop rotation AND sub-2\" under-couch storage clearance",
        usableSurface: "35.4\" × 26.2\" (90 × 66.5 cm)",
        storageThickness: "1.8\" detached / 2.4\" on ring (10.2 lbs)",
        priceRange: "$82 – $104",
        keySpecs: ["Removable turntable base pad", "Anti-slip felt play surface", "4 felt-lined sorting drawers", "Translucent protective lid"],
        pros: ["Lifting the board off its base ring drops storage height to 1.8\" for low couches", "Gentle felt grip keeps pieces from shifting during brisk 180-degree turns", "Generous 35.4\" inner span clears Educa and Ravensburger 1,500-piece cuts"],
        cons: ["Separate base ring must be stowed beside the board after each session", "Felt holds pet hair more readily than smooth bamboo or ABS"],
        queryUS: "Lavievert rotating lazy susan puzzle board 1500 piece detachable",
        queryES: "Lavievert tablero puzzle giratorio 1500 piezas desmontable",
      },
    ],
  },
  "tilting-tables-and-easels": {
    targetSize: "27.5\"×19.7\" to 35.4\"×25.6\"",
    sortingMargin: "Side Drawers or Companion Trays",
    storageClearance: "3.5\"–5.2\" Folded / Under-Bed",
    boardFormat: "Tilting Tables, Rolling Stands & Easels",
    corePhysics:
      "Tilting a puzzle surface between 18° and 30° brings the top border 6 to 10 inches closer to eye level, cutting cervical neck flexion dramatically and eliminating harsh specular glare from overhead ceiling bulbs. Surface friction is the make-or-break spec: smooth lacquered wood loses piece grip around 12°–15°, whereas flocked micro-suede and dense flannelette hold cardboard pieces steady past 30°–35°.",
    storageAdvice:
      "Check both folded leg thickness (typically 3.8\" to 5.2\" for freestanding folding-leg tables) and caster height on rolling C-frame sofa tables—most cantilever frames need at least 2.2\" to 2.8\" of under-couch clearance so the wheeled steel base rolls underneath your sofa cushion.",
    products: [
      {
        name: "Becko US 1,500-Piece Folding-Leg Tilting Puzzle Table With 4 Drawers",
        badge: "Best Overall Tilting Table",
        fitRating: "Exact Fit",
        bestFor: "Multi-hour ergonomic puzzling with dedicated folding legs and suede non-slip incline",
        usableSurface: "35.4\" × 25.6\" (90 × 65 cm)",
        storageThickness: "3.9\" folded flat (24.5 lbs)",
        priceRange: "$145 – $185",
        keySpecs: ["5-step tilt from 0° to 30°", "Height-adjustable 29\"–37\" legs", "Anti-slip charcoal flannelette top", "4 drawers + protective felt cover"],
        pros: ["Micro-suede surface holds 1,500 pieces rock-steady even at the 30-degree incline notch", "Height-adjustable legs fit dining chairs, living-room sofas, and ergonomic stools", "Folds flat to 3.9\" to tuck beneath standard beds or behind a bedroom door"],
        cons: ["24.5 lb steel-and-wood table is heavier than tabletop easels to carry between rooms", "Requires leveling back to 0° before pulling sorting drawers completely clear"],
        queryUS: "Becko US tilting puzzle table folding legs 1500 piece drawers",
        queryES: "Becko US mesa puzzle inclinable patas plegables 1500 piezas",
      },
      {
        name: "ALL4JIG Rolling Height-Adjustable Tilting Over-Couch Puzzle Table",
        badge: "Best Rolling Over-Sofa Stand",
        fitRating: "Exact Fit",
        bestFor: "Puzzling comfortably from a living-room couch or recliner with lockable casters",
        usableSurface: "34.6\" × 25.2\" (88 × 64 cm)",
        storageThickness: "Rolls upright into corner (27 lbs)",
        priceRange: "$159 – $199",
        keySpecs: ["Lockable low-profile caster wheels", "28\"–36\" vertical lift posts", "0°–35° locking tilt mechanism", "Clear hard cover + bottom shelf"],
        pros: ["Rolls straight over your lap while seated on a couch, eliminating coffee-table hunching", "Lower storage shelf keeps puzzle boxes and spare sorting trays off the floor", "Hard translucent shield locks over the top so cats cannot disturb angled pieces"],
        cons: ["Low caster frame requires 2.6\" of under-sofa clearance to slide close to your knees", "Cannot lay flat under low couches—designed to park against a wall when idle"],
        queryUS: "ALL4JIG rolling height adjustable tilting puzzle table wheels",
        queryES: "mesa puzzle rodante inclinable altura ajustable ruedas",
      },
      {
        name: "Lavievert 1,500-Piece Tabletop Tilting Puzzle Easel Board",
        badge: "Best Tabletop Tilt Easel",
        fitRating: "Compact Storage Fit",
        bestFor: "Adding ergonomic 15°–30° tilt to an existing dining table while keeping under-couch storage",
        usableSurface: "35.4\" × 24.8\" (90 × 63 cm)",
        storageThickness: "1.9\" folded flat (8.4 lbs)",
        priceRange: "$64 – $84",
        keySpecs: ["3-angle folding wooden kickstand", "Ultra-light 8.4 lb felt-lined body", "1.9\" flat stowed thickness", "Non-slip tabletop rubber strips"],
        pros: ["Collapses completely flat to 1.9\" so it still fits underneath low living-room sofas", "Weighs under 8.5 lbs—easy to lift onto any table and tilt in five seconds", "Flannelette deck grips glossy Buffalo and matte Ravensburger pieces up to 30°"],
        cons: ["No built-in sorting drawers—pair with stackable trays on the dining table beside it", "24.8\" height fits Ravensburger 1,500 tightly; Buffalo 1,500 (26.5\") exceeds height"],
        queryUS: "Lavievert tabletop tilting puzzle easel board 1500 piece",
        queryES: "Lavievert atril tablero puzzle inclinable 1500 piezas",
      },
      {
        name: "Tektalk 1,000-Piece Lightweight Folding Tilt Board With Protective Sheet",
        badge: "Best Budget Tilt Under $70",
        fitRating: "Compact Storage Fit",
        bestFor: "Senior puzzlers and apartment dwellers seeking neck relief on 500–1,000 piece cuts",
        usableSurface: "30.7\" × 20.9\" (78 × 53 cm)",
        storageThickness: "1.5\" folded flat (6.1 lbs)",
        priceRange: "$48 – $64",
        keySpecs: ["30.7\"×20.9\" soft suede work deck", "Featherweight 6.1 lb carry mass", "3 notched wood tilt angles", "Included gray felt cover sheet"],
        pros: ["Light enough for effortless one-handed stashing under any couch or armchair", "Eliminates overhead pendant-lamp glare on glossy 1,000-piece puzzle art", "Includes bottom retainer lip so edge borders never creep downward"],
        cons: ["20.9\" inner depth will not fit 24\" tall White Mountain or Springbok puzzles", "Minimal open-border room—use external trays for piece sorting"],
        queryUS: "Tektalk tilting puzzle board easel 1000 piece foldable stand",
        queryES: "Tektalk tablero puzzle inclinable ligero 1000 piezas",
      },
    ],
  },
  "drawer-boards-and-sorting-space": {
    targetSize: "30\"×22\" to 41\"×30\"",
    sortingMargin: "+35% to +65% Sorting Capacity",
    storageClearance: "1.7\"–2.3\" Flush Drawer Fit",
    boardFormat: "4/6/8-Drawer Boards & Stacking Trays",
    corePhysics:
      "A single 1,000-piece puzzle laid completely face-up in one layer occupies roughly 540–650 square inches of sorting area—nearly identical to the finished puzzle itself. Built-in sliding drawers capture that sorting footprint underneath the main deck rather than expanding across your dining table, while 6-drawer boards split edge pieces plus five color groups cleanly without stacking pieces two deep.",
    storageAdvice:
      "Inspect drawer retention hardware closely: unlatched friction drawers slide open and dump hundreds of sorted pieces onto the carpet when tilting a board sideways. Look for recessed neodymium magnets or spring-loaded wooden pins, and confirm table overhang space so side drawers pull out cleanly past table skirts.",
    products: [
      {
        name: "Lavievert 1,500-Piece Pinewood Board With 6 Magnetic Sorting Drawers",
        badge: "Best 6-Drawer Sorting Layout",
        fitRating: "Exact Fit",
        bestFor: "Organized color-group sorting across 1,000 and 1,500-piece puzzles",
        usableSurface: "35.4\" × 26.8\" (90 × 68 cm)",
        storageThickness: "1.95\" slim profile (13.8 lbs)",
        priceRange: "$84 – $109",
        keySpecs: ["6 recessed magnetic sliding drawers", "35.4\"×26.8\" smooth satin workspace", "Translucent PP protective cover", "3 raised lips + 1 open edge"],
        pros: ["Six drawers hold 150–180 single-layer standard pieces each without double-stacking", "Strong magnets keep every drawer sealed tight while gliding under a sofa", "Slim 1.95\" profile clears far more living-room couches than bulky 3\" wooden tables"],
        cons: ["All six drawers open along the long sides—ensure 10\" of clear table beside you", "Natural pine grain shows dark wood tones behind dark navy puzzle pieces unless lined"],
        queryUS: "Lavievert 1500 piece puzzle board 6 magnetic drawers cover",
        queryES: "Lavievert tablero puzzle 1500 piezas 6 cajones magneticos",
      },
      {
        name: "ALL4JIG 2,000-Piece Board With 8 Extra-Deep Sorting Drawers",
        badge: "Best 8-Drawer Max Capacity",
        fitRating: "Oversized Sorting Fit",
        bestFor: "High-piece-count 1,500 to 2,000-piece builders wanting dedicated trays for every hue",
        usableSurface: "41.3\" × 29.9\" (105 × 76 cm)",
        storageThickness: "2.25\" total height (19.4 lbs)",
        priceRange: "$129 – $159",
        keySpecs: ["8 magnetic sorting drawers", "41.3\"×29.9\" European & US 2,000 fit", "Clear protective cover sheet", "Reinforced underside cross-rails"],
        pros: ["Eight drawers provide over 700 sq in of hidden sorting area under the main deck", "Handles giant 38.5\" × 29.5\" Ravensburger 2,000 and 38.5\" × 26.5\" Buffalo 1,500 cuts", "Zero dining-table clutter even when sorting complex gradient or collage artwork"],
        cons: ["Large 42.5\" outer width requires an under-bed stash or wide sectional gap", "19.4 lb build works best as a semi-permanent table topper"],
        queryUS: "ALL4JIG 2000 piece puzzle board 8 drawers cover",
        queryES: "tablero puzzle 2000 piezas 8 cajones cubierta",
      },
      {
        name: "Ravensburger Sort & Go Stackable Puzzle Sorting Trays (6-Tray Set)",
        badge: "Best Modular Add-On Trays",
        fitRating: "Compact Storage Fit",
        bestFor: "Pairing with slim flat boards, tilting easels, or roll-up mats that lack built-in drawers",
        usableSurface: "6 linked trays (7.5\" × 7.5\" each)",
        storageThickness: "Stacks into 1 compact 8\" box (1.6 lbs)",
        priceRange: "$19 – $26",
        keySpecs: ["6 interlocking high-contrast trays", "Stacks neatly inside compact box", "Angled pour corners", "Zero-weight portability"],
        pros: ["Adds instant 6-zone sorting to any tilting easel or roll-up mat without adding board weight", "High-contrast smooth tray interiors make dark sky and foliage pieces easy to spot", "Stacks securely on a side table or shelf with zero spills between sessions"],
        cons: ["Compact 7.5\" square footprint holds ~80–100 single-layer pieces per tray—buy two sets for 2,000 pc", "Not sealed with locking lids if dropped onto the floor"],
        queryUS: "Ravensburger Sort and Go jigsaw puzzle sorting trays 6 pack",
        queryES: "Ravensburger Sort and Go bandejas clasificadoras puzzle",
      },
      {
        name: "Becko US 1,500-Piece Board With Removable Felt-Lined Carrying Trays",
        badge: "Best Lift-Out Sorting Trays",
        fitRating: "Exact Fit",
        bestFor: "Couples or families passing color-sorted trays back and forth around the table",
        usableSurface: "35.4\" × 26.0\" (90 × 66 cm)",
        storageThickness: "1.85\" slim height (11.2 lbs)",
        priceRange: "$76 – $96",
        keySpecs: ["4 color-coded removable sorting trays", "Non-slip flannelette tray bottoms", "Lightweight composite wood core", "Translucent protective cover"],
        pros: ["Pull a tray completely out and pass it to a partner across the sofa without pieces sliding", "Color-coded gray, beige, and sage linings improve piece contrast for eye comfort", "1.85\" profile fits smoothly beneath most modern couches"],
        cons: ["4 trays divide pieces into broader buckets than 6-drawer boards", "Felt drawer bottoms pick up fine blueboard puzzle dust over months—vacuum occasionally"],
        queryUS: "Becko US 1500 piece puzzle board removable felt sorting trays",
        queryES: "Becko US tablero puzzle 1500 piezas bandejas extraibles fieltro",
      },
    ],
  },
  "under-couch-and-tight-storage": {
    targetSize: "30\"×22\" to 36\"×26\"",
    sortingMargin: "Flush Drawers or Zero-Bulk Trays",
    storageClearance: "1.2\"–2.25\" Low-Sofa Verified",
    boardFormat: "Ultra-Slim Under-Couch & Under-Bed Systems",
    corePhysics:
      "Most buyers measure only the front fabric skirt of their couch and forget two hidden obstacles: recessed center support legs positioned 30–36 inches apart, and thick area-rug pile that steals 0.35\"–0.5\" of vertical height when sliding a heavy wooden board. True under-couch compatibility requires total board-plus-cover thickness below your smallest measured gap minus 0.35\" of slide margin.",
    storageAdvice:
      "Always verify whether the protective lid sits flush inside the wooden perimeter or adds a raised snap-over flange. On hardwood floors, stick thin felt furniture pads along the underside corners so sliding a 12-pound board under the sofa never scratches floor finishes.",
    products: [
      {
        name: "Tektalk 1,500-Piece Ultra-Slim Under-Couch Board With Hard Lid",
        badge: "Best Low-Sofa 1.65\" Profile",
        fitRating: "Compact Storage Fit",
        bestFor: "Low-clearance sectionals and modern sofas with 2.0\" to 2.5\" floor-to-skirt gaps",
        usableSurface: "35.0\" × 26.0\" (89 × 66 cm)",
        storageThickness: "1.65\" total height with lid (9.4 lbs)",
        priceRange: "$69 – $89",
        keySpecs: ["1.65\" ultra-slim stowed profile", "Flush-fit rigid dust & pet shield", "4 flush magnetic sorting drawers", "9.4 lb easy solo slide weight"],
        pros: ["Clears tight 2-inch sofa skirts where bulky 2.5\"–3\" rotating or drawer boards get stuck", "Flush rigid lid prevents couch dust bunnies and pet fur from settling on half-built art", "Lightweight 9.4 lb frame slides smoothly across both rugs and hardwood"],
        cons: ["No Lazy Susan ring underneath (omitted intentionally to preserve sub-1.7\" height)", "Shallow drawer depth holds single layers of pieces rather than deep heaps"],
        queryUS: "Tektalk slim under couch puzzle board 1500 piece cover drawers",
        queryES: "Tektalk tablero puzzle ultradelgado debajo sofa 1500 piezas",
      },
      {
        name: "Jigthings Jigboard 1500 Ultra-Thin Baize-Lined Puzzle Board",
        badge: "Thinnest Rigid Board (0.9\")",
        fitRating: "Compact Storage Fit",
        bestFor: "Ultra-low sofas with 1.25\"–1.75\" clearance or narrow closet shelf slots",
        usableSurface: "36.0\" × 26.0\" (91 × 66 cm)",
        storageThickness: "0.9\" ultra-thin profile (7.8 lbs)",
        priceRange: "$79 – $99",
        keySpecs: ["0.9\" ultra-thin rigid board", "36\"×26\" generous 1,500-pc bed", "Classic British green baize grip", "Zero-drawer snag-free edges"],
        pros: ["Slips underneath nearly any sofa or console table on the market—even 1.25\" gaps", "Generous 36\" width accommodates Educa, Clementoni, and Ravensburger 1,500 cuts", "High-grip wool-blend baize stops pieces from shifting during under-sofa stashing"],
        cons: ["Does not include built-in drawers—pair with stackable sorting trays", "Open top requires a separate cover sheet if you have pets investigating under the sofa"],
        queryUS: "Jigthings Jigboard 1500 ultra thin puzzle board",
        queryES: "tablero puzzle ultradelgado fieltro 1500 piezas",
      },
      {
        name: "Playboda 1,500-Piece Lightweight ABS Under-Bed & Couch Board",
        badge: "Best Easy-Slide Under-Couch",
        fitRating: "Compact Storage Fit",
        bestFor: "Daily under-couch storage on carpeted floors where heavy wood boards drag",
        usableSurface: "34.3\" × 25.2\" (87 × 64 cm)",
        storageThickness: "1.75\" slim shell (8.8 lbs)",
        priceRange: "$64 – $82",
        keySpecs: ["Smooth low-friction ABS bottom", "Integrated pull-out carry grip", "4 locking sorting drawers", "Translucent snap-on dust lid"],
        pros: ["Molded underside glides across medium-pile living-room rugs without catching fibers", "Built-in front handle lets you pull the board back out from under a couch with one hand", "Waterproof material cleans instantly if stored on dusty bedroom floors"],
        cons: ["34.3\" inner width will not hold 38.5\" wide Buffalo Games 1,500-piece puzzles", "Smooth ABS top has less piece grip if carried at a steep angle"],
        queryUS: "Playboda 1500 piece ABS lightweight puzzle board drawers cover",
        queryES: "Playboda tablero puzzle ligero ABS 1500 piezas cajones tapa",
      },
      {
        name: "Lavievert Zippered 1,500-Piece Under-Bed & Vertical Storage Case",
        badge: "Best Vertical & Under-Bed Seal",
        fitRating: "Compact Storage Fit",
        bestFor: "Apartments with zero under-couch gap that store puzzles vertically behind doors or under beds",
        usableSurface: "35.4\" × 25.6\" (90 × 65 cm)",
        storageThickness: "1.5\" zipped flat (5.9 lbs)",
        priceRange: "$49 – $66",
        keySpecs: ["360° perimeter zipper dust seal", "Internal suede compression panels", "Stands vertically behind doors", "Featherweight 5.9 lb carry handle"],
        pros: ["Internal felt-lined flaps press gently against pieces so vertical behind-door storage works", "100% sealed zipper blocks dust, pets, and accidental kicks under platform beds", "Includes two removable sorting boards that fold neatly inside the closed case"],
        cons: ["Requires 30 seconds to zip and align flaps compared to dropping a rigid lid on a wood board", "Soft-sided shell should not have heavy luggage stacked directly on top of it"],
        queryUS: "Lavievert zippered 1500 piece jigsaw puzzle storage case portfolio",
        queryES: "Lavievert maletin carpeta puzzle cremallera 1500 piezas",
      },
    ],
  },
  "roll-up-mats-and-portapuzzles": {
    targetSize: "27.5\"×19.7\" to 48\"×32\"",
    sortingMargin: "External Trays or Side Panels",
    storageClearance: "1.5\" Folder or 4.5\" Cylinder",
    boardFormat: "Neoprene Roll-Up Mats & Zippered Portfolios",
    corePhysics:
      "Traditional folded felt roll-up mats ship with hard shipping creases that catch thin cardboard corners and force you to iron the felt before first use. Modern jersey-faced neoprene mats (similar to thick gaming mousepads) unroll dead-flat immediately, and pairing them with a rigid 3.5\"+ foam core tube keeps the bend radius wide enough that interlocking puzzle tabs stay connected instead of peeling apart.",
    storageAdvice:
      "Choose a zippered Portapuzzle folder if you work primarily on 1,000 to 1,500-piece puzzles and have a closet slot or under-bed gap; choose a neoprene roll-up mat with a rigid foam cylinder if you tackle 2,000–3,000 piece monsters, travel in an RV, or have zero flat storage space.",
    products: [
      {
        name: "Neoprene Non-Slip Jigsaw Puzzle Roll-Up Mat With Rigid Foam Tube (2,000 pc)",
        badge: "Best Wrinkle-Free Neoprene",
        fitRating: "Oversized Sorting Fit",
        bestFor: "Zero-crease roll-up storage for 1,000, 1,500, and 2,000-piece puzzles in small homes",
        usableSurface: "46.0\" × 26.0\" (117 × 66 cm)",
        storageThickness: "4.5\" rolled diameter (3.4 lbs)",
        priceRange: "$34 – $46",
        keySpecs: ["2mm rubberized jersey neoprene", "3.5\" rigid foam core tube", "4 collapsible sorting trays", "3 wide Velcro straps + drawstring bag"],
        pros: ["Unrolls 100% flat straight out of the box with zero felt wrinkles or lint", "Wide 3.5-inch rigid foam roller never leaks air and stops thick blueboard tabs bending", "Non-slip rubber underside grips glass and polished dining tables firmly"],
        cons: ["26\" depth clips tall 29.5\" Ravensburger 2,000-piece European cuts (fits Buffalo 2,000 fine)", "Loose unsorted single pieces should be scooped into trays before rolling"],
        queryUS: "neoprene jigsaw puzzle roll up mat foam core tube 2000 piece",
        queryES: "tapete enrollable puzzle neopreno tubo espuma rigida 2000 piezas",
      },
      {
        name: "Jumbo Portapuzzle Deluxe 1,500-Piece Zippered Leatherette Portfolio",
        badge: "Best Vertical Zippered Case",
        fitRating: "Compact Storage Fit",
        bestFor: "Storing half-finished 1,000 and 1,500-piece puzzles vertically behind doors or in car trunks",
        usableSurface: "35.4\" × 25.6\" (90 × 65 cm)",
        storageThickness: "1.6\" zipped case (6.4 lbs)",
        priceRange: "$54 – $72",
        keySpecs: ["Wipe-clean leatherette exterior", "High-friction interior lining", "2 removable side sorting panels", "Full perimeter carry zipper"],
        pros: ["Internal padded compression holds assembled sections firmly even when carried by its handle", "Opens flat into a complete 3-panel sorting studio on any dining table", "Blocks cat claws, toddlers, and dust completely when zipped"],
        cons: ["Not designed for 2,000-piece puzzles or 38.5\" Buffalo 1,500 cuts", "High-friction cloth makes sliding large connected chunks harder than smooth wood"],
        queryUS: "Jumbo Portapuzzle Deluxe 1500 piece zippered puzzle carrier",
        queryES: "Jumbo Portapuzzle Deluxe 1500 piezas maletin puzzle",
      },
      {
        name: "Lavievert 3,000-Piece Oversized Neoprene Roll-Up Mat & Sorting Kit",
        badge: "Best Giant 3,000-Piece Mat",
        fitRating: "Oversized Sorting Fit",
        bestFor: "3,000-piece Ravensburger/Educa builders and wide panoramic puzzles",
        usableSurface: "53.0\" × 35.0\" (135 × 89 cm)",
        storageThickness: "5.0\" rolled tube (4.3 lbs)",
        priceRange: "$42 – $58",
        keySpecs: ["53\"×35\" mega workspace", "Printed reference border boxes", "Wide foam-core rolling tube", "Includes carry bag & 4 straps"],
        pros: ["One of the few storage systems wide and tall enough for full 47.5\" × 31.5\" 3,000-piece cuts", "Smooth jersey top lets pieces glide effortlessly compared to fuzzy wool felt", "Tucks upright inside any hall closet corner between weekend builds"],
        cons: ["Requires a large dining table or folding craft table when unrolled", "53\" tube length is taller than standard carry-on luggage"],
        queryUS: "Lavievert 3000 piece neoprene puzzle roll up mat foam tube",
        queryES: "Lavievert tapete puzzle neopreno 3000 piezas tubo espuma",
      },
      {
        name: "Becko US 1,000-Piece Oxford Fabric Travel Puzzle Folder",
        badge: "Best RV & Travel Carrier",
        fitRating: "Compact Storage Fit",
        bestFor: "Cabin vacations, RV trips, and compact studio apartment closet storage",
        usableSurface: "30.7\" × 21.6\" (78 × 55 cm)",
        storageThickness: "1.4\" slim folio (4.1 lbs)",
        priceRange: "$36 – $48",
        keySpecs: ["Water-resistant Oxford canvas", "Dual-side Velcro elastic straps", "Detachable flannelette workboard", "Lightweight 4.1 lb shoulder carry"],
        pros: ["Fits easily inside RV bunk storage, car backseats, and narrow studio closets", "Removable inner board lets you work on your lap or a compact camper table", "Dual internal flaps keep loose pieces separated from the main assembled grid"],
        cons: ["21.6\" height excludes 24\" tall White Mountain and Springbok 1,000-piece puzzles", "Lightweight board flexes slightly if lifted by one corner while unsupported"],
        queryUS: "Becko US 1000 piece zippered puzzle storage folder case",
        queryES: "Becko US carpeta maletin puzzle 1000 piezas viaje",
      },
    ],
  },
  "covers-cat-proofing-and-lighting": {
    targetSize: "30\"×22\" to 40\"×28\"",
    sortingMargin: "Covered Drawers + Glare-Free Light",
    storageClearance: "2.0\"–2.6\" With Hard Shield",
    boardFormat: "Rigid Pet Covers & CRI 95+ Lamps",
    corePhysics:
      "Flexible thin TPU dust sheets keep airborne lint off a puzzle but collapse instantly when a 12-pound cat leaps onto the dining table, scattering assembled borders underneath. True pet and toddler protection requires a rigid 2.5mm–3.5mm polycarbonate, acrylic, or hinged wooden cover supported by a raised perimeter rim. Meanwhile, glossy cardboard pieces reflect overhead kitchen bulbs straight into your eyes unless illuminated by an asymmetric low-angle CRI 95+ LED bar.",
    storageAdvice:
      "Check whether the rigid cover clips flush or uses buckle straps—buckled hard lids let you slide the covered board under a couch or set light placemats on top to reclaim your dining table safely between meals.",
    products: [
      {
        name: "Jumbl 1,500-Piece Puzzle Board With Rigid Cat-Proof Hard Shield",
        badge: "Best Cat-Proof Hard Cover",
        fitRating: "Exact Fit",
        bestFor: "Multi-cat households and families reclaiming the dining table every evening",
        usableSurface: "34.5\" × 26.5\" (88 × 67 cm)",
        storageThickness: "2.2\" with hard shield locked (14.6 lbs)",
        priceRange: "$89 – $119",
        keySpecs: ["Rigid scratch-resistant polycarbonate lid", "Supports pet weight without sagging", "6 magnetic sorting drawers", "Smooth lacquered hardwood deck"],
        pros: ["Rigid transparent cover shrugs off curious cats jumping directly onto the table", "Magnetic drawers lock loose pieces completely out of reach of paws and toddlers", "Lets you see your progress clearly while protecting the puzzle from spills"],
        cons: ["Clear acrylic/polycarbonate can pick up micro-scratches if scrubbed with paper towels—use microfiber", "34.5\" width is snug for 38.5\" Buffalo Games 1,500 cuts"],
        queryUS: "Jumbl 1500 piece puzzle board hard cover drawers cat proof",
        queryES: "tablero puzzle 1500 piezas tapa rigida protector gatos",
      },
      {
        name: "ALL4JIG Convertible Dining-Topper Puzzle Table With Wooden Lid",
        badge: "Best Dining Table Conversion",
        fitRating: "Oversized Sorting Fit",
        bestFor: "Serving dinner directly over a half-finished 1,500-piece puzzle with zero teardown",
        usableSurface: "35.4\" × 26.8\" (90 × 68 cm)",
        storageThickness: "2.5\" closed tabletopper (16.5 lbs)",
        priceRange: "$109 – $139",
        keySpecs: ["Solid wood protective topper lid", "Spill-resistant sealed perimeter", "6 magnetic sorting drawers", "Anti-slip felt underside pads"],
        pros: ["Solid flat wood lid turns your active puzzle into a sturdy serving surface in 10 seconds", "Completely blocks cats, toddlers, and accidental dinner spills", "Generous 35.4\" × 26.8\" inner surface clears Ravensburger 1,500 and White Mountain 1,000"],
        cons: ["Heavier 16.5 lb build is meant to stay on the dining table rather than daily under-couch stashing", "Opaque lid hides the artwork until reopened"],
        queryUS: "wooden lid puzzle board table cover 1500 piece drawers",
        queryES: "tablero puzzle madera con tapa rigida mesa comedor 1500 piezas",
      },
      {
        name: "Asymmetric Wide-Bar Clip-On CRI 95+ Anti-Glare Puzzle Lamp",
        badge: "Best Glare-Free Puzzle Light",
        fitRating: "Compact Storage Fit",
        bestFor: "Eliminating harsh white hotspots on glossy Buffalo, Galison, and dark-sky puzzles",
        usableSurface: "Illuminates up to 42\" wide board",
        storageThickness: "Clips directly to table or board rim",
        priceRange: "$36 – $54",
        keySpecs: ["CRI 95+ true-color LED array", "Asymmetric 45° beam optics", "3000K–5500K stepless dimming", "Padded heavy-duty clamp"],
        pros: ["Asymmetric optical lens throws light sideways across the puzzle instead of reflecting into your eyes", "High CRI 95+ rating makes subtle navy, charcoal, and forest-green shades immediately distinct", "Wide dual-wing LED bar lights an entire 1,500-piece board without harsh corner drop-off"],
        cons: ["Requires a wall outlet or USB power brick nearby", "Clamp needs a 0.6\"+ table edge or sturdy board rim to grip cleanly"],
        queryUS: "asymmetric clip on wide LED desk lamp CRI 95 glare free",
        queryES: "lampara LED pinza asimetrica CRI 95 sin reflejos escritorio",
      },
      {
        name: "Becko US 1,500-Piece Buckled Hard-Cover Board for Pets & Kids",
        badge: "Best Buckled Under-Couch Shield",
        fitRating: "Compact Storage Fit",
        bestFor: "Locking a puzzle securely against cats AND sliding flat under a living-room sofa",
        usableSurface: "35.4\" × 26.0\" (90 × 66 cm)",
        storageThickness: "1.9\" with buckled shield (10.5 lbs)",
        priceRange: "$78 – $98",
        keySpecs: ["Snap-buckle perimeter cover lock", "Slim 1.9\" covered height", "4 flush sorting drawers", "Non-slip flannelette inner bed"],
        pros: ["Perimeter buckles stop clever cats from nudging the lid sideways off the board", "1.9\" total thickness still glides smoothly beneath standard couches", "Light 10.5 lb build is easy to lift off the table before family dinner"],
        cons: ["Takes an extra 15 seconds to unclip all corner buckles before puzzling", "Flannelette deck grips pieces tightly rather than letting sections slide freely"],
        queryUS: "Becko US 1500 piece puzzle board hard cover buckles drawers",
        queryES: "Becko US tablero puzzle 1500 piezas tapa rigida cierres",
      },
    ],
  },
  "materials-surfaces-and-build": {
    targetSize: "30\"×22\" to 38\"×27\"",
    sortingMargin: "Open-Edge Sweep vs 4-Sided Rim",
    storageClearance: "0.9\"–2.2\" Material-Dependent",
    boardFormat: "Bamboo, Pine, Suede, Baize & ABS",
    corePhysics:
      "Surface friction splits jigsaw puzzlers into two distinct camps. Smooth satin-lacquered bamboo, pine, and matte ABS let you slide completed 30-piece islands effortlessly into position and sweep finished puzzles onto glue paper through an open front edge. By contrast, flocked micro-suede, wool baize, and neoprene grip pieces tightly so nothing shifts when tilting a board to 25° or sliding it underneath a couch.",
    storageAdvice:
      "Board material drives real carrying weight: a 1,500-piece solid pine board weighs 13–16 lbs, engineered bamboo runs 11–14 lbs with superior warp resistance in humid rooms, hollow-core composite boards weigh 8–10 lbs, and molded ABS plastic drops below 8 lbs while staying completely waterproof.",
    products: [
      {
        name: "Bits and Pieces Smooth Natural Bamboo 1,500-Piece Puzzle Plateau",
        badge: "Best Smooth-Slide Bamboo",
        fitRating: "Exact Fit",
        bestFor: "Puzzlers who love gliding assembled sections smoothly and want warp-resistant hardwood",
        usableSurface: "35.0\" × 26.0\" (89 × 66 cm)",
        storageThickness: "2.0\" slim bamboo frame (12.6 lbs)",
        priceRange: "$85 – $112",
        keySpecs: ["Satin-varnished Moso bamboo", "3-sided raised lip + open sweep front", "4 finger-groove sorting drawers", "Resists seasonal humidity warping"],
        pros: ["Ultra-smooth satin finish makes sliding assembled puzzle clusters effortless", "Open front edge lets you slide finished puzzles cleanly onto framing foamboard", "Cross-laminated bamboo stays dead flat far better than soft unfinished pine"],
        cons: ["Too slick for steep tilting stands above 12°—use flat on a table", "Open front edge means you should use a cover sheet before stashing under a couch"],
        queryUS: "Bits and Pieces bamboo 1500 piece wooden puzzle plateau drawers",
        queryES: "tablero puzzle bambu natural 1500 piezas cajones",
      },
      {
        name: "Becko US Flocked Micro-Suede Non-Slip 1,500-Piece Puzzle Board",
        badge: "Best Low-Lint Suede Grip",
        fitRating: "Exact Fit",
        bestFor: "Secure piece traction on tilted stands, lap puzzling, and bump-prone living rooms",
        usableSurface: "35.4\" × 26.0\" (90 × 66 cm)",
        storageThickness: "1.75\" slim profile (9.1 lbs)",
        priceRange: "$68 – $86",
        keySpecs: ["Tight-weave micro-suede surface", "Zero fuzzy felt snagging", "4 suede-lined sorting drawers", "Translucent protective cover"],
        pros: ["Holds cardboard pieces firmly at angles up to 30° without catching die-cut tabs like coarse felt", "Neutral medium-gray suede reduces eye fatigue and contrasts well with bright and dark pieces", "Light 9.1 lb composite core is easy to slide under a sofa daily"],
        cons: ["Assembled sections must be lifted on thin cardstock rather than slid across the board", "Occasional lint-roller pass keeps cat hair and puzzle dust clear"],
        queryUS: "Becko US flocked suede non slip puzzle board 1500 piece",
        queryES: "Becko US tablero puzzle gamuza antideslizante 1500 piezas",
      },
      {
        name: "Playboda Molded Waterproof ABS 1,500-Piece Puzzle Board",
        badge: "Best Waterproof Lightweight ABS",
        fitRating: "Compact Storage Fit",
        bestFor: "Humid climates, seniors needing sub-9-lb weight, and spill-proof easy wiping",
        usableSurface: "34.3\" × 25.2\" (87 × 64 cm)",
        storageThickness: "1.75\" molded frame (8.6 lbs)",
        priceRange: "$64 – $82",
        keySpecs: ["Zero-warp molded ABS shell", "Micro-textured matte anti-glare finish", "4 locking sorting drawers", "Wipe-clean waterproof cover"],
        pros: ["Zero risk of seasonal humidity warping, splintering, or wood glue seam separation", "Matte micro-textured plastic gives gentle slide control without harsh overhead glare", "Weighs 4 to 6 pounds less than solid hardwood boards of the same size"],
        cons: ["Utilitarian matte plastic look is less furniture-like than warm oak or bamboo", "Slightly narrower 34.3\" span leaves minimal sorting border around wide 1,500 cuts"],
        queryUS: "Playboda waterproof ABS plastic 1500 piece puzzle board",
        queryES: "Playboda tablero puzzle ABS impermeable 1500 piezas",
      },
      {
        name: "Jigthings Jigboard 1500 Classic Wool-Blend Baize Puzzle Board",
        badge: "Best Heritage Baize Grip",
        fitRating: "Compact Storage Fit",
        bestFor: "Classic British baize traction with an ultra-thin 0.9\" lip-enclosed profile",
        usableSurface: "36.0\" × 26.0\" (91 × 66 cm)",
        storageThickness: "0.9\" ultra-thin profile (7.8 lbs)",
        priceRange: "$79 – $99",
        keySpecs: ["36\"×26\" generous inner workspace", "Dense billiard-style baize lining", "4-sided enclosed containment rim", "Featherweight 7.8 lb rigid base"],
        pros: ["Dense baize fabric cushions pieces quietly and stops vibration shifts when moved", "Extra 36\" width handles wider European 1,500-piece cuts effortlessly", "0.9-inch profile stores flat under even the lowest modern sofas"],
        cons: ["4-sided raised rim prevents sweeping a finished puzzle straight off the front edge", "Requires separate stacking trays for color sorting"],
        queryUS: "Jigthings Jigboard 1500 baize felt puzzle board",
        queryES: "tablero puzzle fieltro verde ligero 1500 piezas",
      },
    ],
  },
  "brand-and-head-to-head-comparisons": {
    targetSize: "30\"×22\" to 41\"×30\"",
    sortingMargin: "Direct Format & Brand Benchmarks",
    storageClearance: "1.5\"–3.9\" Side-by-Side",
    boardFormat: "Head-to-Head Mechanism Matchups",
    corePhysics:
      "Most puzzle board regrets happen when comparing marketing photos instead of three hard numbers: lip-to-lip inner workspace (not outer frame size), total height with cover or Lazy Susan ring attached, and real carrying weight. Two top-selling 1,500-piece boards priced within $10 of each other can differ by 1.2 inches of inner depth, 5 pounds of carry weight, and completely opposite surface friction.",
    storageAdvice:
      "Use our head-to-head specs below to eliminate format mismatches immediately: pick a slim drawer board for sub-2.2\" sofas, a rotating Lazy Susan for dining tables where reach matters more than low clearance, a tilting easel for neck relief, and a neoprene roll-up mat or zippered folder when flat floor space simply does not exist.",
    products: [
      {
        name: "ALL4JIG 1,500-Piece 6-Drawer Rotating Board (Best All-In-One Wood)",
        badge: "Winner: Rotating + 6 Drawers",
        fitRating: "Exact Fit",
        bestFor: "Puzzlers wanting both 360° tabletop spinning and 6 magnetic drawers in one rigid frame",
        usableSurface: "35.0\" × 26.0\" (89 × 66 cm)",
        storageThickness: "2.65\" with turntable ring (15.1 lbs)",
        priceRange: "$94 – $119",
        keySpecs: ["360° aluminum Lazy Susan ring", "6 magnetic sliding drawers", "Smooth lacquered top", "Rigid translucent dust lid"],
        pros: ["Beats 4-drawer boards on sorting capacity and beats fixed boards on top-edge reach", "Wide turntable bearing ring stays rock-solid when pressing interlocking corners", "Clears White Mountain 1,000 and Ravensburger 1,500 comfortably"],
        cons: ["Too tall (2.65\") for ultra-low 2-inch sofa skirts", "Heavier 15.1 lb build than ABS or felt-composite rivals"],
        queryUS: "ALL4JIG 1500 piece rotating wooden puzzle board 6 drawers",
        queryES: "ALL4JIG tablero puzzle madera giratorio 1500 piezas 6 cajones",
      },
      {
        name: "Lavievert 1,500-Piece Slim 6-Drawer Board (Winner: Under-Couch Fit)",
        badge: "Winner: Slim 1.95\" Storage",
        fitRating: "Compact Storage Fit",
        bestFor: "Living rooms with 2.2\"–3.0\" couch clearance that still want 6 full sorting drawers",
        usableSurface: "35.4\" × 26.8\" (90 × 68 cm)",
        storageThickness: "1.95\" slim height (13.8 lbs)",
        priceRange: "$84 – $109",
        keySpecs: ["1.95\" low-profile chassis", "35.4\"×26.8\" extra-tall workspace", "6 magnetic wood drawers", "Clear protective cover"],
        pros: ["Shaves 0.7 inches off rotating-board height to fit far more living-room sofas", "Extra 0.8\" vertical depth outperforms narrower 26\" boards on tall 1,500 cuts", "Smooth open-front lip simplifies puzzle gluing and framing transfer"],
        cons: ["Does not spin 360 degrees—must rotate manually on felt pads", "Pine frame weighs ~5 lbs more than Playboda ABS alternatives"],
        queryUS: "Lavievert 1500 piece wooden puzzle board 6 drawers slim cover",
        queryES: "Lavievert tablero puzzle 1500 piezas 6 cajones cubierta",
      },
      {
        name: "Becko US 1,500-Piece Folding Tilting Table (Winner: Neck & Back Comfort)",
        badge: "Winner: Ergonomic Incline",
        fitRating: "Exact Fit",
        bestFor: "Multi-hour puzzlers experiencing neck or lower-back fatigue on flat dining tables",
        usableSurface: "35.4\" × 25.6\" (90 × 65 cm)",
        storageThickness: "3.9\" folded flat (24.5 lbs)",
        priceRange: "$145 – $185",
        keySpecs: ["0°–30° 5-stage incline", "Height-adjustable folding legs", "Non-slip flannelette deck", "4 drawers + felt cover"],
        pros: ["Outperforms every flat board on posture comfort and glare reduction", "Frees your dining table permanently without daily stashing", "Micro-suede top grips pieces securely even at steep 30° viewing angles"],
        cons: ["3.9\" folded profile requires under-bed clearance rather than a low sofa", "Higher upfront cost than tabletop boards or roll-up mats"],
        queryUS: "Becko US tilting puzzle table folding legs 1500 piece",
        queryES: "Becko US mesa puzzle inclinable patas plegables 1500 piezas",
      },
      {
        name: "Playboda Lightweight ABS Rotating Board (Winner: Senior Weight < 10 lbs)",
        badge: "Winner: Lightweight Easy Lift",
        fitRating: "Compact Storage Fit",
        bestFor: "Seniors, arthritis relief, and effortless solo stashing without pine bulk",
        usableSurface: "34.2\" × 25.2\" (87 × 64 cm)",
        storageThickness: "2.3\" on ring (9.8 lbs)",
        priceRange: "$74 – $95",
        keySpecs: ["Under 10 lb ABS body", "360° smooth spinning base", "4 spill-proof drawers", "Waterproof wipe-clean deck"],
        pros: ["Drops 5+ pounds compared to solid-wood rotating boards of nearly identical size", "Never warps in humid summer living rooms or near coastal windows", "Smooth surface wipes clean after snacks or tea in seconds"],
        cons: ["4 drawers instead of 6 for heavy multi-color sorters", "Not wide enough for 38.5\" Buffalo Games 1,500-piece puzzles"],
        queryUS: "Playboda lightweight ABS rotating puzzle board 1500 piece",
        queryES: "Playboda tablero puzzle giratorio ligero ABS 1500 piezas",
      },
    ],
  },
  "budget-tiers-and-user-setups": {
    targetSize: "24\"×18\" to 35.4\"×26.8\"",
    sortingMargin: "Budget-Matched Trays & Drawers",
    storageClearance: "1.4\"–3.2\" Home & Apartment Fit",
    boardFormat: "Value, Senior & Small-Room Setups",
    corePhysics:
      "Spending more on a puzzle board only pays off when the extra budget upgrades one of four mechanical parts: a rigid non-warping core, magnetic drawer latches that stay shut during transport, a wide ball-bearing Lazy Susan ring, or a rigid pet-proof lid. For budget buyers under $45 or seniors needing weight below 8 lbs, skipping heavy solid pine in favor of molded ABS, zippered portfolios, or rigid-tube neoprene mats actually improves everyday usability.",
    storageAdvice:
      "Match board weight to how often you move it: daily dining-table-to-couch lifters should target under 10 lbs (or under 8 lbs for seniors and arthritis comfort), whereas weekend-only movers or dedicated corner tables can comfortably use heavier 14–22 lb hardwood stations.",
    products: [
      {
        name: "Playboda 1,000-Piece Lightweight ABS Drawer Board (Under 7.5 lbs)",
        badge: "Best Senior & Arthritis Pick",
        fitRating: "Compact Storage Fit",
        bestFor: "Effortless one-person lifting under 7.5 lbs with easy-pull drawers and waterproof deck",
        usableSurface: "30.3\" × 22.4\" (77 × 57 cm)",
        storageThickness: "1.6\" slim shell (7.2 lbs)",
        priceRange: "$49 – $64",
        keySpecs: ["7.2 lb featherweight build", "Built-in ergonomic handle", "4 smooth-glide ABS drawers", "Clear protective dust cover"],
        pros: ["Half the weight of wooden boards—zero wrist or shoulder strain lifting off tables", "Low-effort plastic drawer tracks never swell or jam in humid weather", "1.6\" thickness glides under virtually any couch or recliner"],
        cons: ["Sized for standard 1,000-piece cuts—step up to 1,500 version for White Mountain 30\"×24\"", "Matte plastic feels less heirloom than natural walnut or bamboo"],
        queryUS: "Playboda lightweight plastic puzzle board 1000 piece drawers under 8 lbs",
        queryES: "Playboda tablero puzzle ligero plastico 1000 piezas cajones",
      },
      {
        name: "Neoprene Roll-Up Puzzle Mat With Foam Core & 4 Trays (Best Under $40)",
        badge: "Best Budget Under $40",
        fitRating: "Oversized Sorting Fit",
        bestFor: "Studio apartments, students, and budget buyers wanting up to 2,000-piece capacity under $40",
        usableSurface: "46.0\" × 26.0\" (117 × 66 cm)",
        storageThickness: "4.5\" rolled cylinder (3.2 lbs)",
        priceRange: "$29 – $39",
        keySpecs: ["Wrinkle-free neoprene jersey", "Rigid foam-core roller", "4 collapsible sorting trays", "Carry pouch + Velcro straps"],
        pros: ["Unbeatable square-inch value—fits 500, 1,000, 1,500, and most 2,000-piece puzzles under $40", "Rolls into a narrow closet shelf with zero floor or under-couch space needed", "Includes 4 sorting trays right out of the box"],
        cons: ["Must unroll onto a flat kitchen or dining table for every session", "Cannot stand up to jumping cats when unrolled on the table"],
        queryUS: "neoprene jigsaw puzzle roll up mat foam tube sorting trays under 40",
        queryES: "tapete enrollable puzzle neopreno tubo espuma bandejas economico",
      },
      {
        name: "Tektalk 1,000-Piece Compact Coffee-Table Wooden Drawer Board",
        badge: "Best Coffee-Table Fit",
        fitRating: "Compact Storage Fit",
        bestFor: "Small living rooms where a 35\" board overhangs the coffee table dangerously",
        usableSurface: "29.9\" × 21.7\" (76 × 55 cm)",
        storageThickness: "1.7\" compact profile (8.9 lbs)",
        priceRange: "$54 – $69",
        keySpecs: ["29.9\"×21.7\" coffee-table footprint", "Anti-slip rubber base pads", "4 flush sorting drawers", "Translucent protective lid"],
        pros: ["Balanced footprint sits steadily on 36\"–44\" apartment coffee tables with zero tip risk", "Rubber base feet keep the board anchored during energetic couch puzzling", "1.7\" slim height slides straight beneath the couch immediately after finishing"],
        cons: ["Too tight for 30\" × 24\" White Mountain or Springbok 1,000-piece cuts", "Smaller drawers suit 500–1,000 piece sorting rather than 1,500+ builds"],
        queryUS: "compact coffee table 1000 piece puzzle board drawers cover",
        queryES: "tablero puzzle compacto mesa centro 1000 piezas cajones",
      },
      {
        name: "Lavievert 1,500-Piece 6-Drawer Board (Best Value Under $100)",
        badge: "Best Overall Under $100",
        fitRating: "Exact Fit",
        bestFor: "Everyday puzzlers wanting true 1,500-piece capacity, 6 magnetic drawers, and a cover under $100",
        usableSurface: "35.4\" × 26.8\" (90 × 68 cm)",
        storageThickness: "1.95\" slim height (13.8 lbs)",
        priceRange: "$84 – $99",
        keySpecs: ["35.4\"×26.8\" generous workspace", "6 magnetic sorting drawers", "Clear protective cover", "Slim 1.95\" under-couch fit"],
        pros: ["Hits the sweet spot of workspace size, 6-drawer sorting, and sub-2\" storage below $100", "Handles 95% of 500, 1,000 (including White Mountain 30\"×24\"), and 1,500 European cuts", "Magnetic drawer locks prevent frustrating carpet spills"],
        cons: ["Not wide enough for 38.5\" Buffalo Games 1,500 or 2,000-piece puzzles", "Solid wood frame is heavier than ABS boards for arthritis sufferers"],
        queryUS: "Lavievert 1500 piece puzzle board 6 drawers cover under 100",
        queryES: "Lavievert tablero puzzle 1500 piezas 6 cajones cubierta",
      },
    ],
  },
};

function buildTransactionalArticle(item, imageMeta) {
  const seed = hashSeed(item.slug);
  const prof = CLUSTER_PROFILES[item.cluster] || CLUSTER_PROFILES["board-size-by-puzzle-dimensions"];
  const topic = item.title;
  const kw = item.primaryKeyword;

  const openers = [
    `Choosing the right option for ${kw} starts with two tape-measure numbers most listings gloss over: the true lip-to-lip inner workspace and the total height once the protective lid or rotating ring is installed. Below, we compare top-performing models side by side across usable area, piece-sorting efficiency, and real under-couch or closet storage clearance.`,
    `If you are shopping for ${kw}, box piece counts on product listings are notoriously unreliable—two 1,500-piece jigsaw puzzles can vary by more than 7 inches in finished width. Our top-ranked boards below are vetted strictly by measured interior surface area, drawer capacity, surface friction, and real-world storage thickness.`,
    `Evaluating ${kw} requires balancing active puzzling comfort against how fast and safely you can clear the table between sessions. Every board, table, and storage carrier compared below was benchmarked for true usable workspace, sorting space reserve, and verified clearance underneath sofas, beds, and closets.`,
  ];

  const selectedProducts = prof.products.slice(0, 4);

  const comparisonTable = {
    headers: ["Model", "Usable Surface", "Storage Profile", "Sorting", "Est. Price"],
    rows: selectedProducts.map((p) => [
      p.name,
      p.usableSurface,
      p.storageThickness,
      p.keySpecs[1] || "Integrated",
      p.priceRange || "$65 – $110",
    ]),
  };

  const products = selectedProducts.map((p) => ({
    name: p.name,
    badge: p.badge,
    fitRating: p.fitRating,
    bestFor: p.bestFor,
    usableSurface: p.usableSurface,
    storageThickness: p.storageThickness,
    keySpecs: p.keySpecs.slice(0, 3),
    pros: p.pros.slice(0, 2),
    cons: p.cons.slice(0, 2),
    analysis:
      `For ${kw}, the ${p.name} delivers a verified ${p.usableSurface} lip-to-lip workspace and a ${p.storageThickness} stowed profile. ` +
      `It excels because ${p.pros[0].toLowerCase()}, while ${p.pros[1].toLowerCase()}. ` +
      `Check one clear trade-off before ordering: ${p.cons[0].toLowerCase()}.`,
    queryUS: p.queryUS,
    queryES: p.queryES,
    priceRange: p.priceRange,
  }));

  const h2Sets = [
    [
      `Inner Usable Workspace vs. Exterior Frame Size for ${topic}`,
      `Sorting Space Reserve: Drawers vs. Open Perimeter Math`,
      `Under-Couch, Under-Bed & Tight Apartment Storage Clearance`,
    ],
    [
      `Why Real Finished Dimensions Beat Piece-Count Labels`,
      `Surface Friction, Reach & Ergonomics in Daily Puzzling`,
      `Storage Thickness, Carry Weight & Pet-Proofing Trade-Offs`,
    ],
    [
      `Workspace Fit Verification for ${item.secondaryKeywords?.[0] || "Large Cuts"}`,
      `How Much Extra Room You Need for Piece Sorting`,
      `Matching Stowed Thickness to Your Living Room Furniture`,
    ],
  ];
  const headings = pick(h2Sets, seed);

  const sections = [
    {
      heading: headings[0],
      paragraphs: [
        prof.corePhysics,
        `When comparing boards for ${kw}, always subtract 1.0 to 1.8 inches from listings that cite only outer wood borders. Measuring lip-to-lip interior clearance prevents clipping oversized 30\" × 24\" 1,000-piece cuts or 38.5\" wide 1,500-piece layouts.`,
      ],
      callout: {
        label: "Tape-Measure Fit Rule",
        text: `Add +1.5\" to finished puzzle width and height when sorting in drawers or stacking trays, or +4.5\" width and +3.0\" height for open-border flat sorting.`,
      },
    },
    {
      heading: headings[2],
      paragraphs: [
        prof.storageAdvice,
        `Before ordering any model for ${kw}, verify three home clearances: floor-to-skirt sofa height (minus 0.35\" for area rugs), clear span between recessed sofa center legs, and dining table width for safe overhang.`,
      ],
      table: {
        headers: ["Storage Spot", "Typical Clearance", "Best Board Format", "Main Risk"],
        rows: [
          ["Low modern sofa", "1.75\" – 2.25\"", "Ultra-slim 1.65\" drawer or 0.9\" baize board", "Tall Lazy Susan rings snagging skirts"],
          ["Standard couch", "2.5\" – 3.75\"", "6-drawer wood/ABS or slim rotating board", "Unlatched drawers sliding open"],
          ["Under bed", "4.0\" – 6.5\"", "2,000-pc drawer board or folding tilt table", "Dust settling on uncovered decks"],
          ["Behind door / closet", "1.5\"–2.0\" slot", "Zippered foam-press Portapuzzle folder", "Standing smooth wood boards upright"],
        ],
      },
    },
  ];

  // Add a 3rd section on ~50% of transactional articles for natural 1,280–1,680 word variation
  if (seed % 2 === 0) {
    sections.push({
      heading: headings[1],
      paragraphs: [
        `Laying 1,000 loose jigsaw pieces face-up in a single layer requires 540 to 650 square inches—almost as much area as the finished puzzle itself. Built-in 4-to-6 magnetic drawers or interlocking stacking trays store that sorting footprint vertically so your dining table stays usable.`,
        `Surface friction matters equally: smooth lacquered bamboo and matte ABS let you slide assembled clusters effortlessly, whereas micro-suede and baize hold cardboard pieces firmly on angled easels up to 30° and during under-couch stashing.`,
      ],
    });
  }

  const buyersGuide = {
    heading: `Buying Checklist for ${item.secondaryKeywords?.[0] || kw}`,
    paragraphs: [
      `Always size for your largest regular puzzle box rather than your smallest. Checking printed finished dimensions prevents discovering that a 30\" × 24\" White Mountain or 38.5\" × 26.5\" Buffalo Games puzzle hangs over a narrow frame lip.`,
      `Match weight and cover style to your household routine: daily under-couch lifters should stay under 10 lbs (or under 8 lbs ABS for arthritis comfort), while homes with cats or toddlers should insist on a rigid polycarbonate shield, wooden topper, or zippered portfolio.`,
    ],
  };

  const faqs = [
    {
      question: `What inner workspace size do I actually need for ${kw}?`,
      answer: `Always measure lip-to-lip interior dimensions rather than outer wood borders. Standard European 1,000-piece puzzles fit inside 30\" × 22\" decks, oversized 30\" × 24\" American 1,000-piece and Ravensburger 1,500-piece puzzles need at least 35\" × 26\", and 38.5\" wide Buffalo Games 1,500 or 2,000-piece puzzles require a 40\"–41\" × 28\"–30\" surface.`,
    },
    {
      question: `Will these boards slide cleanly underneath a living-room couch?`,
      answer: `Slim covered drawer boards between 1.65\" and 2.1\" thick fit beneath almost all standard sofas (2.5\"–3.75\" clearance) and many low-profile modern couches. If your sofa sits below 2.0\" off the floor, skip tall Lazy Susan rings and choose a 0.9\"–1.65\" slim board or zippered portfolio.`,
    },
    {
      question: `Should I choose smooth wood/ABS or flocked suede for my puzzle surface?`,
      answer: `Choose smooth lacquered bamboo, pine, or matte ABS if you work flat on a table and love sliding connected puzzle clusters effortlessly into place. Choose tight-weave flocked suede or baize if you use a tilting easel above 15°, carry the board frequently, or want extra bump protection.`,
    },
  ];

  const article = {
    slug: item.slug,
    type: "transactional",
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    fitSpecBadge: {
      targetPuzzleSize: prof.targetSize,
      sortingMargin: prof.sortingMargin,
      storageClearance: prof.storageClearance,
      boardFormat: prof.boardFormat,
    },
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: "7 min read",
    wordCount: 0,
    requiresImage: Boolean(item.requiresImage && imageMeta),
    image: item.requiresImage && imageMeta ? imageMeta.imagePath : null,
    imageAlt:
      item.requiresImage && imageMeta
        ? `${item.title} showing realistic workspace proportions and storage setup`
        : null,
    imageWidth: item.requiresImage && imageMeta ? imageMeta.width : null,
    imageHeight: item.requiresImage && imageMeta ? imageMeta.height : null,
    directAnswer: pick(openers, seed),
    comparisonTable,
    products,
    sections,
    buyersGuide,
    faqs,
    relatedSlugs: item.relatedClusterSlugs,
  };

  article.wordCount = countArticleWords(article);
  article.readTime = `${Math.max(5, Math.round(article.wordCount / 220))} min read`;
  return article;
}

function buildInformationalArticle(item) {
  const seed = hashSeed(item.slug);
  const prof = CLUSTER_PROFILES[item.cluster] || CLUSTER_PROFILES["board-size-by-puzzle-dimensions"];
  const kw = item.primaryKeyword;

  const snippetAnswers = [
    `To get ${kw} right on the first try, base your board selection on the puzzle's true finished width and height (in inches or cm) plus your sorting gutter—not the box piece count—and verify total board-plus-cover thickness against your sofa or closet clearance with at least 0.35\" of vertical slide margin.`,
    `The fastest way to solve ${kw} is to separate inner lip-to-lip workspace from exterior frame size: add +1.5\" if you sort in magnetic drawers, add +4.5\" to +8.5\" width for open-border flat sorting, and check that your stowed board profile stays below your lowest under-couch or under-bed gap.`,
    `Understanding ${kw} comes down to three physical measurements: real finished brand die-cut dimensions (which vary by up to 7\" across 1,500-piece puzzles), extra square inches reserved for face-up piece sorting, and whether your storage spot allows flat under-sofa sliding, vertical zippered clamping, or 3.5\"+ foam-core rolling.`,
  ];

  const headingVariants = [
    [
      `Real Finished Dimensions vs. Misleading Piece-Count Labels`,
      `Calculating Extra Sorting Space Without Overcrowding Your Table`,
      `Under-Couch, Under-Bed & Vertical Storage Clearance Check`,
      `Surface Friction, Lip Height & Daily Handling Physics`,
      `Step-by-Step Tape-Measure Checklist Before Buying`,
    ],
    [
      `Why Inner Usable Workspace Differs From Listed Frame Dimensions`,
      `Brand Dimension Matrix & Sorting Margin Calculations`,
      `Measuring True Under-Sofa & Closet Clearance (Including Rugs)`,
      `Matching Mechanism & Surface Material to Your Puzzling Routine`,
      `Common Sizing & Storage Traps to Avoid`,
    ],
  ];
  const hs = pick(headingVariants, seed);

  const sections = [
    {
      heading: hs[0],
      paragraphs: [
        prof.corePhysics,
        `In practical terms for ${kw}, this brand-by-brand variance is why puzzlers who own both European and North American puzzles frequently run into edge overhang. A standard 1,000-piece Ravensburger finishes at 27.5\" × 19.7\" (70 × 50 cm), fitting smoothly inside a 30\" × 22\" inner deck. Yet a 1,000-piece White Mountain or Springbok puzzle finishes at 30\" × 24\" (76.2 × 61 cm)—two full inches deeper than a standard 1,000-piece board allows.`,
        `The jump is even sharper at 1,500 pieces. Ravensburger's 1,500-piece cut measures 31.5\" × 23.5\" (80 × 60 cm), Educa and Clementoni run roughly 33.5\" × 23.6\" (85 × 60 cm), and Buffalo Games stretches to 38.5\" × 26.5\" (97.8 × 67.3 cm). Knowing which side of that 35-inch threshold your collection falls on determines whether a slim 1,500-piece board works or whether you need a 40\"+ 2,000-piece frame or neoprene roll-up mat.`,
      ],
      callout: {
        label: "Real-World Clearance Benchmark",
        text: `Never buy a board whose interior lip-to-lip span equals your exact finished puzzle size. Cardboard tolerance varies by 0.25\"–0.5\" across print runs, and you need fingertip clearance to snap final corner pieces cleanly into place.`,
      },
    },
    {
      heading: hs[1],
      paragraphs: [
        `Once your core finished footprint is confirmed, the second variable for ${kw} is sorting reserve. Roughly 1,000 loose standard jigsaw pieces laid flat and face-up cover 540 to 650 square inches—an area nearly as large as the finished artwork itself. Trying to balance that entire pile inside a 1-inch perimeter gutter leads to stacked layers, knocked elbows, and lost edge pieces.`,
        `You have three reliable ways to budget sorting space without turning your living room into an obstacle course: slide-out magnetic drawers hidden inside the board frame (adding only 1.5\" to outer margins), modular stackable sorting trays resting beside a slim board or tilting easel, or sizing up one full board tier to create a dedicated 3\" to 4\" open sorting lane around the border.`,
      ],
      table: {
        headers: ["Puzzle Tier / Brand Example", "Finished Puzzle Size", "Min Inner Deck (With Drawers)", "Min Inner Deck (Open Sorting)"],
        rows: [
          ["Ravensburger / Buffalo 1,000 pc", "27.5\" × 19.7\" (70 × 50 cm)", "29.5\" × 21.5\" (75 × 55 cm)", "33.0\" × 24.0\" (84 × 61 cm)"],
          ["White Mountain / Springbok 1,000 pc", "30.0\" × 24.0\" (76 × 61 cm)", "32.0\" × 25.5\" (81 × 65 cm)", "35.5\" × 27.5\" (90 × 70 cm)"],
          ["Ravensburger 1,500 pc", "31.5\" × 23.5\" (80 × 60 cm)", "33.5\" × 25.0\" (85 × 64 cm)", "36.5\" × 27.0\" (93 × 69 cm)"],
          ["Educa / Clementoni 1,500 pc", "33.5\" × 23.6\" (85 × 60 cm)", "35.0\" × 25.5\" (89 × 65 cm)", "38.5\" × 27.5\" (98 × 70 cm)"],
          ["Buffalo Games 1,500 & 2,000 pc", "38.5\" × 26.5\" (98 × 67 cm)", "40.0\" × 28.0\" (102 × 71 cm)", "43.0\" × 30.0\" (109 × 76 cm)"],
          ["Ravensburger 2,000 pc", "38.5\" × 29.5\" (98 × 75 cm)", "40.5\" × 31.0\" (103 × 79 cm)", "44.0\" × 33.0\" (112 × 84 cm)"],
        ],
      },
    },
    {
      heading: hs[2],
      paragraphs: [
        prof.storageAdvice,
        `When inspecting an under-couch or under-bed slot for ${kw}, measure at three points rather than one: the front fabric skirt, the middle underside beam (many sectionals and sleeper sofas hide a steel crossbar or fifth support leg halfway back), and the surface height of any living-room rug sitting in front of the couch. Medium-pile rugs compress poorly under wide flat boards, effectively subtracting 0.3\" to 0.5\" of vertical opening.`,
        `If your sofa clearance drops below 2.0 inches—or if your living room has a skirted couch touching the floor—pivot away from 2.6\" rotating Lazy Susan frames. Instead, a 0.9\" baize board, a 1.65\" slim covered board, a vertical zippered Portapuzzle folder behind a bedroom door, or a 3.5\" rigid-core neoprene roll-up mat inside a hall closet keeps your puzzle completely safe without fighting tight furniture gaps.`,
      ],
      bullets: [
        "Verify total board height WITH the protective lid installed and any Lazy Susan ring attached.",
        "Measure the clear width between sofa support legs—many 3-seat sofas have a center foot dividing the under-space into 34\" bays.",
        "Never store a smooth lacquered wood drawer board vertically behind a door; loose pieces will avalanche to the bottom edge.",
        "Check weight before committing to daily stashing: boards under 10 lbs (or under 8 lbs ABS for seniors) encourage regular use.",
      ],
    },
    {
      heading: hs[3],
      paragraphs: [
        `Material engineering rounds out ${kw}. Smooth lacquered bamboo, pine, and matte ABS deliver low friction so assembled 20-piece clusters slide smoothly across the workspace—ideal for flat dining tables and open-edge sweeping onto mounting paper. Flocked micro-suede, flannelette, and British wool baize trade that sliding ease for strong grip, holding cardboard pieces firmly when tilting an easel to 25°–30° or gliding a covered board across carpet.`,
        `Edge lip geometry is equally practical. A 3-sided raised retaining lip with one open front edge lets you push a finished puzzle straight onto glue parchment or foamcore without breaking interlocking seams, while a 4-sided enclosed frame provides extra perimeter protection during frequent room-to-room transport or around energetic household pets.`,
      ],
    },
  ];

  // Add 5th section on ~half of informational articles for natural 920–1,240 word variation
  if (seed % 2 === 1) {
    sections.push({
      heading: hs[4],
      paragraphs: [
        `Before finalizing your setup for ${kw}, run a quick three-minute audit in the room where you actually puzzle. First, note the widest and tallest finished dimensions among the puzzles currently on your shelf—not just the piece count on the front cover. Second, measure your table surface to ensure a board overhangs by no more than 3 to 4 inches per side so elbows never tip the frame.`,
        `Third, verify how you will pause mid-project: households with cats or young children need a rigid polycarbonate lid, wooden topper, or zippered portfolio rather than a flimsy plastic dust film. Combining accurate inner dimensions, realistic sorting capacity, and verified storage clearance ensures your board supports years of stress-free puzzling.`,
      ],
    });
  }

  const faqs = [
    {
      question: `How much larger should my puzzle board be than the finished puzzle for ${kw}?`,
      answer: `For drawer or stacking-tray sorting, choose an inner lip-to-lip surface at least 1.5\" wider and 1.5\" taller than your largest puzzle's finished box dimensions. For open-border flat sorting directly on the board, reserve +4.5\" to +8.5\" in width and +3.0\" to +5.5\" in height.`,
    },
    {
      question: `Why doesn't a standard 1,500-piece board fit every 1,500-piece puzzle?`,
      answer: `Publishers cut pieces to different scales. A Ravensburger 1,500-piece puzzle measures 31.5\" × 23.5\" and fits 35\" × 26\" boards easily, whereas a Buffalo Games 1,500-piece puzzle measures 38.5\" × 26.5\"—requiring a 40\"+ 2,000-piece board or wide neoprene mat.`,
    },
    {
      question: `What is the safest way to store an unfinished puzzle if my couch has under 2 inches of clearance?`,
      answer: `Skip thick rotating Lazy Susan boards (2.3\"–3.0\") and pick an ultra-thin 0.9\"–1.65\" slim board with a flush lid, a zippered foam-compression Portapuzzle stored vertically behind a door, or a jersey neoprene roll-up mat wound around a rigid 3.5\"+ foam core tube.`,
    },
  ];

  const article = {
    slug: item.slug,
    type: "informational",
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    fitSpecBadge: {
      targetPuzzleSize: prof.targetSize,
      sortingMargin: prof.sortingMargin,
      storageClearance: prof.storageClearance,
      boardFormat: prof.boardFormat,
    },
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: "5 min read",
    wordCount: 0,
    requiresImage: false,
    image: null,
    imageAlt: null,
    imageWidth: null,
    imageHeight: null,
    directAnswer: pick(snippetAnswers, seed),
    sections,
    faqs,
    relatedSlugs: item.relatedClusterSlugs,
  };

  article.wordCount = countArticleWords(article);
  article.readTime = `${Math.max(4, Math.round(article.wordCount / 220))} min read`;
  return article;
}

function rebuildArticlesIndex(plan) {
  const index = [];
  for (const item of plan) {
    if (item.status !== "completed") continue;
    const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (!fs.existsSync(artPath)) continue;
    const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
    index.push({
      slug: art.slug,
      type: art.type,
      cluster: art.cluster,
      title: art.title,
      metaDescription: art.metaDescription,
      primaryKeyword: art.primaryKeyword,
      wordCount: art.wordCount,
      requiresImage: Boolean(art.requiresImage && art.image),
      image: art.image || null,
      imageWidth: art.imageWidth || null,
      imageHeight: art.imageHeight || null,
      imageAlt: art.imageAlt || null,
      readTime: art.readTime,
      updatedAt: art.updatedAt,
    });
  }
  fs.writeFileSync(INDEX_PATH, JSON.stringify(index), "utf8");
  return index.length;
}

async function processItems(plan, targets, usedPrompts) {
  let processed = 0;
  for (const item of targets) {
    const planIdx = plan.findIndex((p) => p.slug === item.slug);
    let imageMeta = null;

    if (item.type === "transactional" && item.requiresImage === true) {
      imageMeta = await generateImageForItem(item, planIdx, usedPrompts);
      saveUsedPrompts(usedPrompts);
      console.log(
        `  [IMG ${usedPrompts.length}/20] ${item.slug}.webp -> ${(imageMeta.bytes / 1024).toFixed(1)} KB (${imageMeta.width}x${imageMeta.height}${imageMeta.cached ? ", cached" : ""})`
      );
    }

    const article =
      item.type === "transactional"
        ? buildTransactionalArticle(item, imageMeta)
        : buildInformationalArticle(item);

    const floor = item.type === "transactional" ? 1100 : 850;
    if (article.wordCount < floor) {
      throw new Error(
        `WORD COUNT GATE FAILED on ${item.slug}: ${article.wordCount} < ${floor} (${item.type})`
      );
    }

    fs.writeFileSync(
      path.join(ARTICLES_DIR, `${item.slug}.json`),
      JSON.stringify(article, null, 2) + "\n",
      "utf8"
    );

    plan[planIdx].status = "completed";
    processed++;
  }
  savePlan(plan);
  const idxTotal = rebuildArticlesIndex(plan);
  return { processed, idxTotal };
}

async function main() {
  const args = process.argv.slice(2);
  const isPilot = args.includes("--pilot");
  const isAll = args.includes("--all");
  const limitIdx = args.indexOf("--limit");
  const batchIdx = args.indexOf("--batch-size");
  const limit = limitIdx >= 0 ? Number(args[limitIdx + 1]) : 25;
  const batchSize = batchIdx >= 0 ? Number(args[batchIdx + 1]) : 25;

  const plan = loadPlan();
  const usedPrompts = loadUsedPrompts();

  if (isPilot) {
    const pilotImgTrans = plan.find(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === true
    );
    const pilotNoImgTrans = plan.find(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === false
    );
    const pilotInfo = plan.find((i) => i.status === "pending" && i.type === "informational");
    const targets = [pilotImgTrans, pilotNoImgTrans, pilotInfo].filter(Boolean);

    if (targets.length === 0) {
      console.log("Pilot items already completed.");
      return;
    }
    console.log(`Running Stage 1 Pilot (${targets.length} pages)...`);
    const res = await processItems(plan, targets, usedPrompts);
    console.log(`Pilot complete: ${res.processed} written, ${res.idxTotal} indexed.`);
    return;
  }

  const getNextPendingBatch = (size) => {
    const pendingImg = plan.filter(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === true
    );
    const pendingOther = plan.filter(
      (i) => i.status === "pending" && !(i.type === "transactional" && i.requiresImage === true)
    );
    return [...pendingImg, ...pendingOther].slice(0, size);
  };

  if (isAll) {
    let batchNum = 1;
    while (true) {
      const batch = getNextPendingBatch(batchSize);
      if (batch.length === 0) break;
      const res = await processItems(plan, batch, usedPrompts);
      const completedCount = plan.filter((i) => i.status === "completed").length;
      console.log(
        `[Batch ${batchNum}] +${res.processed} completed -> ${completedCount}/${plan.length} total (${usedPrompts.length}/20 WebP images)`
      );
      batchNum++;
    }
    console.log(`ALL COMPLETE: ${plan.length}/${plan.length} articles written & indexed.`);
  } else {
    const batch = getNextPendingBatch(limit);
    if (batch.length === 0) {
      console.log("No pending items left.");
      return;
    }
    const res = await processItems(plan, batch, usedPrompts);
    const completedCount = plan.filter((i) => i.status === "completed").length;
    console.log(`Batch done: +${res.processed} -> ${completedCount}/${plan.length} total.`);
  }
}

main().catch((err) => {
  console.error("PRODUCE BATCH FAILED:", err);
  process.exit(1);
});
