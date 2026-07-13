/**
 * Downloads Scandinavian lifestyle hero + category imagery via Unsplash Search API.
 * Usage: node scripts/download-dkj-assets.mjs
 * Reads UNSPLASH_ACCESS_KEY from env or .env.local — never commit the key.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

function loadEnvLocal() {
  if (process.env.UNSPLASH_ACCESS_KEY) return;
  const envPath = path.join(ROOT, ".env.local");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
    const match = line.match(/^UNSPLASH_ACCESS_KEY=(.+)$/);
    if (match) process.env.UNSPLASH_ACCESS_KEY = match[1].trim();
  }
}

const TARGETS = [
  { file: "hero/hero-1.jpg", query: "bright scandinavian living room natural light", w: 1600, h: 2000 },
  { file: "banners/about.jpg", query: "minimal scandinavian interior warm", w: 1600, h: 1200 },
  { file: "banners/featured.jpg", query: "modern kitchen lifestyle cooking", w: 1600, h: 1000 },
  { file: "categories/home.jpg", query: "scandinavian living room interior", w: 1200, h: 900 },
  { file: "categories/kitchen.jpg", query: "modern kitchen interior wood", w: 1200, h: 900 },
  { file: "categories/bathroom.jpg", query: "spa bathroom natural light", w: 1200, h: 900 },
  { file: "categories/electronics.jpg", query: "minimal tech headphones desk", w: 1200, h: 900 },
  { file: "categories/beauty.jpg", query: "minimal skincare flatlay natural", w: 1200, h: 900 },
  { file: "categories/office-supplies.jpg", query: "home office desk natural light", w: 1200, h: 900 },
  { file: "categories/fashion-accessories.jpg", query: "minimal fashion accessories scarf", w: 1200, h: 900 },
  { file: "categories/sports-outdoors.jpg", query: "yoga mat home practice", w: 1200, h: 900 },
  { file: "categories/gaming.jpg", query: "clean gaming setup desk", w: 1200, h: 900 },
  { file: "categories/baby-products.jpg", query: "nursery baby soft neutral", w: 1200, h: 900 },
  { file: "categories/pet-supplies.jpg", query: "dog bed modern home", w: 1200, h: 900 },
  { file: "categories/health-wellness.jpg", query: "wellness diffuser calm home", w: 1200, h: 900 },
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function search(accessKey, query) {
  const params = new URLSearchParams({
    query,
    per_page: "3",
    orientation: "landscape",
    content_filter: "high",
  });
  const res = await fetch(`https://api.unsplash.com/search/photos?${params}`, {
    headers: {
      Authorization: `Client-ID ${accessKey}`,
      "Accept-Version": "v1",
    },
  });
  if (!res.ok) throw new Error(`Search ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.results || [];
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "DKJSTORELLC/1.0 (asset-download)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`Download ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  loadEnvLocal();
  const key = process.env.UNSPLASH_ACCESS_KEY;
  if (!key) {
    console.error("Missing UNSPLASH_ACCESS_KEY");
    process.exit(1);
  }

  const used = new Set();
  let ok = 0;
  let fail = 0;

  for (const target of TARGETS) {
    process.stdout.write(`${target.file}... `);
    try {
      const results = await search(key, target.query);
      const photo = results.find((r) => r?.id && !used.has(r.id));
      if (!photo) throw new Error("no unused photo");
      const url = `${photo.urls.raw}&w=${target.w}&h=${target.h}&fit=crop&q=85&fm=jpg`;
      const buf = await download(url);
      const dest = path.join(PUBLIC, target.file);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      used.add(photo.id);
      ok++;
      console.log(`✓ ${photo.id}`);
    } catch (err) {
      fail++;
      console.log(`✗ ${err.message}`);
    }
    await sleep(900);
  }

  console.log(`\nDone: ${ok} ok, ${fail} failed`);
  if (fail > 0) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
