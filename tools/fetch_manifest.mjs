#!/usr/bin/env node
/**
 * Download curated concept images from a manifest JSON into raw-designs/<batch>/.
 * Usage: node fetch_manifest.mjs <manifest.json> <out_dir>
 */
import fs from "node:fs";
import path from "node:path";

const [manifestPath, outDir] = process.argv.slice(2);
if (!manifestPath || !outDir) {
  console.error("Usage: node fetch_manifest.mjs <manifest.json> <out_dir>");
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
fs.mkdirSync(outDir, { recursive: true });

let ok = 0;
let fail = 0;
const results = [];
const CONCURRENCY = 10;

for (let i = 0; i < manifest.length; i += CONCURRENCY) {
  const chunk = manifest.slice(i, i + CONCURRENCY);
  await Promise.all(
    chunk.map(async (item) => {
      const idx = String(item.idx).padStart(2, "0");
      let url = item.image_url;
      const ext = path.extname(new URL(url).pathname).toLowerCase() || ".jpg";
      const file = path.join(outDir, `img-${idx}${ext}`);

      try {
        let res = await fetch(url, {
          headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }
        });
        if (!res.ok && url.includes("/originals/")) {
          url = url.replace("/originals/", "/736x/");
          res = await fetch(url, {
            headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }
          });
        }
        if (!res.ok) {
          fail++;
          results.push({ ...item, idx, ok: false, status: res.status });
          return;
        }
        const buf = Buffer.from(await res.arrayBuffer());
        if (buf.length < 4096) {
          fail++;
          results.push({ ...item, idx, ok: false, status: "too_small", bytes: buf.length });
          return;
        }
        fs.writeFileSync(file, buf);
        ok++;
        results.push({
          ...item,
          idx,
          ok: true,
          file: path.resolve(file),
          filename: path.basename(file),
          bytes: buf.length,
          fetched_url: url
        });
      } catch (err) {
        fail++;
        results.push({ ...item, idx, ok: false, error: err.message });
      }
    })
  );
}

results.sort((a, b) => a.idx.localeCompare(b.idx));
const reportPath = path.join(outDir, "download-report.json");
fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));
console.log(`Downloaded ${ok}/${manifest.length} images (${fail} failed) -> ${reportPath}`);
if (fail > 0) {
  console.log("Failed indices:", results.filter((r) => !r.ok).map((r) => `${r.idx}(${r.status || r.error})`).join(", "));
}
