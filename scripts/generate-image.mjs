#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QuePilaLleva.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `quepilalleva-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quepilalleva-images";
const TOKEN = process.env.QPLL_IMG_TOKEN || "qpll-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level editorial tabletop framing",
  "50mm shallow depth-of-field close-up highlighting metallic cylinder sheen and crisp battery contacts",
  "three-quarter elevated workbench composition with balanced foreground bokeh",
  "45-degree diagonal overhead flat-lay on textured architectural stone",
  "85mm tight macro detail shot focusing on polished silver coin cells and watchmaker tray",
  "low-angle natural studio-home framing highlighting compact smart charger slots",
  "horizontal editorial lifestyle view beside modern minimalist household electronics",
  "clean side-profile tabletop angle capturing sleek organizer case layout",
  "overhead tidy grid arrangement showing organized energy accessories",
  "wide daylight residential workbench shot with soft layered background depth",
];

const LIGHTINGS = [
  "soft diffused afternoon window light with gentle organic shadows",
  "crisp overcast Nordic daylight rendering clean metallic specular reflections",
  "warm golden morning sunlight grazing natural pale oak and copper tones",
  "balanced neutral daylight studio-grade home interior illumination",
  "warm late-afternoon tungsten table lamp balanced with soft cool window fill",
  "bright airy sunlit Mediterranean studio desk lighting",
  "soft directional side-lighting emphasizing brushed metal and matte plastic textures",
];

const SETTINGS = [
  "minimalist pale oak desk beside a sleek modern car key fob and home remote",
  "clean warm travertine stone surface with ceramic dish and linen cloth",
  "organized modern Spanish apartment home office desk with brushed aluminum accents",
  "warm walnut hobby workbench with precision watchmaker cushion and tidy compartments",
  "bright Scandinavian birch table next to compact camera flash and minimalist clock",
  "tidy matte concrete countertop in an airy sunlit kitchen and utility corner",
  "contemporary architectural wood credenza next to a clean digital scale",
  "warm sandstone tabletop with small electronics toolkit and woven tray",
  "crisp matte ivory tabletop inside a sunlit creative studio workspace",
  "refined smoked oak side table next to wireless gaming controller and cable pouch",
];

const PALETTES = [
  "brushed copper, matte obsidian, warm cream, pale oak",
  "polished silver, deep espresso, chalk ivory, muted sandstone",
  "anodized graphite, warm amber copper, clean alabaster, soft slate",
  "matte white, satin titanium, honey birch, charcoal shadow",
  "warm walnut, metallic bronze, soft oatmeal linen, crisp white",
  "clean steel gray, muted terracotta, pale travertine, deep charcoal",
  "natural oak, satin black, soft pearl silver, subtle warm gold",
  "sandstone beige, anodized gunmetal, frosty white, brushed brass",
  "cool birch wood, matte graphite, soft ivory, warm copper accent",
  "charcoal slate, polished chrome, warm plaster cream, subtle olive",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 120; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 119) {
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

  const subject = item.uniqueVisualBrief || item.title;
  const action = "authentically staged for realistic consumer electronics editorial photography";
  const prompt = `${subject}, ${action}, shot with ${chosen.angle}, ${chosen.lighting}, in a ${chosen.setting}, color palette featuring ${chosen.palette}`;
  return { ...chosen, subject, action, prompt };
}

async function compressUnder100KB(rawBuffer, outPath) {
  let width = 840;
  let height = 560;
  let quality = 78;

  for (let attempt = 0; attempt < 12; attempt++) {
    const outBuf = await sharp(rawBuffer)
      .resize(width, height, { fit: "cover", position: "centre" })
      .webp({ quality, effort: 6 })
      .toBuffer();

    if (outBuf.length < MAX_BYTES) {
      fs.writeFileSync(outPath, outBuf);
      return { bytes: outBuf.length, width, height, quality };
    }

    if (quality > 42) {
      quality -= 8;
    } else {
      width = Math.round(width * 0.9);
      height = Math.round(height * 0.9);
      quality = Math.max(36, quality - 4);
    }
  }

  throw new Error(`Could not compress image under 100 KB for ${outPath}`);
}

async function generateOne(item, index) {
  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refused: ${item.slug} is not a requiresImage transactional article.`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImagesOnDisk();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CEILING REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images exist. Blocking API call.`);
  }

  const usedPrompts = loadUsedPrompts();
  const parts = buildUniquePromptParts(item, index, usedPrompts);

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] Calling quepilalleva-images for ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-qpll-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: parts.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: HTTP ${res.status} ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const stats = await compressUnder100KB(rawBuf, outPath);

  const filtered = usedPrompts.filter((u) => u.slug !== item.slug);
  filtered.push({
    slug: item.slug,
    model: "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    bytes: stats.bytes,
    width: stats.width,
    height: stats.height,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(filtered);

  console.log(
    `[OK] ${item.slug}.webp saved (${(stats.bytes / 1024).toFixed(1)} KB, ${stats.width}x${stats.height}, q=${stats.quality})`
  );
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const requiredItems = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (requiredItems.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${requiredItems.length} requiresImage items, exceeding hard cap ${MAX_TOTAL_IMAGES}`);
  }

  if (args.includes("--all-required")) {
    for (let i = 0; i < requiredItems.length; i++) {
      await generateOne(requiredItems[i], i);
    }
    console.log(`Done. Total WebP images on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  const slug = slugIdx >= 0 ? args[slugIdx + 1] : null;
  if (!slug) {
    console.error("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
    process.exit(1);
  }
  const idx = requiredItems.findIndex((p) => p.slug === slug);
  if (idx < 0) {
    throw new Error(`Slug ${slug} is not marked requiresImage: true in data/seo-plan.json`);
  }
  await generateOne(requiredItems[idx], idx);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
