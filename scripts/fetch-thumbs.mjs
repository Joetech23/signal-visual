// Downloads Google Drive video thumbnails into /public/thumbs.
//
// Run whenever you add new Drive IDs to src/lib/projects.ts:
//   node scripts/fetch-thumbs.mjs
//
// Drive blocks cross-origin <img> hotlinking, so we grab each thumbnail once
// and serve it as a static, next/image-optimized asset for fast, reliable loads.

import { readFileSync, mkdirSync, existsSync, writeFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "public", "thumbs");
mkdirSync(outDir, { recursive: true });

// Pull every Drive ID out of the projects data file.
const src = readFileSync(join(root, "src", "lib", "projects.ts"), "utf8");
const ids = [...new Set(src.match(/"[A-Za-z0-9_-]{25,}"/g)?.map((s) => s.slice(1, -1)) ?? [])];

console.log(`Found ${ids.length} Drive IDs.`);

const WIDTH = 1200;
let ok = 0;
let skipped = 0;
let failed = [];

async function fetchOne(id) {
  const out = join(outDir, `${id}.jpg`);
  if (existsSync(out) && statSync(out).size > 1000) {
    skipped++;
    return;
  }
  const url = `https://drive.google.com/thumbnail?id=${id}&sz=w${WIDTH}`;
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; SignalVisuals/1.0)" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    // JPEG magic bytes guard against HTML error pages
    if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error("not a JPEG");
    writeFileSync(out, buf);
    ok++;
  } catch (err) {
    failed.push(`${id} (${err.message})`);
  }
}

// Small concurrency pool so we don't hammer Drive.
const POOL = 8;
const queue = [...ids];
await Promise.all(
  Array.from({ length: POOL }, async () => {
    while (queue.length) await fetchOne(queue.pop());
  })
);

console.log(`Downloaded ${ok}, skipped ${skipped} existing.`);
if (failed.length) {
  console.log(`Failed ${failed.length}:`);
  failed.forEach((f) => console.log("  - " + f));
  process.exit(1);
}
console.log("All thumbnails ready in public/thumbs.");
