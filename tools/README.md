# VIXEN Tools

VIXEN provides two parallel toolchains with **exact rubric v1.1 mathematical parity**:
1. **Node.js automated pipeline (recommended, zero Python required)** — uses `sharp` (`npm install` inside `tools/`).
2. **Python scripts (original batch 02–04 toolchain)** — uses `numpy` and `Pillow` (`pip install numpy pillow`).

## Node.js Automated Pipeline (`tools/*.mjs`)

Install once:

```bash
cd tools
npm install
```

| File | Purpose |
|---|---|
| `fetch_manifest.mjs` | Downloads curated concept images from a manifest JSON into gitignored `raw-designs/<batch>/` with automatic `/originals/` -> `/736x/` fallback and `download-report.json`. |
| `measure.mjs` | Pixel-level palette quantization, polarity detection, contact-sheet generation (`profile` mode), and exact rubric v1.1 box contrast measurement (`boxes` mode). |
| `write_batch.mjs` | Automated schema v2.1 compiler: reads a batch spec JSON with normalized `0..1000` text boxes, samples full-resolution image pixels, builds the `evaluation` block via `evaluate.mjs`, flags missed boxes (`[WARN]`), and writes validated JSON records. |
| `evaluate.mjs` | Rubric v1.1 scoring engine (7 weights, `ratio_low` accessibility score, best-estimate `CF1`, `cf1_watchlist`, 69-point critical-failure cap, A/B/C readiness). |
| `validate_records.mjs` | Verifies every record in `dataset/records/` for schema 2.1 completeness, math reconciliation, `CF1` consistency, and duplicate IDs. |
| `build_index.mjs` | Regenerates `dataset/records/INDEX.md` and outputs exact empirical analytics (`dataset/dataset-stats.json`) directly from all records. |

### Quick commands

```bash
cd tools
npm run validate   # Validate every record in dataset/records/
npm run index      # Regenerate dataset/records/INDEX.md
npm run stats      # Print empirical dataset statistics JSON
```

See [`workflows/dataset-automation.md`](../workflows/dataset-automation.md) for the complete 7-stage Pinterest-to-VIXEN automation guide.

---

## Python Toolchain (`tools/*.py`)

Requires Python 3 with `numpy` and `Pillow` (`pip install numpy pillow`):

| File | Purpose |
|---|---|
| `contrast.py` | Measures text/icon contrast from explicit pixel boxes (rubric v1.1). Writes `contrast_final.json`, optional montage, and `--sheet` verification crops. |
| `evaluate.py` | Builds the `evaluation` block (exact mathematical parity with `evaluate.mjs`). |
| `gen_example.py` | Template for generating schema-2.1 records from `contrast_final.json`. |
| `validate_records.py` | Checks every record for completeness and consistency (parity with `validate_records.mjs`). |
| `example_boxes.json` | Example input for `contrast.py` and `measure.mjs boxes`. |
