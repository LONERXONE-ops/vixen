#!/usr/bin/env node
/**
 * Automated VIXEN schema-2.1 record compiler.
 * Takes a batch spec JSON where each entry specifies:
 *   - id, img_file, source_file, pin_url, title, category, attribution_visible_in_image, contains_third_party_content
 *   - boxes: [{ element, role ("primary"|"secondary"|"icon"), norm_box: [x0,y0,x1,y1] in 0..1000 (or pixel box) }]
 *   - color_roles, observed, interpretation, concept_work, components, system, build, pattern, related, lessons, tags, open_questions
 *   - judged: { purpose: [score, evidence], visual: [...], discipline: [...], usability: [...], consistency: [...], originality: [...] }
 *   - cue (boolean), icon_only_nav?, hover_only_labels?, cf_manual?
 *
 * Reads the actual image pixels via sharp, extracts the real quantized palette + saturated accents,
 * measures exact rubric v1.1 contrast ratios on every box, computes the evaluation block via evaluate.mjs,
 * and writes validated schema 2.1 JSON files into outDir.
 *
 * Usage: node write_batch.mjs <spec.json> <out_dir>
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { measureBox, extractPalette } from "./measure.mjs";
import { buildEval, CMETHOD, PMETHOD } from "./evaluate.mjs";

const [specPath, outDir] = process.argv.slice(2);
if (!specPath || !outDir) {
  console.error("Usage: node write_batch.mjs <spec.json> <out_dir>");
  process.exit(1);
}

const specs = JSON.parse(fs.readFileSync(specPath, "utf8"));
fs.mkdirSync(outDir, { recursive: true });

let warnings = 0;

for (const s of specs) {
  const { data, info } = await sharp(s.img_file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const pal = extractPalette(data, info.width, info.height, info.channels);

  const palettePairs = [
    ...pal.dominant.map((d) => [d.hex, `surface/tone (~${d.pct}%, lum ${d.lum})`]),
    ...pal.accents.map((a) => [a.hex, `saturated accent (~${a.pct}%, sat ${a.sat})`])
  ];

  const rawSamples = [];
  for (const b of s.boxes) {
    let pxBox;
    if (b.norm_box) {
      const [nx0, ny0, nx1, ny1] = b.norm_box;
      pxBox = [
        Math.round((nx0 / 1000) * info.width),
        Math.round((ny0 / 1000) * info.height),
        Math.round((nx1 / 1000) * info.width),
        Math.round((ny1 / 1000) * info.height)
      ];
    } else {
      pxBox = b.box;
    }
    const m = measureBox(data, info.width, info.height, info.channels, pxBox, b.pad ?? 2);
    if (m.ratio < 1.35) {
      warnings++;
      console.warn(`  [WARN] ${s.id} box "${b.element}" measured low contrast ratio=${m.ratio} (may have missed text; pxBox=${JSON.stringify(pxBox)})`);
    }
    rawSamples.push({
      element: b.element,
      role: b.role,
      bg: m.bg,
      fg: m.fg,
      ratio: m.ratio,
      ratio_low: m.ratio_low,
      fg_assumed: m.fg_assumed
    });
  }

  const { evaluation, samples } = buildEval(
    rawSamples,
    s.judged,
    Boolean(s.cue),
    s.cf_manual || [],
    Boolean(s.icon_only_nav),
    Boolean(s.hover_only_labels)
  );

  const rec = {
    id: s.id,
    schema_version: "2.1",
    type: "concept",
    discipline: "ui-design",
    title: s.title,
    category: s.category,
    source_files: [s.source_file],
    creator: null,
    source: s.pin_url || null,
    publication_date: null,
    license: "unknown",
    attribution_status: s.pin_url ? "pin-url-recorded-creator-unconfirmed" : "needs-user-input",
    attribution_visible_in_image: s.attribution_visible_in_image ?? null,
    contains_third_party_content: s.contains_third_party_content ?? null,
    measured: {
      image_dimensions: `${info.width}x${info.height}`,
      polarity: pal.polarity,
      palette_method: PMETHOD,
      palette: palettePairs,
      color_roles: s.color_roles,
      contrast_method: CMETHOD,
      contrast_samples: samples
    },
    observed: s.observed,
    interpretation: s.interpretation,
    concept_work: s.concept_work,
    components: s.components,
    system: s.system,
    build: s.build,
    pattern: s.pattern,
    evaluation,
    related: s.related || [],
    lessons: s.lessons,
    tags: s.tags,
    open_questions: s.open_questions || ["Creator confirmation and original design source?"]
  };

  const outFile = path.join(outDir, `${s.id}.json`);
  fs.writeFileSync(outFile, JSON.stringify(rec, null, 2) + "\n", "utf8");
  const sc = evaluation.scores;
  console.log(
    `${s.id} (${info.width}x${info.height} ${pal.polarity}) -> ` +
      `${sc.purpose.score}/${sc.visual.score}/${sc.discipline.score}/${sc.usability.score}/${sc.consistency.score}/${sc.originality.score}/${sc.accessibility.score} ` +
      `raw=${evaluation.raw_total} final=${evaluation.final_total} ready=${evaluation.readiness}` +
      (evaluation.critical_failures.length ? ` CF=[${evaluation.critical_failures.map((c) => c.code + (c.borderline ? "?" : "")).join(",")}]` : "")
  );
}

console.log(`Compiled ${specs.length} records into ${outDir} (box warnings: ${warnings})`);
