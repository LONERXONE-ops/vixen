#!/usr/bin/env node
/**
 * Regenerates dataset/records/INDEX.md and computes empirical statistics across all VIXEN records.
 * Usage:
 *   node build_index.mjs ../dataset/records ../dataset/records/INDEX.md [--stats ../dataset/dataset-stats.json]
 *   node build_index.mjs ../dataset/records --stats-only
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const recordsDir = args[0] || "../dataset/records";
const statsOnly = args.includes("--stats-only");
const outIndex = !statsOnly ? args[1] || path.join(recordsDir, "INDEX.md") : null;
const statsIdx = args.indexOf("--stats");
const statsPath = statsIdx !== -1 ? args[statsIdx + 1] : null;

const files = fs
  .readdirSync(recordsDir)
  .filter((f) => /^vixen-ui-\d+\.json$/.test(f))
  .sort();

const records = files.map((f) => JSON.parse(fs.readFileSync(path.join(recordsDir, f), "utf8")));

const batches = [
  { label: "Batch 05 (Pinterest automation, schema v2.1)", min: 47, max: 999 },
  { label: "Batch 04 (schema v2.1)", min: 31, max: 46 },
  { label: "Batch 03 (schema v2.1)", min: 20, max: 30 },
  { label: "Batch 02 (schema v2.1)", min: 10, max: 19 },
  { label: "Batch 01 (schema v1.0, legacy)", min: 1, max: 9 }
];

const numId = (id) => parseInt(id.replace("vixen-ui-", ""), 10);

const scored = records.filter((r) => r.evaluation && r.evaluation.scores);
const accDist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
const readinessDist = { A: 0, B: 0, C: 0 };
const effortDist = { Low: 0, Medium: 0, High: 0 };
const categoryCounts = {};
const failureModeCounts = {};
const cfRecords = [];
const readinessA = [];
const readinessC = [];
let under3Count = 0;
let finalSum = 0;
const catScoreSums = {
  purpose: 0,
  visual: 0,
  discipline: 0,
  usability: 0,
  consistency: 0,
  originality: 0,
  accessibility: 0
};

for (const r of scored) {
  const ev = r.evaluation;
  const sc = ev.scores;
  accDist[sc.accessibility.score] = (accDist[sc.accessibility.score] || 0) + 1;
  readinessDist[ev.readiness] = (readinessDist[ev.readiness] || 0) + 1;
  if (r.build?.effort) effortDist[r.build.effort] = (effortDist[r.build.effort] || 0) + 1;
  finalSum += ev.final_total;
  for (const k of Object.keys(catScoreSums)) catScoreSums[k] += sc[k].score;

  const topCat = (r.category || "other").split("/")[0].trim().toLowerCase();
  categoryCounts[topCat] = (categoryCounts[topCat] || 0) + 1;

  const samples = r.measured?.contrast_samples || [];
  if (samples.some((s) => s.ratio_low < 3.0)) under3Count++;

  if (ev.critical_failures?.length) {
    const codes = ev.critical_failures.map((c) => c.code + (c.borderline ? "?" : "")).join(",");
    cfRecords.push(`${r.id}(${codes})`);
  }
  if (ev.readiness === "A") readinessA.push(r.id);
  if (ev.readiness === "C") readinessC.push(r.id);

  for (const fm of r.pattern?.failure_modes || []) {
    const norm = fm.toLowerCase().trim();
    failureModeCounts[norm] = (failureModeCounts[norm] || 0) + 1;
  }
}

const meanFinal = scored.length ? Math.round((finalSum / scored.length) * 10) / 10 : 0;
const catMeans = {};
for (const [k, sum] of Object.entries(catScoreSums)) {
  catMeans[k] = scored.length ? Math.round((sum / scored.length) * 100) / 100 : 0;
}

const stats = {
  total_records: records.length,
  schema_v21_count: records.filter((r) => r.schema_version === "2.1").length,
  schema_v20_count: records.filter((r) => r.schema_version === "2.0").length,
  schema_v10_count: records.filter((r) => !r.schema_version || r.schema_version === "1.0").length,
  scored_count: scored.length,
  mean_final_score: meanFinal,
  category_means: catMeans,
  accessibility_distribution: accDist,
  under_3_conservative_count: under3Count,
  under_3_conservative_pct: scored.length ? Math.round((under3Count / scored.length) * 1000) / 10 : 0,
  critical_failure_count: cfRecords.length,
  critical_failure_pct: scored.length ? Math.round((cfRecords.length / scored.length) * 1000) / 10 : 0,
  readiness_distribution: readinessDist,
  readiness_a_ids: readinessA,
  readiness_c_ids: readinessC,
  effort_distribution: effortDist,
  top_categories: Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])
};

console.log(JSON.stringify(stats, null, 2));
if (statsPath) fs.writeFileSync(statsPath, JSON.stringify(stats, null, 2));

if (outIndex) {
  const lines = [
    "# VIXEN Dataset Index",
    "",
    `Score order: purpose / visual / discipline / usability / consistency / originality / accessibility (each 0-5). Rubric: \`evaluation/concept-rubric.md\` (v1.1). Total records: **${records.length}** (${stats.scored_count} scored under rubric v1.1; ${stats.schema_v21_count} at schema v2.1).`,
    ""
  ];

  for (const b of batches) {
    const list = records.filter((r) => {
      const n = numId(r.id);
      return n >= b.min && n <= b.max;
    });
    if (!list.length) continue;

    lines.push(`## ${b.label}`);
    if (b.min === 1 && list.every((r) => !r.evaluation)) {
      lines.push(
        "vixen-ui-001 to vixen-ui-009 predate the rubric and lack source images for pixel contrast measurement; they remain at schema v1.0 until original images are supplied."
      );
      lines.push("");
      continue;
    }

    lines.push("| ID | Concept | Scores | Raw | Final | Ready | Critical | Schema |");
    lines.push("|---|---|---|---|---|---|---|---|");
    for (const r of list) {
      const ev = r.evaluation;
      const sc = ev?.scores;
      const scoreStr = sc
        ? `${sc.purpose.score}/${sc.visual.score}/${sc.discipline.score}/${sc.usability.score}/${sc.consistency.score}/${sc.originality.score}/${sc.accessibility.score}`
        : "-";
      const cf =
        ev?.critical_failures?.length
          ? ev.critical_failures.map((c) => c.code + (c.borderline ? "?" : "")).join(", ")
          : "-";
      const title = r.title.length > 88 ? r.title.slice(0, 85) + "..." : r.title;
      lines.push(
        `| ${r.id} | ${title} | ${scoreStr} | ${ev ? ev.raw_total.toFixed(1) : "-"} | ${ev ? ev.final_total.toFixed(1) : "-"} | ${ev ? ev.readiness : "-"} | ${cf} | ${r.schema_version || "1.0"} |`
      );
    }
    lines.push("");
  }

  lines.push("`?` after a critical-failure code marks a borderline measurement (within 0.4 of the threshold). Contrast values are measured from compressed web images.");
  lines.push("");

  // List families dynamically
  const famDir = path.resolve(recordsDir, "../families");
  if (fs.existsSync(famDir)) {
    const fams = fs.readdirSync(famDir).filter((f) => f.endsWith(".md")).sort();
    lines.push("## Families");
    for (const f of fams) {
      lines.push(`- \`families/${f}\``);
    }
    lines.push("");
  }

  lines.push(`## Empirical summary (${stats.scored_count} scored records)`);
  lines.push(
    `1. **Accessibility distribution:** score 1 in ${accDist[1]}, score 2 in ${accDist[2]}, score 3 in ${accDist[3]}, score 4 in ${accDist[4]}, score 5 in ${accDist[5]}. **${under3Count} of ${stats.scored_count} (${stats.under_3_conservative_pct}%)** have at least one primary or secondary text element below 3:1 on the conservative measure.`
  );
  lines.push(
    `2. **Mean final score:** **${meanFinal}** (Readiness A: ${readinessDist.A}, B: ${readinessDist.B}, C: ${readinessDist.C}).`
  );
  lines.push(
    `3. **Critical failures (CF1+):** ${cfRecords.length} of ${stats.scored_count} (${stats.critical_failure_pct}%). Readiness A records: ${readinessA.join(", ") || "none"}.`
  );
  lines.push(
    `4. **Category averages (0-5):** purpose ${catMeans.purpose}, visual ${catMeans.visual}, discipline ${catMeans.discipline}, usability ${catMeans.usability}, consistency ${catMeans.consistency}, originality ${catMeans.originality}, accessibility ${catMeans.accessibility}.`
  );
  lines.push(
    `5. **Build effort breakdown (schema 2.1):** Low ${effortDist.Low}, Medium ${effortDist.Medium}, High ${effortDist.High}.`
  );
  lines.push("");

  fs.writeFileSync(outIndex, lines.join("\n"));
  console.log(`Updated ${outIndex}`);
}
