# Workflow: Automated Pinterest-to-VIXEN Dataset Pipeline

This workflow automates collecting UI concept images from Pinterest (or any curated design source), extracting pixel-level palettes and rubric v1.1 contrast ratios, compiling validated schema v2.1 records, and promoting lessons into component families and `knowledge/`.

> **Integrity Rule:** Never commit raw third-party concept images to git. Keep all downloaded images inside `raw-designs/` (gitignored). Always visually inspect full-resolution images and audit box measurements before writing records.

## Prerequisites
- Node.js 20+ (tested on Node v26.13.1)
- Install pipeline dependencies once:
  ```bash
  cd tools
  npm install
  ```

## Stage 1: Curate Concept Pins into a Manifest
Browse Pinterest (or another showcase) across underrepresented or target UI categories and save a deduplicated manifest JSON to `raw-designs/<manifest>.json`:

```json
[
  {
    "idx": "01",
    "category": "dashboard-saas",
    "pin_url": "https://www.pinterest.com/pin/...",
    "image_url": "https://i.pinimg.com/originals/...",
    "alt": "Short descriptive hint"
  }
]
```

## Stage 2: Download Images Locally (Gitignored)
```bash
cd tools
node fetch_manifest.mjs ../raw-designs/pinterest-manifest.json ../raw-designs/batch-06
```
- Automatically falls back from `/originals/` to `/736x/` when needed, skips tiny/corrupt responses, and writes `raw-designs/batch-06/download-report.json`.

## Stage 3: Pixel Profiling & Visual Contact Sheets
```bash
cd tools
node measure.mjs profile ../raw-designs/batch-06/download-report.json \
  --out ../raw-designs/batch-06/profile.json \
  --sheets ../raw-designs/batch-06/sheet
```
- Extracts exact pixel dimensions, dark/light polarity, quantized dominant surfaces, saturated accent hues, and region contrast probes.
- Generates crisp category contact sheets (`sheet-<category>.png`) for visual auditing.
- **Audit the contact sheets before analysis:** Reject exact duplicates of existing records, blurry thumbnails, ads, and empty lorem-ipsum wireframes.

## Stage 4: Deep Visual Inspection & Batch Spec Authoring
For each kept image:
1. Open the full-resolution image (`raw-designs/batch-06/img-XX.*`).
2. Identify 4–6 representative text/CTA/icon elements (at least 2 `primary`, 1–2 `secondary`) with tight normalized bounding boxes `[x0, y0, x1, y1]` in `0..1000` coordinates.
3. Document strictly separated `observed` facts vs. `interpretation`, `components` (with `connects_to`), `system` (`shared_tokens` + `links`), `build` (`effort`, `approach`, `risks`), `pattern` (`use_when`, `avoid_when`, `must_preserve`, `free_to_vary`, `adaptation_examples`, `failure_modes`), and calibrated rubric v1.1 judged scores with cited evidence.
4. Keep `creator: null`, `license: "unknown"`, record the verified pin URL in `pin_url` (`source`), and log any visible marks in `attribution_visible_in_image`.

## Stage 5: Pixel-Measure Contrast & Compile Schema v2.1 Records
```bash
cd tools
node write_batch.mjs <path-to-spec.json> ../dataset/records
```
- Measures exact rubric v1.1 `ratio_low` (top ~4% tail), `ratio` (top ~1.5% tail + saturated peak-pixel white/black assumption), `near_threshold`, accessibility score, `CF1`, `cf1_watchlist`, 69-point cap, and Readiness A/B/C band directly from full-res image pixels.
- **Zero-warning gate:** If any box prints `[WARN]` (`ratio < 1.35`, meaning the box missed its text), refine `norm_box` coordinates and re-run until `box warnings: 0`.

## Stage 6: Validate, Rebuild Index & Sync Empirical Stats
```bash
cd tools
node validate_records.mjs ../dataset/records
node build_index.mjs ../dataset/records ../dataset/records/INDEX.md --stats ../dataset/dataset-stats.json
```
- Confirm **0 validation errors** across all records.

## Stage 7: Promote Patterns to Families & Knowledge
1. Update or add the relevant component family page in `dataset/families/`.
2. When new batches reveal recurring contrast traps, layout invariants, or anti-patterns across >= 3 records, promote those lessons into `knowledge/`, `core/`, and `README.md`.
