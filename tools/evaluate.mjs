/**
 * VIXEN evaluation builder (rubric v1.1) - Node.js port with exact parity to tools/evaluate.py.
 */
export const W = {
  purpose: 15,
  visual: 20,
  discipline: 20,
  usability: 15,
  consistency: 10,
  originality: 10,
  accessibility: 10
};

export const RUBRIC_VERSION = "1.1";

export const CMETHOD =
  "Estimated from compressed images. Background = dominant color in a box around the text. " +
  "ratio_low = conservative estimate (mean of the most distant ~4% of pixels). " +
  "ratio = best estimate (mean of the most distant ~1.5% of pixels; for text on a saturated background " +
  "that appears near-white or near-black, the text is assumed pure white or black, because anti-aliasing " +
  "of small text otherwise understates the contrast). Accessibility scores use ratio_low; critical failure " +
  "CF1 uses ratio. Gradient or photo backgrounds are measured one text line at a time. Values within 0.4 " +
  "of a threshold are borderline and should be verified in the source file.";

export const PMETHOD =
  "Pixel quantization of the supplied image plus saturated-pixel hue medians via sharp raw RGBA sampling. " +
  "Approximate (compressed web image). Items marked 'approx' were judged by eye.";

export function computeAcc(samples, cue, iconOnlyNav = false, hoverOnlyLabels = false, key = "ratio_low") {
  const prim = samples.filter((s) => s.role === "primary").map((s) => s[key]);
  const sec = samples.filter((s) => s.role === "secondary").map((s) => s[key]);
  const ico = samples.filter((s) => s.role === "icon").map((s) => s[key]);

  const pm = prim.length ? Math.min(...prim) : null;
  const sm = sec.length ? Math.min(...sec) : null;
  const im = ico.length ? Math.min(...ico) : null;

  let sc;
  if (pm === null) {
    if (im !== null && im >= 3 && cue) sc = 4;
    else if (im !== null && im >= 3) sc = 3;
    else sc = 2;
  } else if (pm < 3) {
    sc = 1;
  } else if (pm < 4.5) {
    sc = 2;
  } else {
    const okI = im === null || im >= 3;
    if ((sm === null || sm >= 4.5) && okI && cue) sc = 5;
    else if ((sm === null || sm >= 3) && okI && cue) sc = 4;
    else sc = 3;
  }

  let capped = false;
  if ((iconOnlyNav || hoverOnlyLabels) && sc > 3) {
    sc = 3;
    capped = true;
  }
  return { sc, pm, sm, im, capped };
}

export function round1(n) {
  return Math.round(n * 10) / 10;
}

export function buildEval(
  samplesRaw,
  judged,
  cue,
  cfManual = [],
  iconOnlyNav = false,
  hoverOnlyLabels = false
) {
  const samples = samplesRaw.map((raw) => {
    const s = { ...raw };
    s.near_threshold = [3.0, 4.5].some((t) => Math.abs(s.ratio - t) <= 0.4);
    delete s.old_ratio;
    return s;
  });

  const { sc: a, pm, sm, im, capped } = computeAcc(samples, cue, iconOnlyNav, hoverOnlyLabels, "ratio_low");
  const { sc: aEst } = computeAcc(samples, cue, iconOnlyNav, hoverOnlyLabels, "ratio");

  const fmt = (v) => (v === null ? "n/a" : v);
  let aev = `Scored on conservative values: primary text min ${fmt(pm)}:1; secondary text min ${fmt(sm)}:1; icon min ${fmt(im)}:1; non-color state cue: ${cue}.`;
  if (capped) {
    aev += " Capped at 3: meaning depends on icon recognition or hover-only labels.";
  }
  if (aEst !== a) {
    aev += ` Using best-estimate values the score would be ${aEst}; the measurement is within error of a threshold.`;
  }

  const scores = {};
  for (const [cat, [sc, ev]] of Object.entries(judged)) {
    scores[cat] = {
      score: sc,
      weight: W[cat],
      points: round1((sc / 5) * W[cat]),
      evidence: Array.isArray(ev) ? ev : [ev],
      basis: "judged"
    };
  }
  scores.accessibility = {
    score: a,
    weight: 10,
    points: round1((a / 5) * 10),
    evidence: [aev],
    basis:
      "computed from measured contrast + cue flag (scope: contrast and non-color cues only; touch targets, motion and screen-reader support cannot be assessed from a static image)"
  };

  const rawTotal = round1(Object.values(scores).reduce((sum, v) => sum + v.points, 0));

  const cfs = [];
  const bad = samples.filter((s) => s.role === "primary" && s.ratio < 3.0);
  if (bad.length) {
    cfs.push({
      code: "CF1",
      description: "A primary text/label measures below 3:1 contrast (best estimate)",
      borderline: bad.every((s) => s.ratio >= 2.6),
      detail: bad.map((s) => `${s.element}: ${s.ratio_low}-${s.ratio}:1`)
    });
  }
  const watch = samples.filter((s) => s.role === "primary" && s.ratio_low < 3.0 && s.ratio >= 3.0);
  for (const c of cfManual) cfs.push(c);

  const finalTotal = cfs.length ? Math.min(rawTotal, 69.0) : rawTotal;
  const readiness = finalTotal >= 80 ? "A" : finalTotal >= 60 ? "B" : "C";

  const evaluation = {
    rubric_version: RUBRIC_VERSION,
    scores,
    raw_total: rawTotal,
    critical_failures: cfs,
    cf1_watchlist: watch.map(
      (s) => `${s.element}: ${s.ratio_low}-${s.ratio}:1 (conservative value below 3, best estimate above)`
    ),
    final_total: finalTotal,
    cap_applied: cfs.length > 0 && rawTotal > 69,
    readiness,
    readiness_key:
      "A = ship with minor adjustments (>=80, no critical failure); B = needs specific fixes (60-79); C = rethink (<60)",
    scope: "Scored as presented in a static image. States, motion and behavior that are not shown are not scored as present."
  };

  return { evaluation, samples };
}

export function J(p, v, d, u, c, o, ev) {
  return {
    purpose: [p, ev[0]],
    visual: [v, ev[1]],
    discipline: [d, ev[2]],
    usability: [u, ev[3]],
    consistency: [c, ev[4]],
    originality: [o, ev[5]]
  };
}
