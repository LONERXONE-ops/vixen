#!/usr/bin/env node
/**
 * Check that every record in dataset/records is complete and internally consistent.
 * Exact parity with tools/validate_records.py plus schema 2.1 structural checks.
 * Usage: node validate_records.mjs ../dataset/records
 */
import fs from "node:fs";
import path from "node:path";
import { computeAcc, W, RUBRIC_VERSION, round1 } from "./evaluate.mjs";

const CURRENT_SCHEMA = "2.1";
const REQ_20 = [
  "id",
  "title",
  "type",
  "discipline",
  "category",
  "source_files",
  "creator",
  "source",
  "license",
  "attribution_status",
  "measured",
  "observed",
  "interpretation",
  "concept_work",
  "pattern",
  "evaluation",
  "lessons",
  "tags"
];
const REQ_21 = [...REQ_20, "components", "system", "build"];

function check(rec) {
  const errs = [];
  const ver = rec.schema_version || "1.0";
  if (ver === "1.0") {
    return { ver, errs: ["schema v1: no evaluation/pattern/components; needs upgrade"] };
  }

  const req = ver === "2.1" ? REQ_21 : REQ_20;
  for (const f of req) {
    if (!(f in rec)) errs.push(`missing field: ${f}`);
  }

  if (ver === "2.1") {
    if (!Array.isArray(rec.components) || rec.components.length === 0) {
      errs.push("components must be a non-empty array");
    }
    if (!rec.system || !Array.isArray(rec.system.shared_tokens) || !Array.isArray(rec.system.links)) {
      errs.push("system must have shared_tokens[] and links[]");
    }
    if (!rec.build || !["Low", "Medium", "High"].includes(rec.build.effort)) {
      errs.push(`build.effort must be Low, Medium, or High (got ${rec.build?.effort})`);
    }
  }

  const ev = rec.evaluation;
  if (ev) {
    if (ev.rubric_version !== RUBRIC_VERSION) {
      errs.push(`rubric_version ${ev.rubric_version} != ${RUBRIC_VERSION}`);
    }
    const sc = ev.scores || {};
    const expectedCats = Object.keys(W);
    const actualCats = Object.keys(sc);
    if (expectedCats.length !== actualCats.length || !expectedCats.every((c) => c in sc)) {
      errs.push("scores must contain exactly the 7 categories");
    } else {
      const pts = round1(Object.values(sc).reduce((s, v) => s + v.points, 0));
      if (Math.abs(pts - ev.raw_total) > 0.11) {
        errs.push(`raw_total ${ev.raw_total} != sum of points ${pts}`);
      }
      for (const [c, v] of Object.entries(sc)) {
        if (v.weight !== W[c]) errs.push(`${c}: weight ${v.weight} != ${W[c]}`);
        const expectedPts = round1((v.score / 5) * W[c]);
        if (Math.abs(expectedPts - v.points) > 0.11) {
          errs.push(`${c}: points ${v.points} do not match score ${v.score}`);
        }
        if (c !== "accessibility" && (!v.evidence || v.evidence.length === 0)) {
          errs.push(`${c}: judged score without evidence`);
        }
      }
      const cf = ev.critical_failures || [];
      const exp = cf.length ? Math.min(ev.raw_total, 69.0) : ev.raw_total;
      if (Math.abs(exp - ev.final_total) > 0.11) {
        errs.push(`final_total ${ev.final_total} != expected ${exp}`);
      }
      const band = ev.final_total >= 80 ? "A" : ev.final_total >= 60 ? "B" : "C";
      if (band !== ev.readiness) {
        errs.push(`readiness ${ev.readiness} != ${band}`);
      }
      const samples = rec.measured?.contrast_samples || [];
      if (samples.length) {
        const a = computeAcc(samples, true, false, false, "ratio_low").sc;
        const stored = sc.accessibility.score;
        const evList = sc.accessibility.evidence || [];
        if (stored > a && !evList.some((e) => e.includes("Capped") || e.includes("cue"))) {
          errs.push(`accessibility ${stored} higher than recomputed ${a}`);
        }
        const bad = samples.some((s) => s.role === "primary" && s.ratio < 3.0);
        const hasCF1 = cf.some((c) => c.code === "CF1");
        if (bad !== hasCF1) {
          errs.push(`CF1 flag (${hasCF1}) does not match samples (${bad})`);
        }
      }
    }
  }
  return { ver, errs };
}

const dir = process.argv[2] || "../dataset/records";
const files = fs
  .readdirSync(dir)
  .filter((f) => /^vixen-.*\.json$/.test(f))
  .sort();

let badCount = 0;
const seenIds = new Set();
const rows = [];

for (const f of files) {
  const full = path.join(dir, f);
  const rec = JSON.parse(fs.readFileSync(full, "utf8"));
  const { ver, errs } = check(rec);
  if (seenIds.has(rec.id)) errs.push(`duplicate id: ${rec.id}`);
  seenIds.add(rec.id);
  rows.push({ id: rec.id || f, ver, errs });
  if (errs.length && ver !== "1.0") badCount++;
}

for (const r of rows) {
  const status = r.errs.length === 0 ? "OK" : r.ver === "1.0" ? "UPGRADE" : "ERROR";
  console.log(`${r.id}  schema ${r.ver.padEnd(4)} ${status}${r.errs.length ? "  - " + r.errs.join("; ") : ""}`);
}

const nCur = rows.filter((r) => r.ver === CURRENT_SCHEMA && r.errs.length === 0).length;
const nV1 = rows.filter((r) => r.ver === "1.0").length;
const nV20 = rows.filter((r) => r.ver === "2.0").length;
console.log(
  `\n${rows.length} records; ${nCur} fully valid at schema ${CURRENT_SCHEMA}; ${nV1} at v1.0; ${nV20} at v2.0; ${badCount} with errors`
);
process.exit(badCount ? 1 : 0);
