import { joinBarNames, sortByScoreHighToLow, gradePalette, paletteAppearance, DEFAULT_PALETTE, mixHex, MOTION_MS, motionEase, allowMotion } from './lib.js';

function cssVar(name, fallback) {
  try {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  } catch {
    return fallback;
  }
}
function chartColors() {
  return {
    wash: cssVar('--chart-wash', '#f2f7f6'),
    ink: cssVar('--chart-ink', '#25574e'),
    bar: cssVar('--chart-bar', '#77A99F'),
    outline: cssVar('--chart-outline', 'rgba(21,49,58,.35)'),
    grid: cssVar('--chart-grid', '#dbe5e7'),
    gridStrong: cssVar('--chart-grid-strong', '#96aeb1'),
    axis: cssVar('--chart-axis', '#536973'),
    ref: cssVar('--chart-ref', '#6750a1'),
    curve: cssVar('--chart-curve', '#3a5560')
  };
}

const LEFT = 43;
const RIGHT = 15;
const TOP = 19;
const BOTTOM = 44;
const maxLabels = 8;

const NICE_MANTISSAS = [1, 2, 5];

export function tickDecimals(step) {
  if (!Number.isFinite(step) || step <= 0) return 0;
  const n = Number(step.toPrecision(12));
  if (n >= 1) return 0;
  const exp = Math.floor(Math.log10(n));
  return Math.max(0, -exp);
}

export function formatTickValue(value, decimals) {
  return Number(value.toFixed(decimals)).toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function countTicks(lo, hi, step) {
  const startK = Math.ceil(lo / step - 1e-12);
  const endK = Math.floor(hi / step + 1e-12);
  return Math.max(0, endK - startK + 1);
}

export function niceTickStep(lo, hi, targetCount, maxCount = maxLabels) {
  const range = hi - lo;
  if (!(range > 0) || !Number.isFinite(range)) return null;
  const target = Math.max(1, targetCount);
  const cap = Math.max(1, maxCount);
  const rough = range / target;
  const exp0 = Math.floor(Math.log10(rough));
  const candidates = [];
  for (let e = exp0 - 2; e <= exp0 + 2; e++) {
    const pow = 10 ** e;
    for (const m of NICE_MANTISSAS) candidates.push(m * pow);
  }
  let best = null, bestScore = Infinity;
  for (const step of candidates) {
    if (!(step > 0) || !Number.isFinite(step)) continue;
    const n = countTicks(lo, hi, step);
    if (n < 1) continue;
    const over = n > cap ? (n - cap) * 100 : 0;
    const under = n < 2 && cap >= 2 ? 50 : 0;
    const score = over + under + Math.abs(n - target);
    if (score < bestScore || (score === bestScore && step > best)) {
      bestScore = score;
      best = step;
    }
  }
  return best;
}

export function niceAxisTicks(lo, hi, targetCount, maxCount = maxLabels) {
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return [];
  if (lo === hi) {
    const s = Number(lo).toString();
    const decimals = s.includes('e') || s.includes('E') ? tickDecimals(Math.abs(lo) || 1) : (s.split('.')[1] || '').length;
    return [{value: lo, label: formatTickValue(lo, decimals)}];
  }
  const loV = Math.min(lo, hi), hiV = Math.max(lo, hi);
  const step = niceTickStep(loV, hiV, targetCount, maxCount);
  if (!step) return [];
  const decimals = tickDecimals(step);
  const startK = Math.ceil(loV / step - 1e-12);
  const endK = Math.floor(hiV / step + 1e-12);
  const ticks = [];
  for (let k = startK; k <= endK; k++) {
    const value = Number((k * step).toFixed(decimals));
    if (value < loV - step * 1e-12 || value > hiV + step * 1e-12) continue;
    ticks.push({value, label: formatTickValue(value, decimals)});
  }
  return ticks;
}



export function weightedQuantile(values, weights, n, p) {
  if (!values?.length || !(n > 0)) return NaN;
  if (n <= 1 || values.length === 1) return values[0];
  const h = p * (n - 1);
  const lo = Math.floor(h);
  const frac = h - lo;
  let acc = 0, a, b;
  for (let i = 0; i < values.length; i++) {
    acc += weights[i];
    if (a === undefined && acc > lo) a = values[i];
    if (b === undefined && acc > lo + 1) { b = values[i]; break; }
  }
  if (a === undefined) a = values[values.length - 1];
  if (b === undefined) b = a;
  return a + frac * (b - a);
}

export function weightedMeanSdIqr(values, weights) {
  let n = 0;
  for (const w of weights || []) n += w;
  if (!(n > 0) || !values?.length) return {n: 0, mean: NaN, sd: 0, iqr: 0};
  let sum = 0;
  for (let i = 0; i < values.length; i++) sum += (weights[i] || 0) * values[i];
  const mean = sum / n;
  let varSum = 0;
  for (let i = 0; i < values.length; i++) {
    const d = values[i] - mean;
    varSum += (weights[i] || 0) * d * d;
  }
  const sd = n > 1 ? Math.sqrt(varSum / (n - 1)) : 0;
  const iqr = n > 1
    ? weightedQuantile(values, weights, n, 0.75) - weightedQuantile(values, weights, n, 0.25)
    : 0;
  return {n, mean, sd, iqr};
}

export function silvermanBandwidth(values, weights, range = 0) {
  const {n, sd, iqr} = weightedMeanSdIqr(values, weights);
  let scale = Math.min(sd, iqr / 1.34);
  if (!(scale > 0)) scale = sd;
  if (!(scale > 0)) scale = 0.1 * Math.abs(range);
  if (!(scale > 0) || !(n > 0)) return 0;
  return 0.9 * scale * n ** -0.2;
}

const INV_SQRT_2PI = 1 / Math.sqrt(2 * Math.PI);

export function gaussianKdeDensity(x, values, weights, h, n) {
  if (!(h > 0) || !(n > 0)) return 0;
  const invH = 1 / h;
  let s = 0;
  const cutoff = 5 * h;
  for (let i = 0; i < values.length; i++) {
    const d = x - values[i];
    if (Math.abs(d) > cutoff) continue;
    const z = d * invH;
    s += (weights[i] || 0) * Math.exp(-0.5 * z * z);
  }
  return (s * INV_SQRT_2PI * invH) / n;
}

export function histogramDensityCurve({values, counts, n, lo, hi, bars, samples = 200}) {
  const weights = (values || []).map((_, j) => (counts?.[j + 1] ?? 0) - (counts?.[j] ?? 0));
  const range = hi - lo;
  const h = silvermanBandwidth(values, weights, range);
  const binWidth = bars > 0 && range > 0 ? range / bars : 0;
  if (!(h > 0) || !(binWidth > 0) || !(n > 0) || !values?.length) {
    return {h, binWidth, xs: [], ys: [], peak: 0, n: n || 0};
  }
  const pad = 3 * h;
  const start = lo - pad, end = hi + pad;
  const count = Math.max(2, Math.round(samples) || 200);
  const xs = [], ys = [];
  let peak = 0;
  for (let i = 0; i < count; i++) {
    const x = start + (end - start) * (i / (count - 1));
    const y = n * binWidth * gaussianKdeDensity(x, values, weights, h, n);
    xs.push(x);
    ys.push(y);
    if (y > peak) peak = y;
  }
  return {h, binWidth, xs, ys, peak, n};
}

export const BAR_WIDTH_IDS = ['auto', '1', '2', '5', '10'];

export function histogramBarCount(n, width = 'auto') {
  const auto = Math.max(8, Math.min(42, Math.ceil(Math.sqrt(Math.max(0, n || 0)) * 2.4)));
  if (width == null || width === '' || width === 'auto') return auto;
  const pct = Number(width);
  if (!Number.isFinite(pct) || pct <= 0) return auto;
  return Math.max(1, Math.round(100 / pct));
}


export function barTipSegments(indices, cuts, labels, highFirst) {
  if (!indices?.length) return [];
  if (!cuts?.length || !labels?.length) return [{kind: 'whole', indices}];
  const segs = [];
  for (let g = 0; g < labels.length; g++) {
    const lo = cuts[g], hi = cuts[g + 1];
    const part = indices.filter(j => j >= lo && j < hi);
    if (part.length) segs.push({grade: g, label: labels[g], indices: part});
  }
  if (segs.length <= 1) return [{kind: 'whole', indices, label: segs[0]?.label, grade: segs[0]?.grade}];
  const ordered = highFirst ? [...segs].reverse() : segs;
  if (ordered.length === 2) {
    return [
      {kind: 'left', arrow: '←', ...ordered[0]},
      {kind: 'right', arrow: '→', ...ordered[1]}
    ];
  }
  return ordered.map(s => ({kind: 'grade', ...s}));
}

export function snapCutT(gapT, cut, barValues) {
  if (!barValues?.length || !Number.isFinite(gapT)) return gapT;
  const bars = barValues.length;
  const bin = Math.min(bars - 1, Math.max(0, Math.floor(gapT * bars)));
  const indices = barValues[bin];
  if (!indices?.length) return gapT;
  let below = 0, above = 0;
  for (const j of indices) {
    if (j < cut) below++;
    else above++;
  }
  if (below && !above) return (bin + 1) / bars;
  if (above && !below) return bin / bars;
  return gapT;
}

function lerp(a, b, t) { return a + (b - a) * t; }

function lerpSwatch(a, b, t) {
  if (!a || !b) return b || a;
  return {
    bar: mixHex(a.bar, b.bar, t),
    wash: mixHex(a.wash, b.wash, t),
    ink: mixHex(a.ink, b.ink, t),
    line: mixHex(a.line, b.line, t)
  };
}

function visualsDiffer(a, b) {
  if (!a || !b) return !!b;
  if (a.highFirst !== b.highFirst) return true;
  if (!!a.cutT !== !!b.cutT || (a.cutT && a.cutT.length !== b.cutT.length)) return true;
  if (a.cutT && b.cutT && a.cutT.some((t, i) => Math.abs(t - b.cutT[i]) > 1e-6)) return true;
  if (a.palette.length !== b.palette.length) return true;
  if (a.palette.some((s, i) => s.bar !== b.palette[i].bar)) return true;
  if (!!a.referenceT !== !!b.referenceT || (a.referenceT && b.referenceT && (
    a.referenceT.length !== b.referenceT.length ||
    a.referenceT.some((t, i) => Math.abs(t - b.referenceT[i]) > 1e-6)
  ))) return true;
  return a.showReference !== b.showReference;
}

function interpolateVisual(from, to, e) {
  const sameCuts = from.cutT && to.cutT && from.cutT.length === to.cutT.length;
  const samePalette = from.palette.length === to.palette.length;
  const sameRef = from.referenceT && to.referenceT && from.referenceT.length === to.referenceT.length;
  return {
    highFirst: to.highFirst,
    poseFrom: from,
    poseTo: to,
    flipE: e,
    cutT: sameCuts ? from.cutT.map((t, i) => lerp(t, to.cutT[i], e)) : to.cutT,
    palette: samePalette ? to.palette.map((s, i) => lerpSwatch(from.palette[i], s, e)) : to.palette,
    labels: to.labels,
    showReference: to.showReference,
    referenceT: sameRef ? from.referenceT.map((t, i) => lerp(t, to.referenceT[i], e)) : to.referenceT
  };
}

export class ScorePlot {
  constructor(host, canvas, handles, summary, onCut, options = {}) {
    Object.assign(this, {host, canvas, handles, summary, onCut,
      tip: options.tip, studentsAt: options.studentsAt || (() => [])});
    this.highFirst = false;
    this.barWidth = 'auto';
    this.showCurve = true;
    this.scheme = DEFAULT_PALETTE;
    this.hits = [];
    this.openBar = null;
    this.visual = null;
    this.targetVisual = null;
    this.motionRaf = 0;
    new ResizeObserver(() => this.draw()).observe(host);
    this.bindPointer();
  }

  set(dataset, cuts, reference, labels, showReference, highFirst) {
    const datasetChanged = this.dataset !== dataset;
    if (datasetChanged) {
      this.dataset = dataset;
      if (dataset) this.prepare();
    }
    this.cuts = cuts ? [...cuts] : null;
    this.reference = reference;
    this.labels = labels;
    this.showReference = showReference;
    if (this.highFirst !== !!highFirst) this.hideTip();
    this.highFirst = !!highFirst;
    this.host.dataset.highFirst = this.highFirst ? '1' : '0';
    this.host.dataset.barWidth = String(this.barWidth || 'auto');
    this.host.dataset.cuts = this.cuts ? this.cuts.join(',') : '';
    this.host.dataset.reference = this.reference ? this.reference.join(',') : '';
    this.host.dataset.palette = this.scheme || DEFAULT_PALETTE;
    const target = this.snapshot();
    if (target) this.host.dataset.gradeColors = target.palette.map(s => s.bar).join(',');
    this.targetVisual = target;
    this.syncHandles();

    const from = this.visual;
    const canAnimate = !this.drag && !datasetChanged && allowMotion() && from && target
      && from.cutT && target.cutT && from.cutT.length === target.cutT.length
      && from.palette.length === target.palette.length;
    if (canAnimate && visualsDiffer(from, target)) {
      this.fromVisual = from;
      this.motionStart = performance.now();
      if (!this.motionRaf) this.motionRaf = requestAnimationFrame(now => this.tickMotion(now));
      this.host.dataset.animating = '1';
    } else {
      this.stopMotion();
      this.visual = target;
      this.draw();
    }
    this.describe();
  }

  snapshot() {
    if (!this.dataset) return null;
    return {
      highFirst: this.highFirst ? 1 : 0,
      cutT: this.cutTs(this.cuts),
      palette: this.labels?.length ? gradePalette(this.labels.length, this.scheme, paletteAppearance()) : [],
      labels: this.labels ? [...this.labels] : [],
      showReference: !!this.showReference,
      referenceT: this.cutTs(this.reference)
    };
  }

  cutAtT(cut) {
    return snapCutT(this.gaps[cut], cut, this.barValues);
  }

  cutTs(cuts) {
    if (!cuts || !this.gaps) return null;
    return cuts.map((cut, i, arr) => {
      if (i === 0) return 0;
      if (i === arr.length - 1) return 1;
      return this.cutAtT(cut);
    });
  }

  stopMotion() {
    if (this.motionRaf) {
      cancelAnimationFrame(this.motionRaf);
      this.motionRaf = 0;
    }
    this.host.dataset.animating = '0';
  }

  snapToTarget() {
    this.stopMotion();
    this.visual = this.targetVisual || this.snapshot();
    this.draw();
  }

  tickMotion(now) {
    this.motionRaf = 0;
    if (this.drag || !this.fromVisual || !this.targetVisual) {
      this.snapToTarget();
      return;
    }
    const t = Math.min(1, (now - this.motionStart) / MOTION_MS);
    this.visual = interpolateVisual(this.fromVisual, this.targetVisual, motionEase(t));
    this.draw();
    if (t < 1) {
      this.host.dataset.animating = '1';
      this.motionRaf = requestAnimationFrame(next => this.tickMotion(next));
    } else {
      this.visual = this.targetVisual;
      this.host.dataset.animating = '0';
      this.draw();
    }
  }

  prepare() {
    const {values, counts, n, d} = this.dataset;
    const lo = values[0], hi = values[d-1];
    const scale = Math.max(Math.abs(lo), Math.abs(hi)) || 1;
    const scaledLo = lo / scale, scaledHi = hi / scale;
    const directRange = hi - lo;
    const normalized = values.map(v => d === 1 ? .5 : Number.isFinite(directRange)
      ? (v - lo) / directRange : (v / scale - scaledLo) / (scaledHi - scaledLo));
    this.gaps = normalized.map((x, j) => j ? (x + normalized[j-1])/2 : 0);
    this.lo = lo;
    this.hi = hi;
    const bars = histogramBarCount(n, this.barWidth);
    this.frequency = new Array(bars).fill(0);
    this.barValues = Array.from({length: bars}, () => []);
    for (let j = 0; j < d; j++) {
      const bin = Math.min(bars - 1, Math.max(0, Math.floor(normalized[j] * bars)));
      this.frequency[bin] += counts[j+1] - counts[j];
      this.barValues[bin].push(j);
    }
    this.densityCurve = histogramDensityCurve({values, counts, n, lo, hi, bars});
  }

  setShowCurve(on) {
    const next = !!on;
    this.showCurve = next;
    this.host.dataset.showCurve = next ? '1' : '0';
    this.draw();
  }

  setBarWidth(width) {
    const next = BAR_WIDTH_IDS.includes(String(width)) ? String(width) : 'auto';
    const changed = this.barWidth !== next;
    this.barWidth = next;
    this.host.dataset.barWidth = next;
    if (!this.dataset) {
      this.draw();
      return;
    }
    if (changed) this.prepare();
    const target = this.snapshot();
    this.targetVisual = target;
    const from = this.visual;
    const canAnimate = changed && !this.drag && allowMotion() && from && target
      && from.cutT && target.cutT && from.cutT.length === target.cutT.length
      && from.palette.length === target.palette.length
      && from.highFirst === target.highFirst;
    if (canAnimate && visualsDiffer(from, target)) {
      this.fromVisual = from;
      this.motionStart = performance.now();
      if (!this.motionRaf) this.motionRaf = requestAnimationFrame(now => this.tickMotion(now));
      this.host.dataset.animating = '1';
    } else {
      this.stopMotion();
      this.visual = target;
      this.draw();
    }
  }

  xOf(t, width, highFirst = this.highFirst ? 1 : 0) {
    return LEFT + (highFirst * (1 - t) + (1 - highFirst) * t) * (width - LEFT - RIGHT);
  }

  screenX(vis, t, width) {
    // Only lerp screen positions when the axis direction is unchanged.
    // A mirrored axis would otherwise collapse through the center.
    if (vis?.poseFrom && vis.poseFrom.highFirst === vis.poseTo.highFirst) {
      const a = this.screenX(vis.poseFrom, t, width);
      const b = this.screenX(vis.poseTo, t, width);
      return a + (b - a) * vis.flipE;
    }
    const pose = vis?.poseFrom && vis.poseFrom.highFirst !== vis.poseTo.highFirst
      ? (vis.flipE >= 0.5 ? vis.poseTo : vis.poseFrom)
      : vis;
    return this.xOf(t, width, pose ? pose.highFirst : (this.highFirst ? 1 : 0));
  }

  barX(vis, lowX, highX) {
    if (vis?.poseFrom && vis.poseFrom.highFirst === vis.poseTo.highFirst) {
      const a = this.barX(vis.poseFrom, lowX, highX);
      const b = this.barX(vis.poseTo, lowX, highX);
      return a + (b - a) * vis.flipE;
    }
    const pose = vis?.poseFrom && vis.poseFrom.highFirst !== vis.poseTo.highFirst
      ? (vis.flipE >= 0.5 ? vis.poseTo : vis.poseFrom)
      : vis;
    return pose && pose.highFirst > 0.5 ? highX : lowX;
  }

  flipping(vis) {
    return !!(vis?.poseFrom && vis.poseFrom.highFirst !== vis.poseTo.highFirst);
  }

  scoreT(clientX) {
    const box = this.host.getBoundingClientRect();
    const u = (clientX - box.left - LEFT) / (box.width - LEFT - RIGHT);
    const clamped = Math.min(1, Math.max(0, u));
    return this.highFirst ? 1 - clamped : clamped;
  }

  // Arrow/Home/End move the handle in the direction they point on screen.
  step(key) {
    const left = this.highFirst ? 1 : -1;
    if (key === 'ArrowLeft' || key === 'ArrowDown') return left;
    if (key === 'ArrowRight' || key === 'ArrowUp') return -left;
    return 0;
  }

  syncHandles() {
    const count = this.cuts ? this.cuts.length - 2 : 0;
    if (this.handles.children.length === count) return;
    this.handles.replaceChildren(...Array.from({length:count}, (_, i) => {
      const j = i+1;
      const handle = document.createElement('button');
      handle.className = 'handle';
      handle.type = 'button';
      handle.setAttribute('role', 'slider');
      handle.addEventListener('keydown', event => {
        let value;
        const delta = this.step(event.key);
        if (delta) value = this.cuts[j] + delta;
        else if (event.key === 'Home') value = this.highFirst ? this.cuts[j + 1] - 1 : this.cuts[j - 1] + 1;
        else if (event.key === 'End') value = this.highFirst ? this.cuts[j - 1] + 1 : this.cuts[j + 1] - 1;
        else return;
        event.preventDefault();
        this.move(j, value);
        this.onCut([...this.cuts]);
      });
      handle.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        this.hideTip();
        this.snapToTarget();
        this.drag = {j, id: event.pointerId, original: [...this.cuts]};
        handle.setPointerCapture(event.pointerId);
      });
      handle.addEventListener('pointermove', event => {
        if (this.drag?.id !== event.pointerId) return;
        const x = this.scoreT(event.clientX);
        const pos = c => this.cutAtT(c);
        let l = this.cuts[j - 1] + 1, r = this.cuts[j + 1] - 1;
        while (l < r) {
          const m = (l+r) >>> 1;
          if (pos(m) < x) l = m+1; else r = m;
        }
        if (l > this.cuts[j - 1] + 1 && Math.abs(pos(l-1)-x) < Math.abs(pos(l)-x)) l--;
        this.move(j, l);
      });
      handle.addEventListener('pointerup', event => {
        if (event.pointerId !== this.drag?.id) return;
        this.drag = null;
        this.onCut([...this.cuts]);
      });
      handle.addEventListener('pointercancel', () => {
        if (!this.drag) return;
        this.cuts = this.drag.original;
        this.drag = null;
        this.targetVisual = this.snapshot();
        this.visual = this.targetVisual;
        this.host.dataset.cuts = this.cuts.join(',');
        this.draw();
        this.describe();
      });
      return handle;
    }));
  }

  move(j, cut) {
    this.stopMotion();
    this.cuts[j] = Math.max(this.cuts[j - 1] + 1, Math.min(this.cuts[j + 1] - 1, cut));
    this.host.dataset.cuts = this.cuts.join(',');
    this.targetVisual = this.snapshot();
    this.visual = this.targetVisual;
    this.draw();
    this.describe();
  }

  describe() {
    const items = [];
    const palette = this.labels?.length ? gradePalette(this.labels.length, this.scheme, paletteAppearance()) : [];
    const values = this.dataset?.values;
    if (this.cuts && this.labels && values) {
      const paint = (j, text) => {
        const span = document.createElement('span');
        span.textContent = text;
        if (palette[j]) {
          span.style.setProperty('--grade-color', palette[j].bar);
          span.dataset.gradeColor = palette[j].bar;
        }
        items.push(span);
      };
      for (let j = 0; j < this.labels.length - 1; j++) {
        const cut = this.cuts[j + 1];
        if (cut > 0 && cut <= values.length) paint(j, this.labels[j] + ' ≤ ' + String(values[cut - 1]));
      }
      const top = this.labels.length - 1;
      const lo = this.cuts[top];
      if (top >= 0 && lo >= 0 && lo < values.length) {
        paint(top, this.labels[top] + ' ≥ ' + String(values[lo]));
      }
    }
    this.summary.replaceChildren(...(this.highFirst ? items.reverse() : items));
    this.onMove?.(this.cuts, this.labels, this.dataset);
  }

  bindPointer() {
    const onMove = event => {
      if (this.drag || event.pointerType === 'touch' || event.pointerType === 'pen') return;
      const hit = this.hit(event);
      if (hit != null) this.showTip(hit);
      else this.hideTip();
    };
    this.host.addEventListener('pointermove', onMove);
    this.host.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') this.hideTip();
    });
    this.canvas.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' || event.button !== 0 || this.drag) return;
      const hit = this.hit(event);
      if (hit != null && hit !== this.openBar) this.showTip(hit);
      else this.hideTip();
    });
    document.addEventListener('pointerdown', event => {
      if (this.host.contains(event.target) || !this.openBar) return;
      this.hideTip();
    });
  }

  hit(event) {
    const box = this.host.getBoundingClientRect();
    const x = event.clientX - box.left, y = event.clientY - box.top;
    const found = this.hits.find(h => x >= h.x0 && x <= h.x1 && y >= h.y0 && y <= h.y1);
    return found ? found.bar : null;
  }

  describeIndices(indices) {
    const format = n => Number.isFinite(n) ? n.toLocaleString(undefined, {maximumSignificantDigits: 6}) : String(n);
    const values = this.dataset.values;
    const counts = this.dataset.counts;
    const lo = values[indices[0]], hi = values[indices[indices.length - 1]];
    const total = indices.reduce((n, j) => n + (counts[j + 1] - counts[j]), 0);
    const range = lo === hi ? format(lo) : format(lo) + '–' + format(hi);
    const countText = total.toLocaleString() + (total === 1 ? ' student' : ' students');
    const people = [];
    for (const j of indices) {
      const score = values[j];
      for (const r of (this.studentsAt(score) || [])) {
        if (r.who && !/^Row /.test(r.who)) people.push(r);
      }
    }
    const list = joinBarNames(sortByScoreHighToLow(people).map(r => r.who));
    return {range, total, countText, list, title: range + ' · ' + countText};
  }

  paintTipSegment(seg, stats) {
    const wrap = document.createElement('div');
    wrap.className = 'bar-tip-seg';
    wrap.dataset.side = seg.kind;
    wrap.dataset.count = String(stats.total);
    wrap.dataset.range = stats.range;
    if (seg.label) wrap.dataset.grade = seg.label;
    const title = document.createElement('strong');
    if (seg.arrow) {
      const arrow = document.createElement('span');
      arrow.className = 'bar-tip-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.textContent = seg.arrow;
      title.append(arrow, document.createTextNode(' ' + stats.title));
    } else if (seg.kind === 'grade' && seg.label) {
      title.textContent = seg.label + ' ' + stats.title;
    } else {
      title.textContent = stats.title;
    }
    wrap.append(title);
    if (stats.list) wrap.append(Object.assign(document.createElement('p'), {textContent: stats.list}));
    return wrap;
  }

  showTip(bar) {
    if (!this.tip || !this.dataset) return;
    const indices = this.barValues[bar];
    if (!indices.length) { this.hideTip(); return; }
    const segments = barTipSegments(indices, this.cuts, this.labels, this.highFirst);
    this.tip.replaceChildren();
    if (segments.length <= 1 || segments[0].kind === 'whole') {
      const stats = this.describeIndices(indices);
      this.tip.append(Object.assign(document.createElement('strong'), {textContent: stats.title}));
      if (stats.list) this.tip.append(Object.assign(document.createElement('p'), {textContent: stats.list}));
    } else {
      this.tip.append(...segments.map(seg => this.paintTipSegment(seg, this.describeIndices(seg.indices))));
    }
    this.tip.hidden = false;
    this.openBar = bar;
    const width = this.host.clientWidth, height = this.host.clientHeight;
    const hit = this.hits.find(h => h.bar === bar);
    const tw = this.tip.offsetWidth, th = this.tip.offsetHeight;
    const mid = hit ? (hit.x0 + hit.x1) / 2 : width / 2;
    const left = Math.max(4, Math.min(width - tw - 4, mid - tw / 2));
    // Keep the popup inside the chart: prefer just above the bar, otherwise the top band.
    let top = (hit ? hit.y0 : 40) - th - 8;
    if (top < 8) top = 8;
    top = Math.min(top, Math.max(8, height - th - 8));
    this.tip.style.left = left + 'px';
    this.tip.style.top = top + 'px';
  }

  hideTip() {
    this.openBar = null;
    if (this.tip) this.tip.hidden = true;
  }

  draw() {
    const rect = this.host.getBoundingClientRect();
    const width = rect.width, height = rect.height;
    if (!width || !height) return;
    const pixelRatio = devicePixelRatio || 1;
    const nextW = Math.round(width * pixelRatio);
    const nextH = Math.round(height * pixelRatio);
    const resized = this.canvas.width !== nextW || this.canvas.height !== nextH;
    if (resized) {
      this.canvas.width = nextW;
      this.canvas.height = nextH;
    }
    const ctx = this.canvas.getContext('2d');
    ctx.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    if (!resized) ctx.clearRect(0, 0, width, height);
    const plotWidth = width - LEFT - RIGHT;
    const bottom = height - BOTTOM;
    const vis = this.visual || this.targetVisual;
    this.hits = [];
    if (!this.dataset) return;
    if (this.flipping(vis)) {
      ctx.save();
      ctx.globalAlpha = 1 - vis.flipE;
      this.paintChart(ctx, vis.poseFrom, width, height, vis.flipE < 0.5);
      ctx.globalAlpha = vis.flipE;
      this.paintChart(ctx, vis.poseTo, width, height, vis.flipE >= 0.5);
      ctx.restore();
    } else {
      this.paintChart(ctx, vis, width, height, true);
    }
    this.placeHandles(vis, width);
    if (this.openBar != null) this.showTip(this.openBar);
  }

  paintChart(ctx, vis, width, height, recordHits) {
    const plotWidth = width - LEFT - RIGHT;
    const bottom = height - BOTTOM;
    const x = t => this.screenX(vis, t, width);
    if (!vis) return;
    const theme = chartColors();
    const palette = vis?.palette || [];
    const labels = vis?.labels || this.labels || [];
    const bands = [];
    if (vis?.cutT) {
      for (let i = 1; i < vis.cutT.length; i++) {
        const leftT = vis.cutT[i - 1];
        const rightT = vis.cutT[i];
        const xl = Math.min(x(leftT), x(rightT));
        const xr = Math.max(x(leftT), x(rightT));
        const swatch = palette[i - 1];
        bands.push({grade: i - 1, xl, xr, swatch});
        ctx.fillStyle = swatch ? swatch.wash : theme.wash;
        ctx.fillRect(xl, TOP, xr - xl, bottom - TOP);
        const text = labels[i - 1];
        ctx.font = '600 11px system-ui';
        if (text && ctx.measureText(text).width + 8 < xr - xl) {
          ctx.fillStyle = swatch ? swatch.ink : theme.ink;
          ctx.textAlign = 'center';
          ctx.fillText(text, (xl + xr) / 2, TOP + 14);
        }
      }
    }
    const barMax = this.frequency.length ? Math.max(0, ...this.frequency) : 0;
    const curvePeak = (this.showCurve && this.densityCurve?.peak) || 0;
    const max = Math.max(barMax, curvePeak);
    const divisions = Math.max(1, Math.min(4, Math.ceil(max) || 1));
    const step = Math.ceil(max / divisions) || 1;
    const vertical = n => bottom - (bottom-TOP-25)*n/(step*divisions);
    ctx.font = '11px system-ui';
    for (let i=0; i<=divisions; i++) {
      const n = i*step, y = vertical(n);
      ctx.strokeStyle = i ? theme.grid : theme.gridStrong;
      ctx.beginPath(); ctx.moveTo(LEFT,y); ctx.lineTo(width-RIGHT,y); ctx.stroke();
      ctx.fillStyle = theme.axis; ctx.textAlign = 'right'; ctx.fillText(n,LEFT-8,y+4);
    }
    const barWidth = plotWidth / this.frequency.length;
    const barColors = [];
    this.frequency.forEach((n,i) => {
      const y = vertical(n);
      const lowX = LEFT + i * barWidth + 1;
      const highX = LEFT + (this.frequency.length - 1 - i) * barWidth + 1;
      const x0 = this.barX(vis, lowX, highX);
      const w = Math.max(1,barWidth-2);
      const x1 = x0 + w;
      const parts = [];
      if (n > 0 && bands.length) {
        for (const band of bands) {
          const sl = Math.max(x0, band.xl);
          const sr = Math.min(x1, band.xr);
          if (sr - sl > 0.3) {
            const color = band.swatch ? band.swatch.bar : theme.bar;
            ctx.fillStyle = color;
            ctx.fillRect(sl, y, sr - sl, bottom - y);
            const outline = band.swatch ? band.swatch.line : theme.outline;
            if (sr - sl >= 2 && bottom - y >= 2) {
              ctx.strokeStyle = outline;
              ctx.lineWidth = 1;
              ctx.strokeRect(sl + 0.5, y + 0.5, sr - sl - 1, bottom - y - 1);
            }
            parts.push({grade: band.grade, color});
          }
        }
      }
      if (n > 0 && !parts.length) {
        ctx.fillStyle = theme.bar;
        ctx.fillRect(x0, y, w, bottom - y);
        if (w >= 2 && bottom - y >= 2) {
          ctx.strokeStyle = theme.outline;
          ctx.lineWidth = 1;
          ctx.strokeRect(x0 + 0.5, y + 0.5, w - 1, bottom - y - 1);
        }
      }
      if (n > 0 && recordHits) {
        this.hits.push({bar: i, x0, x1, y0: y, y1: bottom});
        barColors.push({bar: i, grades: parts.map(p => p.grade), colors: parts.map(p => p.color)});
      }
    });
    if (recordHits) {
      this.host.dataset.barMids = this.hits.map(h => ((h.x0+h.x1)/2).toFixed(1)+','+((h.y0+h.y1)/2).toFixed(1)).join('|');
      this.host.dataset.barColors = JSON.stringify(barColors);
    }

    if (this.showCurve && this.densityCurve?.xs.length) {
      const {xs, ys} = this.densityCurve;
      const span = this.hi - this.lo;
      ctx.save();
      ctx.beginPath();
      ctx.rect(LEFT, TOP, plotWidth, bottom - TOP);
      ctx.clip();
      ctx.strokeStyle = theme.curve;
      ctx.lineWidth = 1.25;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let i = 0; i < xs.length; i++) {
        const t = span === 0 ? 0.5 : (xs[i] - this.lo) / span;
        const px = x(t), py = vertical(ys[i]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    if (vis?.showReference && vis.referenceT) {
      ctx.strokeStyle = theme.ref;
      ctx.lineWidth = 2;
      ctx.setLineDash([5,4]);
      vis.referenceT.slice(1, -1).forEach(t => {
        const line = x(t);
        ctx.beginPath(); ctx.moveTo(line,TOP+18); ctx.lineTo(line,bottom); ctx.stroke();
      });
      ctx.setLineDash([]);
    }
    ctx.fillStyle = theme.axis; ctx.font = '11px system-ui'; ctx.textAlign = 'center';
    const tickTarget = Math.max(2, Math.min(maxLabels, Math.floor(plotWidth / 67) || 2));
    const ticks = niceAxisTicks(this.lo, this.hi, tickTarget, maxLabels);
    const span = this.hi - this.lo;
    for (const tick of ticks) {
      const t = span === 0 ? 0.5 : (tick.value - this.lo) / span;
      ctx.fillText(tick.label, x(t), bottom + 16);
    }
    if (recordHits) {
      this.host.dataset.axisTicks = ticks.map(tick => tick.label).join('|');
      this.host.dataset.axisTickValues = ticks.map(tick => String(tick.value)).join(',');
      this.host.dataset.barCount = String(this.frequency.length);
      this.host.dataset.cutT = vis?.cutT ? vis.cutT.join(',') : '';
      this.host.dataset.gapT = this.cuts && this.gaps
        ? this.cuts.map((cut, i, arr) => i === 0 ? 0 : i === arr.length - 1 ? 1 : this.gaps[cut]).join(',')
        : '';
      this.host.dataset.referenceT = vis?.referenceT ? vis.referenceT.join(',') : '';
      const curve = this.densityCurve;
      const drawn = !!(this.showCurve && curve?.xs.length && curve.peak > 0);
      this.host.dataset.showCurve = this.showCurve ? '1' : '0';
      this.host.dataset.curveDrawn = drawn ? '1' : '0';
      this.host.dataset.curveH = curve?.h ? String(curve.h) : '';
      this.host.dataset.curvePeak = curve ? String(curve.peak) : '';
      this.host.dataset.curveBinWidth = curve ? String(curve.binWidth) : '';
      this.host.dataset.curveShape = drawn
        ? curve.ys.map((y, i) => `${curve.xs[i].toPrecision(7)}:${(y / curve.binWidth).toPrecision(7)}`).join(' ')
        : '';
    }
    ctx.fillText('Score',x(.5),bottom+34);
  }

  placeHandles(vis, width) {
    const flipping = this.flipping(vis);
    const pose = flipping ? (vis.flipE >= 0.5 ? vis.poseTo : vis.poseFrom) : vis;
    const fade = flipping ? 1 - 2 * Math.min(vis.flipE, 1 - vis.flipE) : 1;
    [...this.handles.children].forEach((handle, i) => {
      const j = i+1, cut = this.cuts[j];
      const t = pose?.cutT ? pose.cutT[j] : this.gaps[cut];
      handle.style.left = this.screenX(pose, t, width)+'px';
      handle.style.opacity = fade < 1 ? String(fade) : '';
      handle.setAttribute('aria-label', 'Boundary between '+this.labels[i]+' and '+this.labels[j]);
      handle.setAttribute('aria-valuemin', this.cuts[j-1]+1);
      handle.setAttribute('aria-valuemax', this.cuts[j+1]-1);
      handle.setAttribute('aria-valuenow', cut);
      handle.setAttribute('aria-valuetext', 'Between '+this.dataset.values[cut-1]+' and '+this.dataset.values[cut]);
      handle.title = handle.getAttribute('aria-valuetext');
    });
  }
}
