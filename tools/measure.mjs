#!/usr/bin/env node
/**
 * VIXEN automated pixel-level palette + contrast measurement (rubric v1.1).
 * Exact mathematical parity with tools/contrast.py, plus automated palette & region telemetry.
 *
 * Modes:
 *   1. Explicit boxes (parity with contrast.py):
 *      node measure.mjs boxes <boxes.json> [--out contrast_final.json] [--montage montage.png]
 *   2. Batch image pixel profiling (palette, polarity, dimensions, auto-contrast probe, contact sheets):
 *      node measure.mjs profile <download-report.json> --out <profile.json> [--sheets <prefix>]
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

function srgbChannel(v) {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function lum(r, g, b) {
  return 0.2126 * srgbChannel(r) + 0.7152 * srgbChannel(g) + 0.0722 * srgbChannel(b);
}

export function contrastRatio(c1, c2) {
  const l1 = lum(c1[0], c1[1], c1[2]);
  const l2 = lum(c2[0], c2[1], c2[2]);
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

export function toHex(r, g, b) {
  const h = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0").toUpperCase();
  return `#${h(r)}${h(g)}${h(b)}`;
}

export function rgbSat(r, g, b) {
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  return mx < 1 ? 0 : (mx - mn) / mx;
}

/**
 * Exact rubric v1.1 box contrast measurement matching tools/contrast.py.
 */
export function measureBox(data, width, height, channels, box, pad = 3) {
  let [x0, y0, x1, y1] = box;
  x0 = Math.max(0, Math.floor(x0 - pad));
  y0 = Math.max(0, Math.floor(y0 - pad));
  x1 = Math.min(width, Math.ceil(x1 + pad));
  y1 = Math.min(height, Math.ceil(y1 + pad));

  const pixels = [];
  const counts = new Map();
  const sums = new Map();

  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = (y * width + x) * channels;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      pixels.push([r, g, b]);
      const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
      counts.set(key, (counts.get(key) || 0) + 1);
      const s = sums.get(key) || [0, 0, 0];
      s[0] += r;
      s[1] += g;
      s[2] += b;
      sums.set(key, s);
    }
  }

  if (pixels.length === 0) {
    return { bg: "#000000", fg: "#000000", ratio_low: 1.0, ratio: 1.0, fg_assumed: null };
  }

  let bestKey = 0;
  let bestCnt = -1;
  for (const [k, c] of counts.entries()) {
    if (c > bestCnt) {
      bestCnt = c;
      bestKey = k;
    }
  }
  const bgSum = sums.get(bestKey);
  const bg = [bgSum[0] / bestCnt, bgSum[1] / bestCnt, bgSum[2] / bestCnt];
  const bgLum = lum(bg[0], bg[1], bg[2]);

  const withDist = pixels.map((p) => ({ p, d: Math.abs(lum(p[0], p[1], p[2]) - bgLum) }));
  withDist.sort((a, b) => a.d - b.d);

  const n = withDist.length;
  const loN = Math.max(6, Math.floor(n * 0.04));
  const hiN = Math.max(3, Math.floor(n * 0.015));
  const pkN = Math.max(3, Math.floor(n * 0.005));

  const meanTail = (k) => {
    const start = Math.max(0, n - k);
    let sr = 0, sg = 0, sb = 0;
    const cnt = n - start;
    for (let i = start; i < n; i++) {
      sr += withDist[i].p[0];
      sg += withDist[i].p[1];
      sb += withDist[i].p[2];
    }
    return [sr / cnt, sg / cnt, sb / cnt];
  };

  const fgLow = meanTail(loN);
  let fgEst = meanTail(hiN);
  const fgPk = meanTail(pkN);

  let assumed = null;
  const sat = rgbSat(bg[0], bg[1], bg[2]);
  const pkLum = lum(fgPk[0], fgPk[1], fgPk[2]);
  if (sat >= 0.4 && Math.min(...fgPk) >= 170 && pkLum > bgLum) {
    fgEst = [255, 255, 255];
    assumed = "white";
  } else if (sat >= 0.4 && Math.max(...fgPk) <= 60 && pkLum < bgLum) {
    fgEst = [0, 0, 0];
    assumed = "black";
  }

  let rLow = Math.round(contrastRatio(fgLow, bg) * 100) / 100;
  const rEst = Math.round(contrastRatio(fgEst, bg) * 100) / 100;
  if (assumed) rLow = rEst;

  return {
    bg: toHex(bg[0], bg[1], bg[2]),
    fg: toHex(fgEst[0], fgEst[1], fgEst[2]),
    ratio_low: rLow,
    ratio: rEst,
    fg_assumed: assumed
  };
}

/**
 * Extract quantized palette + saturated accents + polarity from raw pixels.
 */
export function extractPalette(data, width, height, channels) {
  const buckets = new Map();
  const satBuckets = new Map();
  const step = Math.max(1, Math.floor(Math.sqrt((width * height) / 60000)));
  let total = 0;
  let darkPx = 0;
  let lightPx = 0;

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const i = (y * width + x) * channels;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      total++;
      const l = lum(r, g, b);
      if (l < 0.2) darkPx++;
      else if (l > 0.6) lightPx++;

      const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
      const entry = buckets.get(key) || { cnt: 0, r: 0, g: 0, b: 0 };
      entry.cnt++;
      entry.r += r;
      entry.g += g;
      entry.b += b;
      buckets.set(key, entry);

      const s = rgbSat(r, g, b);
      if (s >= 0.35 && Math.max(r, g, b) >= 60) {
        const skey = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
        const se = satBuckets.get(skey) || { cnt: 0, r: 0, g: 0, b: 0 };
        se.cnt++;
        se.r += r;
        se.g += g;
        se.b += b;
        satBuckets.set(skey, se);
      }
    }
  }

  const mergeTop = (map, limit, minDist = 28) => {
    const sorted = [...map.values()].sort((a, b) => b.cnt - a.cnt);
    const out = [];
    for (const e of sorted) {
      const avg = [e.r / e.cnt, e.g / e.cnt, e.b / e.cnt];
      const close = out.find(
        (o) => Math.hypot(o.rgb[0] - avg[0], o.rgb[1] - avg[1], o.rgb[2] - avg[2]) < minDist
      );
      if (close) {
        close.cnt += e.cnt;
      } else {
        out.push({ rgb: avg, cnt: e.cnt, hex: toHex(avg[0], avg[1], avg[2]) });
      }
      if (out.length >= limit) break;
    }
    return out.map((o) => ({
      hex: o.hex,
      pct: Math.round((o.cnt / total) * 1000) / 10,
      lum: Math.round(lum(o.rgb[0], o.rgb[1], o.rgb[2]) * 1000) / 1000,
      sat: Math.round(rgbSat(o.rgb[0], o.rgb[1], o.rgb[2]) * 100) / 100
    }));
  };

  const dominant = mergeTop(buckets, 6, 30);
  const accents = mergeTop(satBuckets, 4, 38).filter((a) => a.pct >= 0.2);

  const darkShare = Math.round((darkPx / total) * 100);
  const lightShare = Math.round((lightPx / total) * 100);
  const polarity =
    darkShare >= 55 ? "dark" : lightShare >= 55 ? "light" : "mixed";

  return { dominant, accents, darkShare, lightShare, polarity };
}

/**
 * Scan horizontal bands across the UI canvas to detect actual high-edge text/label patches
 * and measure real local pixel contrast across header, hero/KPI, body, and accent/CTA regions.
 */
export function probeRegionContrasts(data, width, height, channels) {
  // Sample a 12x16 grid of local patches, classify patches that look like text-bearing UI elements
  // (sharp bimodal luminance distribution: dominant uniform bg + 2%-30% contrasting foreground strokes)
  const cols = 12;
  const rows = 16;
  const cellW = Math.floor(width / cols);
  const cellH = Math.floor(height / rows);
  const candidates = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = c * cellW;
      const y0 = r * cellH;
      const x1 = Math.min(width, x0 + cellW);
      const y1 = Math.min(height, y0 + cellH);
      if (x1 - x0 < 16 || y1 - y0 < 12) continue;

      // Measure background dominance & stroke ratio
      const counts = new Map();
      let n = 0;
      let edgeHits = 0;
      for (let y = y0; y < y1; y += 2) {
        for (let x = x0; x < x1; x += 2) {
          const i = (y * width + x) * channels;
          const k = ((data[i] >> 4) << 8) | ((data[i + 1] >> 4) << 4) | (data[i + 2] >> 4);
          counts.set(k, (counts.get(k) || 0) + 1);
          n++;
          if (x + 2 < x1) {
            const j = (y * width + x + 2) * channels;
            const diff = Math.abs(data[i] - data[j]) + Math.abs(data[i + 1] - data[j + 1]) + Math.abs(data[i + 2] - data[j + 2]);
            if (diff > 90) edgeHits++;
          }
        }
      }
      let maxCnt = 0;
      for (const cnt of counts.values()) if (cnt > maxCnt) maxCnt = cnt;
      const bgDominance = maxCnt / n;
      const edgeDensity = edgeHits / n;

      // Text-on-surface signature: clean surface (>= 50% dominant bg) with crisp text edges (2%-25% horizontal transitions)
      if (bgDominance >= 0.5 && edgeDensity >= 0.015 && edgeDensity <= 0.35) {
        const m = measureBox(data, width, height, channels, [x0, y0, x1, y1], 0);
        if (m.ratio >= 1.4) {
          const bgRgb = [
            parseInt(m.bg.slice(1, 3), 16),
            parseInt(m.bg.slice(3, 5), 16),
            parseInt(m.bg.slice(5, 7), 16)
          ];
          const bgSat = rgbSat(bgRgb[0], bgRgb[1], bgRgb[2]);
          candidates.push({
            box: [x0, y0, x1, y1],
            zone: r < 3 ? "top" : r < 9 ? "mid" : "bottom",
            bgSat: Math.round(bgSat * 100) / 100,
            edgeDensity: Math.round(edgeDensity * 1000) / 1000,
            ...m
          });
        }
      }
    }
  }
  return candidates;
}

async function runBoxes(args) {
  const cfgPath = args[0];
  let outPath = "contrast_final.json";
  let montagePath = null;
  for (let i = 1; i < args.length; i++) {
    if (args[i] === "--out") outPath = args[++i];
    if (args[i] === "--montage") montagePath = args[++i];
  }
  const cfg = JSON.parse(fs.readFileSync(cfgPath, "utf8"));
  const base = (cfg.image_dir || ".").replace(/[/\\]+$/, "");
  const res = {};

  for (const [key, spec] of Object.entries(cfg.images)) {
    const imgPath = path.join(base, spec.file);
    const { data, info } = await sharp(imgPath).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const out = [];
    for (const b of spec.boxes) {
      const m = measureBox(data, info.width, info.height, info.channels, b.box, b.pad ?? 3);
      out.push({
        element: b.element,
        role: b.role,
        bg: m.bg,
        fg: m.fg,
        ratio: m.ratio,
        ratio_low: m.ratio_low,
        fg_assumed: m.fg_assumed
      });
    }
    res[key] = out;
  }

  fs.writeFileSync(outPath, JSON.stringify(res, null, 2));
  console.log(`Measured boxes for ${Object.keys(res).length} images -> ${outPath}`);
  for (const [k, list] of Object.entries(res)) {
    for (const o of list) {
      const flag = o.ratio < 3 ? " <-- below 3" : "";
      console.log(`  ${k} | ${o.element} (${o.role}) low=${o.ratio_low} est=${o.ratio}${flag}`);
    }
  }
}

async function runProfile(args) {
  const reportPath = args[0];
  let outPath = "profile.json";
  let sheetsPrefix = null;
  for (let i = 1; i < args.length; i++) {
    if (args[i] === "--out") outPath = args[++i];
    if (args[i] === "--sheets") sheetsPrefix = args[++i];
  }
  const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
  const profiles = [];

  for (const item of report) {
    if (!item.ok) continue;
    try {
      const img = sharp(item.file);
      const meta = await img.metadata();
      const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });
      const pal = extractPalette(data, info.width, info.height, info.channels);
      const probes = probeRegionContrasts(data, info.width, info.height, info.channels);

      // Summarize probes: highest contrast text (primary), lowest saturated-bg button/badge, lowest neutral secondary
      const sorted = [...probes].sort((a, b) => a.ratio_low - b.ratio_low);
      const satProbes = probes.filter((p) => p.bgSat >= 0.35);
      const neutralProbes = probes.filter((p) => p.bgSat < 0.35);

      profiles.push({
        idx: item.idx,
        category: item.category,
        pin_url: item.pin_url,
        file: item.file,
        filename: item.filename,
        alt: item.alt,
        width: meta.width,
        height: meta.height,
        format: meta.format,
        aspect: Math.round((meta.width / meta.height) * 100) / 100,
        palette: pal,
        probe_count: probes.length,
        probe_summary: {
          strongest: sorted.length ? sorted[sorted.length - 1] : null,
          median: sorted.length ? sorted[Math.floor(sorted.length / 2)] : null,
          weakest_neutral: neutralProbes.length
            ? neutralProbes.sort((a, b) => a.ratio_low - b.ratio_low)[0]
            : null,
          weakest_accent: satProbes.length
            ? satProbes.sort((a, b) => a.ratio_low - b.ratio_low)[0]
            : null,
          top_zone: probes.filter((p) => p.zone === "top").sort((a, b) => b.ratio - a.ratio)[0] || null,
          mid_zone: probes.filter((p) => p.zone === "mid").sort((a, b) => b.ratio - a.ratio)[0] || null,
          bottom_zone: probes.filter((p) => p.zone === "bottom").sort((a, b) => b.ratio - a.ratio)[0] || null
        }
      });
    } catch (err) {
      console.error(`Failed profiling ${item.idx}: ${err.message}`);
    }
  }

  fs.writeFileSync(outPath, JSON.stringify(profiles, null, 2));
  console.log(`Profiled ${profiles.length} images -> ${outPath}`);

  if (sheetsPrefix) {
    // Build crisp 5x2 contact sheets per category (10 images per sheet, 1500x920) for visual auditing
    const byCat = new Map();
    for (const p of profiles) {
      if (!byCat.has(p.category)) byCat.set(p.category, []);
      byCat.get(p.category).push(p);
    }
    const tileW = 360;
    const tileH = 340;
    const labelH = 26;
    const cols = 5;

    for (const [cat, list] of byCat.entries()) {
      const rows = Math.ceil(list.length / cols);
      const canvasW = cols * tileW;
      const canvasH = rows * (tileH + labelH);
      const composites = [];

      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = col * tileW;
        const y = row * (tileH + labelH);

        const thumb = await sharp(p.file)
          .resize(tileW - 12, tileH - 12, { fit: "inside", withoutEnlargement: false })
          .png()
          .toBuffer();

        const svg = Buffer.from(
          `<svg width="${tileW}" height="${labelH}">
            <rect width="${tileW}" height="${labelH}" fill="#18181b"/>
            <text x="8" y="18" font-family="sans-serif" font-size="14" font-weight="bold" fill="#f4f4f5">#${p.idx} (${p.width}x${p.height}, ${p.palette.polarity})</text>
          </svg>`
        );
        composites.push({ input: svg, left: x, top: y });
        composites.push({ input: thumb, left: x + 6, top: y + labelH + 6 });
      }

      const sheetFile = `${sheetsPrefix}-${cat}.png`;
      await sharp({
        create: { width: canvasW, height: canvasH, channels: 4, background: { r: 24, g: 24, b: 27, alpha: 1 } }
      })
        .composite(composites)
        .png()
        .toFile(sheetFile);
      console.log(`Wrote contact sheet: ${sheetFile}`);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [mode, ...rest] = process.argv.slice(2);
  if (mode === "boxes") {
    await runBoxes(rest);
  } else if (mode === "profile") {
    await runProfile(rest);
  } else {
    console.error("Usage:\n  node measure.mjs boxes <boxes.json> [--out out.json]\n  node measure.mjs profile <download-report.json> --out <profile.json> [--sheets prefix]");
    process.exit(1);
  }
}
