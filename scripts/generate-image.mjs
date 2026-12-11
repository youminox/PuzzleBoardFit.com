#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for PuzzleBoardFit.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Blocks any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `puzzleboardfit-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/puzzleboardfit-images";
const TOKEN = process.env.PBF_IMG_TOKEN || "pbf-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level framing across a sunlit hardwood dining room",
  "50mm shallow depth-of-field close-up highlighting wood grain, raised perimeter lip, and sorting drawers",
  "three-quarter wide editorial interior view showing living room sofa clearance and puzzle workspace",
  "clean 45-degree overhead perspective displaying usable workspace borders and nested sorting trays",
  "40mm candid diagonal shot angled toward woven area rug and low-profile under-couch puzzle storage",
  "85mm crisp macro detail emphasizing flocked micro-suede texture and interlocking cardboard puzzle tabs",
  "low-angle architectural floor-level shot capturing slim covered board sliding beneath sofa legs",
  "side-profile natural-light framing emphasizing tilting easel angle and ergonomic tabletop height",
  "flat-lay craft table composition comparing neatly rolled neoprene tube beside flat zippered portfolio",
  "three-quarter tight framing highlighting translucent protective cover edge and magnetic drawer latch",
];

const LIGHTINGS = [
  "soft diffused morning sunlight streaming through tall living-room windows",
  "crisp neutral 5000K daytime northern window illumination with gentle natural shadows",
  "warm late-afternoon golden-hour sun angled across natural pine and oak wood grain",
  "bright overcast daylight emphasizing matte neoprene and brushed suede textures",
  "warm residential reading-lamp lighting with balanced glare-free tabletop contrast",
  "clean Scandinavian natural side-light bringing out linen upholstery and woven rug details",
  "soft airy sunroom illumination with crisp highlights on translucent polycarbonate cover",
  "balanced studio-grade afternoon window bounce lighting with subtle depth shadow",
];

const SETTINGS = [
  "contemporary sunlit dining room with warm oak flooring and minimalist chairs",
  "cozy apartment living room with low-profile charcoal fabric sectional and pale rug",
  "bright Scandinavian sunroom with white oak table and leafy potted ficus",
  "organized family den with walnut bookshelf and calm neutral walls",
  "modern coastal cottage dining nook with pale linen curtains and natural timber",
  "minimalist loft lounge corner with travertine coffee table and soft upholstery",
  "quiet home study with dark slate desk and warm ceramic mug off to the side",
  "airy Nordic bedroom beside a low oak platform bed and woven wool rug",
  "sun-drenched breakfast nook with slatted bench seating and honey-pine tabletop",
  "neat apartment craft corner with floating cedar shelves and warm ambient daylight",
];

const PALETTES = [
  "warm honey pine, sage felt green, muted navy, and crisp ivory",
  "charcoal micro-suede, pale oak wood, soft amber highlights, and slate gray",
  "natural blonde bamboo, emerald baize, travertine cream, and matte black",
  "warm walnut brown, sky-blue puzzle clusters, terracotta accents, and linen white",
  "deep forest neoprene, crisp birch wood, brass accents, and soft oat beige",
  "matte obsidian, warm maple grain, soft moss green, and translucent frost",
  "Scandinavian ash, coastal teal puzzle pieces, warm sand, and brushed aluminum",
  "espresso timber, muted ochre, soft dove gray, and natural cork tan",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

export function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 64; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 63) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const action =
    "authentic editorial interior lifestyle scene showcasing realistic jigsaw puzzle board proportions, sorting clearance, and practical home storage with zero text or brand logos";
  const prompt = `${subject}, ${action}, ${chosen.angle}, set in a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 28) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 28, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
  };
}

export async function generateImageForItem(item, index, usedPrompts) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation strictly prohibited unless type==="transactional" && requiresImage===true (${item?.slug})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      return {
        slug: item.slug,
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 840,
        height: meta.height || 560,
        cached: true,
      };
    }
  }

  // HARD PROJECT-WIDE IMAGE CAP GUARD (MAX_TOTAL_IMAGES = 20)
  const existingDiskCount = countExistingImagesOnDisk();
  const existingLoggedSlugs = new Set(usedPrompts.map((u) => u.slug));
  if (
    existingDiskCount >= MAX_TOTAL_IMAGES ||
    (!existingLoggedSlugs.has(item.slug) && existingLoggedSlugs.size >= MAX_TOTAL_IMAGES)
  ) {
    throw new Error(
      `STRICT IMAGE CAP REACHED (${existingDiskCount}/${MAX_TOTAL_IMAGES} on disk, ${existingLoggedSlugs.size}/${MAX_TOTAL_IMAGES} logged): Blocking API call for ${item.slug}`
    );
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);

  let data = null;
  let lastErr = null;
  const delays = [3000, 8000, 15000, 25000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-pbf-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt: parts.prompt,
          size: "landscape",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok && json.b64_json) {
        data = json;
        break;
      }
      const errText = String(json.error || res.status);
      lastErr = new Error(`Image API failed for ${item.slug}: ${errText}`);
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(errText)) {
        throw lastErr;
      }
      if (res.status < 500 && res.status !== 429) break;
    } catch (err) {
      lastErr = err;
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(String(err))) throw err;
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }

  if (!data?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const opt = await optimizeWebpUnder100KB(rawBuf);
  if (opt.bytes >= MAX_BYTES) {
    throw new Error(`Optimized image still >= 100 KB (${opt.bytes} bytes) for ${item.slug}`);
  }

  fs.writeFileSync(outPath, opt.buffer);

  const record = {
    slug: item.slug,
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    prompt: parts.prompt,
    model: data.model || "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedPrompts.findIndex((u) => u.slug === item.slug);
  if (existingIdx >= 0) usedPrompts[existingIdx] = record;
  else usedPrompts.push(record);

  return {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    cached: false,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const slug = process.argv[2];
  if (!slug) {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug>");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const idx = plan.findIndex((i) => i.slug === slug);
  if (idx < 0) {
    console.error(`Slug not found in data/seo-plan.json: ${slug}`);
    process.exit(1);
  }
  const used = loadUsedPrompts();
  const result = await generateImageForItem(plan[idx], idx, used);
  saveUsedPrompts(used);
  console.log(JSON.stringify(result, null, 2));
}
