import { gradePalette, DEFAULT_PALETTE, percentLabel, studentCount } from './lib.js';

export const CARD_WIDTH = 1200;
export const CARD_HEIGHT = 630;
export const CARD_SCALE = 2;
// Public site address for the footer.
export const CARD_SITE_URL = 'https://nsram.github.io/grade-curve/';
export const CARD_FILE_NAME = 'grade-curve.png';

function roundedRect(ctx, x, y, w, h, r) {
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  const rad = Math.max(0, Math.min(Array.isArray(r) ? r[0] : r, w / 2, h / 2));
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}


export function cardFooter() {
  return CARD_SITE_URL ? 'Made with Grade Curve · ' + CARD_SITE_URL : 'Made with Grade Curve';
}

const nfmt = n => Number.isFinite(n)
  ? Number(n.toPrecision(4)).toLocaleString(undefined, {maximumSignificantDigits: 4})
  : '';

function rangeLabel(min, max) {
  return min === max ? nfmt(min) : nfmt(min) + '–' + nfmt(max);
}

function gradeLines(model) {
  const labels = model.labels || [];
  const bins = model.bins || [];
  const total = model.dataset?.n || 0;
  const lines = labels.map((label, j) => {
    const bin = bins[j] || {count: 0, min: 0, max: 0};
    const percent = total ? percentLabel(bin.count / total * 100) + '%' : '';
    return {
      index: j,
      label: label || ('Grade ' + (j + 1)),
      range: rangeLabel(bin.min, bin.max),
      count: bin.count,
      countText: studentCount(bin.count),
      percent,
      line: (label || ('Grade ' + (j + 1))) + '  ' + rangeLabel(bin.min, bin.max) + '  ' +
        studentCount(bin.count) + (percent ? ' (' + percent + ')' : '')
    };
  });
  return model.highFirst ? lines.slice().reverse() : lines;
}

export function cardCopy(model) {
  const n = model.dataset?.n;
  const classSize = n != null ? n.toLocaleString() + (n === 1 ? ' student' : ' students') : '';
  const variance = model.varianceText || '';
  const parts = ['Grade Curve'];
  if (classSize) parts.push(classSize);
  if (variance && variance !== '—') parts.push(variance);
  // When limits are off, do not claim a constrained fit.
  for (const row of gradeLines(model)) parts.push(row.line);
  parts.push(cardFooter());
  return parts.join('\n');
}

function prepare(dataset) {
  const {values, counts, n, d} = dataset;
  const lo = values[0], hi = values[d - 1];
  const scale = Math.max(Math.abs(lo), Math.abs(hi)) || 1;
  const scaledLo = lo / scale, scaledHi = hi / scale;
  const directRange = hi - lo;
  const normalized = values.map(v => d === 1 ? .5 : Number.isFinite(directRange)
    ? (v - lo) / directRange : (v / scale - scaledLo) / (scaledHi - scaledLo));
  const gaps = normalized.map((x, j) => j ? (x + normalized[j - 1]) / 2 : 0);
  const bars = Math.max(8, Math.min(42, Math.ceil(Math.sqrt(n) * 2.4)));
  const frequency = new Array(bars).fill(0);
  for (let j = 0; j < d; j++) {
    const bin = Math.min(bars - 1, Math.max(0, Math.floor(normalized[j] * bars)));
    frequency[bin] += counts[j + 1] - counts[j];
  }
  return {gaps, lo, hi, frequency};
}

function cutTs(cuts, gaps) {
  if (!cuts || !gaps) return null;
  return cuts.map((cut, i, arr) => {
    if (i === 0) return 0;
    if (i === arr.length - 1) return 1;
    return gaps[cut];
  });
}

function paintHistogram(ctx, box, model, prep) {
  const {x, y, w, h} = box;
  const LEFT = 44, RIGHT = 16, TOP = 24, BOTTOM = 40;
  const plotW = w - LEFT - RIGHT;
  const top = y + TOP;
  const bottom = y + h - BOTTOM;
  const highFirst = !!model.highFirst;
  const xOf = t => x + LEFT + (highFirst ? 1 - t : t) * plotW;
  const palette = gradePalette(model.labels.length, model.scheme || DEFAULT_PALETTE);
  const ts = cutTs(model.cuts, prep.gaps);

  ctx.save();
  ctx.beginPath();
  roundedRect(ctx, x, y, w, h, 10);
  ctx.fillStyle = '#f5f7f9';
  ctx.fill();
  ctx.clip();

  const bands = [];
  if (ts) {
    for (let i = 1; i < ts.length; i++) {
      const xl = Math.min(xOf(ts[i - 1]), xOf(ts[i]));
      const xr = Math.max(xOf(ts[i - 1]), xOf(ts[i]));
      const swatch = palette[i - 1];
      bands.push({xl, xr, swatch, label: model.labels[i - 1]});
      ctx.fillStyle = swatch ? swatch.wash : '#f2f7f6';
      ctx.fillRect(xl, top, xr - xl, bottom - top);
      const text = model.labels[i - 1];
      if (text) {
        ctx.font = '600 15px system-ui, sans-serif';
        if (ctx.measureText(text).width + 12 < xr - xl) {
          ctx.fillStyle = swatch ? swatch.ink : '#25574e';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'alphabetic';
          ctx.fillText(text, (xl + xr) / 2, top + 18);
        }
      }
    }
  }

  const max = Math.max(...prep.frequency, 1);
  const divisions = Math.min(4, max);
  const step = Math.ceil(max / divisions);
  const vertical = n => bottom - (bottom - top - 28) * n / (step * divisions);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= divisions; i++) {
    const n = i * step, gy = vertical(n);
    ctx.strokeStyle = i ? '#dbe5e7' : '#96aeb1';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x + LEFT, gy); ctx.lineTo(x + w - RIGHT, gy); ctx.stroke();
    ctx.fillStyle = '#536973';
    ctx.textAlign = 'right';
    ctx.fillText(String(n), x + LEFT - 8, gy);
  }

  const barWidth = plotW / prep.frequency.length;
  prep.frequency.forEach((n, i) => {
    if (n <= 0) return;
    const visual = highFirst ? prep.frequency.length - 1 - i : i;
    const y0 = vertical(n);
    const x0 = x + LEFT + visual * barWidth + 1;
    const bw = Math.max(1, barWidth - 2);
    const x1 = x0 + bw;
    let painted = false;
    for (const band of bands) {
      const sl = Math.max(x0, band.xl);
      const sr = Math.min(x1, band.xr);
      if (sr - sl <= 0.3) continue;
      ctx.fillStyle = band.swatch ? band.swatch.bar : '#77A99F';
      ctx.fillRect(sl, y0, sr - sl, bottom - y0);
      if (sr - sl >= 2 && bottom - y0 >= 2) {
        ctx.strokeStyle = band.swatch ? band.swatch.line : 'rgba(21,49,58,.35)';
        ctx.lineWidth = 1;
        ctx.strokeRect(sl + 0.5, y0 + 0.5, sr - sl - 1, bottom - y0 - 1);
      }
      painted = true;
    }
    if (!painted) {
      ctx.fillStyle = '#77A99F';
      ctx.fillRect(x0, y0, bw, bottom - y0);
    }
  });

  if (ts) {
    ctx.strokeStyle = '#4E646C';
    ctx.lineWidth = 2;
    ts.slice(1, -1).forEach(t => {
      const px = xOf(t);
      ctx.beginPath(); ctx.moveTo(px, top + 6); ctx.lineTo(px, bottom); ctx.stroke();
    });
  }

  ctx.fillStyle = '#536973';
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const format = v => nfmt(v);
  if (prep.lo === prep.hi) ctx.fillText(format(prep.lo), xOf(0.5), bottom + 16);
  else {
    const ticks = Math.max(2, Math.min(8, Math.floor(plotW / 80)));
    for (let i = 0; i <= ticks; i++) {
      const t = i / ticks;
      ctx.fillText(format(prep.lo * (1 - t) + prep.hi * t), xOf(t), bottom + 16);
    }
  }
  ctx.fillText('Score', xOf(0.5), bottom + 32);
  ctx.restore();

  ctx.strokeStyle = '#dce5e9';
  ctx.lineWidth = 1;
  ctx.beginPath();
  roundedRect(ctx, x, y, w, h, 10);
  ctx.stroke();
}

function paintBrandIcon(ctx, x, y, size) {
  const r = 6;
  ctx.fillStyle = '#b9e8d8';
  ctx.beginPath();
  roundedRect(ctx, x, y, size, size, r);
  ctx.fill();
  const bar = size * 0.14;
  const gap = size * 0.08;
  const base = y + size * 0.78;
  const left = x + size * 0.22;
  const heights = [size * 0.28, size * 0.5, size * 0.38];
  ctx.fillStyle = '#154139';
  heights.forEach((hh, i) => {
    const bx = left + i * (bar + gap);
    ctx.beginPath();
    roundedRect(ctx, bx, base - hh, bar, hh, 1.5);
    ctx.fill();
  });
}

function paintGrades(ctx, box, model) {
  const lines = gradeLines(model);
  const k = lines.length;
  const cols = k <= 6 ? Math.max(1, k) : Math.ceil(k / 2);
  const rows = Math.ceil(k / cols);
  const gap = 10;
  const cellW = (box.w - gap * (cols - 1)) / cols;
  const cellH = (box.h - gap * (rows - 1)) / rows;
  const palette = gradePalette(model.labels.length, model.scheme || DEFAULT_PALETTE);
  lines.forEach((row, i) => {
    const c = i % cols, r = Math.floor(i / cols);
    const x = box.x + c * (cellW + gap);
    const y = box.y + r * (cellH + gap);
    const swatch = palette[row.index];
    ctx.fillStyle = swatch ? swatch.wash : '#eef4f4';
    ctx.beginPath();
    roundedRect(ctx, x, y, cellW, cellH, 8);
    ctx.fill();
    if (swatch) {
      ctx.fillStyle = swatch.bar;
      ctx.fillRect(x, y + 8, 5, cellH - 16);
    }
    const pad = 16;
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = swatch ? swatch.ink : '#15313a';
    ctx.font = '700 ' + Math.min(22, cellH * 0.42) + 'px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(row.label, x + pad, y + Math.min(26, cellH * 0.42));
    ctx.font = '600 14px system-ui, sans-serif';
    ctx.fillStyle = '#284049';
    ctx.fillText(row.range, x + pad, y + cellH * 0.62);
    ctx.font = '13px system-ui, sans-serif';
    ctx.fillStyle = '#51646e';
    const detail = row.countText + (row.percent ? '  (' + row.percent + ')' : '');
    ctx.fillText(detail, x + pad, y + cellH - 12);
  });
}

export function paintSummaryCard(ctx, model) {
  const W = CARD_WIDTH, H = CARD_HEIGHT;
  ctx.fillStyle = '#f5f7f9';
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#15313a';
  ctx.fillRect(0, 0, W, 72);
  paintBrandIcon(ctx, 28, 16, 40);
  ctx.fillStyle = '#f4fbfa';
  ctx.font = '650 22px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Grade Curve', 80, 36);
  const n = model.dataset?.n;
  const classSize = n != null ? n.toLocaleString() + (n === 1 ? ' student' : ' students') : '';
  const variance = model.varianceText && model.varianceText !== '—' ? model.varianceText : '';
  const meta = [classSize, variance].filter(Boolean).join('   ·   ');
  ctx.fillStyle = '#e3efed';
  ctx.font = '400 16px Georgia, "Iowan Old Style", "Times New Roman", serif';
  ctx.textAlign = 'right';
  ctx.fillText(meta, W - 28, 36);

  const footerTop = H - 36;
  const gradesTop = 430;
  const prep = model.dataset ? prepare(model.dataset) : null;
  if (prep) paintHistogram(ctx, {x: 28, y: 90, w: W - 56, h: 322}, model, prep);
  paintGrades(ctx, {x: 28, y: gradesTop, w: W - 56, h: footerTop - gradesTop - 12}, model);

  ctx.fillStyle = '#7a8b93';
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(cardFooter(), W - 28, H - 18);
}

export function buildSummaryCard(model) {
  const text = cardCopy(model);
  const canvas = document.createElement('canvas');
  canvas.width = CARD_WIDTH * CARD_SCALE;
  canvas.height = CARD_HEIGHT * CARD_SCALE;
  const ctx = canvas.getContext('2d');
  ctx.scale(CARD_SCALE, CARD_SCALE);
  paintSummaryCard(ctx, model);
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (!blob) reject(new Error('Could not build the summary image.'));
      else resolve({blob, text, canvas, width: canvas.width, height: canvas.height});
    }, 'image/png');
  });
}
