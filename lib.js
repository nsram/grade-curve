// Pure helpers with no DOM access. Shared by app.js, the single-file bundle and the node tests.

// Papa Parse escapes cells that a spreadsheet could run as a formula. Plain numbers such as -5 or
// 85% must pass through unchanged, so only other values starting with + or - are escaped.
export const CSV_FORMULA = /^(?:[=@\t\r]|[+-](?!\s*[\d.,]+\s*%?$)).*$/;

export const percentText = value => Number((value * 100).toPrecision(12)) + '%';

// Rebuilds the imported sheet with one extra column, keeping every original column and row in order.
// rows are arrays of cells exactly as read. records are {row: 1-based row number, score} for the rows
// whose score was accepted. Rows that were skipped (blank or non-numeric score) get an empty grade.
export function buildGradebook({rows, hasHeader, records, gradeFor, gradeHeader = 'Grade', percentCols = []}) {
  const width = rows.reduce((n, row) => Math.max(n, row.length), 0);
  const first = hasHeader ? 1 : 0;
  const names = Array.from({length: width}, (_, j) => {
    const cell = hasHeader ? rows[0]?.[j] : null;
    return cell == null || cell === '' ? 'Column ' + (j + 1) : String(cell);
  });
  let label = gradeHeader;
  if (names.includes(label)) label = gradeHeader + ' (Grade Curve)';
  for (let i = 2; names.includes(label); i++) label = gradeHeader + ' (Grade Curve ' + i + ')';
  const gradeByRow = new Map(records.map(record => [record.row, gradeFor(record.score)]));
  const pct = new Set(percentCols);
  const table = [[...names, label]];
  for (let i = first; i < rows.length; i++) {
    const row = rows[i];
    const cells = Array.from({length: width}, (_, j) => {
      const cell = row[j];
      if (cell == null) return '';
      return pct.has(j) && typeof cell === 'number' ? percentText(cell) : cell;
    });
    table.push([...cells, gradeByRow.get(i + 1) ?? '']);
  }
  return table;
}

// A leading byte order mark lets Excel read accented names as UTF-8.
export const toCsv = (Papa, table) => '\ufeff' + Papa.unparse(table, {escapeFormulae: CSV_FORMULA});

export const downloadName = (fileName, fallback = 'grades.csv') =>
  fileName ? fileName.replace(/\.[^./\\]+$/, '') + '-graded.csv' : fallback;

// ---------------------------------------------------------------------------------------------
// Import: number parsing, score column detection, percent and fraction handling.
// ---------------------------------------------------------------------------------------------

const GROUP_SPACES = /[\s\u00a0\u202f\u2009']/g;

function normalizeNumber(text, decimal) {
  const thousands = decimal === ',' ? '.' : ',';
  const grouped = new RegExp('^[+-]?\\d{1,3}(?:\\' + thousands + '\\d{3})+(?:\\' + decimal + '\\d*)?$');
  const simple = new RegExp('^[+-]?(?:\\d+(?:\\' + decimal + '\\d*)?|\\' + decimal + '\\d+)(?:e[+-]?\\d+)?$', 'i');
  if (grouped.test(text)) return text.split(thousands).join('').replace(decimal, '.');
  if (simple.test(text)) return text.replace(decimal, '.');
  return null;
}

// Parses text such as "85", "85%", "1,234.5", "1.234,5", "85,5" or "1 234,5".
// decimal says which character is the decimal mark. Returns {value, percent} or null.
export function parseNumberText(raw, decimal = '.') {
  let text = String(raw).trim().replace(/\u2212/g, '-');
  let percent = false;
  if (text.endsWith('%')) {
    percent = true;
    text = text.slice(0, -1);
  }
  text = text.replace(GROUP_SPACES, '');
  const normal = text === '' ? null : normalizeNumber(text, decimal);
  const value = normal === null ? NaN : Number(normal);
  return Number.isFinite(value) ? {value, percent} : null;
}

// Decides per column whether "," or "." is the decimal mark. Clear evidence wins. A lone group such
// as "1,234" is ambiguous and follows the reader's locale.
export function detectDecimal(cells, localeDecimal = '.') {
  let us = 0, eu = 0, ambiguousComma = 0;
  for (const cell of cells) {
    const text = String(cell).trim().replace(/%$/, '').replace(GROUP_SPACES, '');
    const dot = text.lastIndexOf('.'), comma = text.lastIndexOf(',');
    if (dot >= 0 && comma >= 0) { if (dot > comma) us++; else eu++; }
    else if (comma >= 0) {
      if (/,.*,/.test(text)) us++;
      else if (text.length - comma - 1 !== 3) eu++;
      else ambiguousComma++;
    } else if (/\..*\./.test(text)) eu++;
  }
  if (us !== eu) return us > eu ? '.' : ',';
  if (us === 0 && ambiguousComma > 0) return localeDecimal;
  return '.';
}

const scaleFraction = value => Number((value * 100).toPrecision(12));

// Reads one column of rows into score records {row, score} (row is the 1-based row number).
// percentFormat marks an Excel column formatted as percent, whose stored 0.85 means 85.
export function parseColumn(rows, {col, hasHeader, percentFormat = false, localeDecimal = '.', fractionToPercent = false}) {
  const first = hasHeader ? 1 : 0;
  const strings = [];
  for (let i = first; i < rows.length; i++) {
    const cell = rows[i][col];
    if (typeof cell === 'string' && cell.trim() !== '') strings.push(cell);
  }
  const decimal = detectDecimal(strings, localeDecimal);
  const records = [];
  const badRows = [];
  let blank = 0, invalid = 0, percentSigns = 0, excelPercent = 0;
  for (let i = first; i < rows.length; i++) {
    const cell = rows[i][col];
    if (cell == null || (typeof cell === 'string' && cell.trim() === '')) { blank++; continue; }
    let score = null;
    if (typeof cell === 'number') {
      if (Number.isFinite(cell)) {
        score = percentFormat ? scaleFraction(cell) : cell;
        if (percentFormat) excelPercent++;
      }
    } else if (typeof cell === 'string') {
      const parsed = parseNumberText(cell, decimal);
      if (parsed) {
        score = parsed.value;
        if (parsed.percent) percentSigns++;
      }
    }
    if (score === null) {
      invalid++;
      if (badRows.length < 5) badRows.push(i + 1);
    } else records.push({row: i + 1, score});
  }
  const fractionLike = !percentFormat && percentSigns === 0 && records.length > 0 &&
    records.every(r => r.score >= 0 && r.score <= 1) && records.some(r => r.score !== 0 && r.score !== 1);
  const scaledFractions = fractionToPercent && !percentFormat;
  if (scaledFractions) for (const record of records) record.score = scaleFraction(record.score);
  return {records, blank, invalid, badRows, decimal, percentSigns, excelPercent, fractionLike, scaledFractions};
}

const normalizeHeader = text => String(text ?? '').toLowerCase().replace(/%/g, ' % ')
  .replace(/[^a-z0-9% ]+/g, ' ').replace(/\s+/g, ' ').trim();
const ID_LIKE = /(?:^| )(?:id|identifier|number|no|roll|section|sec|year|class|row|seat|index)(?: |$)|^#/;
const TIERS = [
  /^(?:(?:finals?|totals?|overall|course|weighted|exams?|tests?|raw|midterms?) )*(?:score|scores|total|points|marks?|percent|percentage|pct|%)$/,
  /^(?:(?:finals?|course|overall|midterms?) )?grade (?:%|percent|percentage|pct)$/,
  /^(?:finals?|exams?|tests?|overall|pts|midterms?)(?: (?:exams?|tests?|grade|marks?|scores?|midterms?))?$/,
  /score|total|percent|points|marks?|finals?|exams?|midterms?|%|pct/,
];

// 0 = not an ID column and no match; otherwise 1 (strongest) to 3 by how well the header names a score.
export function headerTier(header) {
  const text = normalizeHeader(header);
  if (!text || ID_LIKE.test(text)) return 0;
  const tier = TIERS.findIndex(pattern => pattern.test(text));
  return tier < 0 ? 0 : tier === 3 ? 3 : tier === 0 || tier === 1 ? 1 : 2;
}

export function looksLikeHeader(row) {
  return row.some(cell => typeof cell === 'string' && cell.trim() !== '' &&
    !parseNumberText(cell, '.') && !parseNumberText(cell, ','));
}

export function analyzeColumns(rows, {hasHeader, localeDecimal = '.', percentCols = []}) {
  const width = rows.reduce((n, row) => Math.max(n, row.length), 0);
  return Array.from({length: width}, (_, index) => {
    const cell = hasHeader ? rows[0]?.[index] : null;
    const header = cell == null || cell === '' ? 'Column ' + (index + 1) : String(cell);
    const parsed = parseColumn(rows, {col: index, hasHeader, localeDecimal, percentFormat: percentCols.includes(index)});
    const numeric = parsed.records.length;
    const filled = numeric + parsed.invalid;
    const nameLike = hasHeader && cell != null && cell !== '' && ID_LIKE.test(normalizeHeader(cell));
    return {index, header, numeric, filled, tier: hasHeader ? headerTier(cell) : 0, idLike: nameLike,
      eligible: numeric > 0 && numeric >= filled / 2};
  });
}

// Picks the most likely score column. ambiguous lists the columns that tied; message explains in words.
export function chooseScoreColumn(columns) {
  const usable = columns.filter(c => c.eligible && !c.idLike);
  for (const tier of [1, 2, 3]) {
    const matches = usable.filter(c => c.tier === tier);
    if (matches.length) {
      const names = matches.map(c => '"' + c.header + '"').join(', ');
      return {index: matches[0].index, ambiguous: matches.length > 1,
        message: matches.length > 1
          ? 'Several score columns (' + names + '). Using "' + matches[0].header + '".'
          : ''};
    }
  }
  if (usable.length) {
    const pick = usable.length === 1 ? usable[0] : usable[usable.length - 1];
    return {index: pick.index, ambiguous: usable.length > 1,
      message: usable.length > 1
        ? 'Several numeric columns. Using "' + pick.header + '".'
        : ''};
  }
  const any = columns.find(c => c.numeric > 0);
  return {index: any ? any.index : 0, ambiguous: false,
    message: any ? 'Numeric columns look like IDs. Using "' + any.header + '".' : ''};
}

// Columns shown in the score-column menu: drop name/ID columns, ID-like headers,
// and columns that are not mostly numeric. If that would leave the menu empty,
// keep the full list so the teacher is never stuck.
export function scoreMenuColumns(columns, people = {}) {
  const omit = new Set(people.nameCols || []);
  if (Number.isInteger(people.idCol) && people.idCol >= 0) omit.add(people.idCol);
  const filtered = (columns || []).filter(c => c.eligible && !c.idLike && !omit.has(c.index));
  return filtered.length ? filtered : [...(columns || [])];
}

function headerAt(rows, hasHeader, index) {
  if (!hasHeader) return 'Column ' + (index + 1);
  const cell = rows[0]?.[index];
  return cell == null || cell === '' ? 'Column ' + (index + 1) : String(cell);
}

// One-line note of the columns in use after import. nameCols are 0-based indexes, as from pickPersonColumns.
export function columnUseNote({rows, hasHeader, scoreCol, nameCols = [], columnCount}) {
  const score = 'Score = "' + headerAt(rows, hasHeader, scoreCol) + '"';
  const width = columnCount ?? rows.reduce((n, row) => Math.max(n, row.length), 0);
  if (width <= 1) return 'Columns: ' + score + ' (only column)';
  const names = (nameCols || []).map(j => headerAt(rows, hasHeader, j));
  const name = names.length ? 'Name = "' + names.join('" + "') + '"' : 'Name: none';
  return 'Columns: ' + name + ', ' + score;
}

// Columns whose numeric cells are mostly formatted as percent in an Excel sheet.
export function percentColumns(sheet, XLSX) {
  if (!sheet['!ref']) return [];
  const range = XLSX.utils.decode_range(sheet['!ref']);
  const found = [];
  for (let c = range.s.c; c <= range.e.c; c++) {
    let numbers = 0, percents = 0;
    for (let r = range.s.r; r <= range.e.r; r++) {
      const cell = sheet[XLSX.utils.encode_cell({r, c})];
      if (cell && cell.t === 'n') {
        numbers++;
        if (/%\s*$/.test(cell.w ?? '') || /%/.test(cell.z ?? '')) percents++;
      }
    }
    if (percents > 0 && percents >= numbers / 2) found.push(c - range.s.c);
  }
  return found;
}

// Plain-language notes about what the importer did. kind is 'warn' or 'info'.
export function importNotes(parsed, {workbook = false, hint = '', columnName = ''} = {}) {
  const notes = [];
  const add = (kind, text, extra = {}) => notes.push({kind, text, ...extra});
  if (hint) add('warn', hint, {transient: true});
  if (parsed.blank || parsed.invalid) {
    const where = parsed.badRows.length ? ' (rows ' + parsed.badRows.join(', ') + ')' : '';
    add('warn', 'Left out ' + parsed.blank + ' blank and ' + parsed.invalid + ' non-numeric' + where + '.');
  }
  if (parsed.fractionLike && !parsed.scaledFractions) add('warn', 'Scores in "' + columnName +
    '" are 0 to 1 (0.85 = 85%). Tick “Treat 0–1 as %” if that’s right.');
  if (parsed.scaledFractions) add('info', 'Multiplied scores by 100.');
  if (parsed.percentSigns) add('info', 'Read “85%” as 85.');
  if (parsed.excelPercent) add('info', 'Excel percents: 0.85 is 85.');
  if (parsed.decimal === ',') add('info', 'Decimal comma (85,5 = 85.5).');
  return notes;
}

// ---------------------------------------------------------------------------------------------
// Plain-language results.
// ---------------------------------------------------------------------------------------------

// One decimal place at most, no trailing zero: 12, 20.7, 15.3.
export function percentLabel(share) {
  if (!Number.isFinite(share)) return '';
  if (share > 0 && share < 0.05) return '<0.1';
  return Number(share.toFixed(1)).toLocaleString(undefined, {maximumFractionDigits: 1});
}

export const studentCount = count => count.toLocaleString() + (count === 1 ? ' student' : ' students');

// One sentence per grade, highest grade first, e.g. "18 students (12%) scored 49 to 57."
// bins are ascending (lowest grade first) with {count, min, max}. outside(j, count) flags counts that
// break the teacher's limits.
export function resultLines({labels, bins, total, format, outside = () => false, highFirst = true}) {
  const lines = bins.map((bin, j) => {
    const range = bin.min === bin.max ? 'scored ' + format(bin.min) : 'scored ' + format(bin.min) + ' to ' + format(bin.max);
    return {label: labels[j], index: j, outside: !!outside(j, bin.count),
      text: studentCount(bin.count) + ' (' + percentLabel(bin.count / total * 100) + '%) ' + range + '.'};
  });
  return highFirst ? lines.slice().reverse() : lines;
}

export const MOTION_MS = 220;
export function motionEase(t) {
  const u = Math.min(1, Math.max(0, t));
  return 1 - (1 - u) ** 3;
}
export function allowMotion() {
  return typeof matchMedia === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// 100 × (1 − within-grade SSE / total SSE). Null if there is no variation or the figure is undefined.
export function varianceRetained(sse, total) {
  if (!(total > 0) || !Number.isFinite(total) || !Number.isFinite(sse) || sse < 0) return null;
  const fraction = sse / total;
  return fraction > 1 + 1e-10 ? null : 100 * Math.max(0, 1 - fraction);
}

// Smallest 4-decimal percent that still converts to a minimum of exactly one student.
export function minPercentForOne(n) {
  if (!(n >= 1)) return 0;
  return Math.floor(1000000 / n) / 10000;
}

// Tightest count-mode maximum any one grade can have: every other grade needs at least
// one student. Never below 1, even when k > n, matching the old floor of a one-student class.
export function countMaxBound(n, k = 1) {
  const size = Number(n);
  const grades = Math.max(1, Math.trunc(Number(k)) || 1);
  if (!(size >= 1)) return 1;
  return Math.max(1, size - grades + 1);
}

export function clampCountRowMaxes(rows, n) {
  const cap = countMaxBound(n, rows.length);
  return rows.map(r => {
    const max = Number(r.max);
    if (!Number.isFinite(max) || max <= cap) return {...r};
    return {...r, max: String(cap)};
  });
}

export function clearLimitBounds({units, n, k = 1}) {
  if (units === 'count') return {min: '1', max: String(countMaxBound(n, k))};
  return {min: String(minPercentForOne(n)), max: '100'};
}


function finiteBound(value) {
  if (value === '' || value == null) return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function formatLimitValue(value, units) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '';
  if (units === 'percent') return String(Number(n.toFixed(4)));
  return String(Math.round(n));
}

function gradeLimitName(row, fallback = 'This grade') {
  const label = String(row?.label || '').trim();
  return label || fallback;
}

// Sum of the other grades' minimums. Missing count mins count as 1 (each grade needs a student);
// missing percent mins count as 0.
export function otherMinimumsSum(rows, index, {units = 'count'} = {}) {
  let sum = 0;
  for (let i = 0; i < rows.length; i++) {
    if (i === index) continue;
    const v = finiteBound(rows[i].min);
    if (units === 'count') sum += v == null ? 1 : v;
    else sum += v == null ? 0 : v;
  }
  return sum;
}

// Input bounds for one grade given the others. Count: min_j <= N - sum(other mins) and <= N-k+1.
// Percent: min_j <= 100 - sum(other min%), max <= 100.
export function rowLimitInputBounds(rows, index, {units = 'count', n} = {}) {
  const k = Math.max(1, rows.length);
  if (units === 'percent') {
    const others = otherMinimumsSum(rows, index, {units});
    const minMax = Math.max(0, Math.min(100, 100 - others));
    return {minMin: 0, minMax, maxMin: 0, maxMax: 100};
  }
  const cap = countMaxBound(n, k);
  const others = otherMinimumsSum(rows, index, {units});
  const size = Number(n);
  const room = Number.isFinite(size) ? size - others : cap;
  const minMax = Math.max(1, Math.min(cap, room));
  return {minMin: 1, minMax, maxMin: 1, maxMax: cap};
}

// Clamp a policy on commit. Auto-raises max when min exceeds it (unless the user just typed a
// lower max, in which case min is lowered). Caps mins so other minimums still fit in the class.
export function clampPolicyLimits(rows, {units = 'count', n, prefer} = {}) {
  const out = rows.map(r => ({...r}));
  const notes = [];
  const invalid = [];
  const k = out.length;
  const name = j => gradeLimitName(out[j]);
  for (let j = 0; j < k; j++) {
    for (const key of ['min', 'max']) {
      const raw = out[j][key];
      const v = finiteBound(raw);
      if (v == null) {
        invalid.push({index: j, key, message: name(j) + ' needs a ' + (key === 'min' ? 'minimum' : 'maximum') + '.'});
      } else if (units === 'count' && !Number.isInteger(v)) {
        invalid.push({index: j, key, message: 'Enter whole numbers for student counts.'});
      }
    }
  }
  if (invalid.length) return {ok: false, rows: out, notes, invalid};

  const cap = units === 'percent' ? 100 : countMaxBound(n, k);
  const fmt = v => formatLimitValue(v, units);

  for (let j = 0; j < k; j++) {
    let lo = Number(out[j].min), hi = Number(out[j].max);
    if (lo > hi) {
      if (prefer && prefer.index === j && prefer.key === 'max') {
        notes.push(name(j) + ' min lowered to ' + fmt(hi) + ' to match the maximum.');
        lo = hi;
      } else {
        const raised = Math.min(lo, cap);
        if (raised >= lo) {
          notes.push(name(j) + ' max raised to ' + fmt(raised) + ' to match the minimum.');
          hi = raised;
        } else {
          notes.push(name(j) + ' min lowered to ' + fmt(raised) + ' so it fits the maximum.');
          lo = hi = raised;
        }
      }
    }
    if (hi > cap) {
      notes.push(name(j) + ' max lowered to ' + fmt(cap) + '.');
      hi = cap;
      if (lo > hi) lo = hi;
    }
    if (units === 'count' && lo < 1) lo = 1;
    if (units === 'percent' && lo < 0) lo = 0;
    out[j].min = fmt(lo);
    out[j].max = fmt(hi);
  }

  const over = [];
  for (let j = 0; j < k; j++) {
    const bounds = rowLimitInputBounds(out, j, {units, n});
    if (Number(out[j].min) > bounds.minMax) over.push(j);
  }
  const target = prefer && Number.isInteger(prefer.index) && over.includes(prefer.index)
    ? [prefer.index]
    : over.length === 1 ? over : [];
  for (const j of target) {
    const bounds = rowLimitInputBounds(out, j, {units, n});
    const others = otherMinimumsSum(out, j, {units});
    notes.push(name(j) + ' min lowered to ' + fmt(bounds.minMax) +
      ': other minimums already use ' + fmt(others) + '.');
    out[j].min = fmt(bounds.minMax);
    if (Number(out[j].max) < bounds.minMax) out[j].max = fmt(bounds.minMax);
  }
  // De-duplicate notes that can repeat across passes.
  const seen = new Set();
  const unique = [];
  for (const note of notes) {
    if (seen.has(note)) continue;
    seen.add(note);
    unique.push(note);
  }
  return {ok: true, rows: out, notes: unique, invalid: []};
}

export function limitsSumLine(rows, {units = 'count', n} = {}) {
  const mins = rows.map(r => finiteBound(r.min));
  const maxes = rows.map(r => finiteBound(r.max));
  if (mins.some(v => v == null) || maxes.some(v => v == null)) return '';
  const sumMin = mins.reduce((a, b) => a + b, 0);
  const sumMax = maxes.reduce((a, b) => a + b, 0);
  if (units === 'percent') {
    return 'Minimums total ' + Number(sumMin.toFixed(2)) + ' of 100% · maximums total ' + Number(sumMax.toFixed(2)) + '%';
  }
  const size = Number(n);
  const of = Number.isFinite(size) && size >= 0 ? ' of ' + size : '';
  return 'Minimums total ' + sumMin + of + ' · maximums total ' + sumMax;
}

function atomForPrefix(target, counts) {
  for (let i = 0; i < counts.length - 1; i++) {
    if (counts[i] === target) return {exact: true, atom: i, below: counts[i], above: counts[i]};
    if (counts[i] < target && target < counts[i + 1]) {
      return {exact: false, atom: i, below: counts[i], above: counts[i + 1], tied: counts[i + 1] - counts[i]};
    }
  }
  return null;
}

// Cuts that a fully determined packing (sum of mins or maxes = N) would place inside a tie.
export function determinedPackingSplits(sizes, values, counts) {
  if (!Array.isArray(sizes) || !values || !counts) return [];
  const splits = [];
  let prefix = 0;
  const n = counts[counts.length - 1];
  for (let j = 0; j < sizes.length; j++) {
    prefix += Number(sizes[j]) || 0;
    if (prefix <= 0 || prefix >= n) continue;
    const hit = atomForPrefix(prefix, counts);
    if (hit && !hit.exact) {
      splits.push({
        index: j,
        prefix,
        score: values[hit.atom],
        tied: hit.tied,
        below: hit.below,
        above: hit.above
      });
    }
  }
  return splits;
}

function suffixSizes(values, counts) {
  const n = counts[counts.length - 1];
  return values.map((score, i) => ({score, size: n - counts[i], tied: counts[i + 1] - counts[i]}));
}

function prefixSizes(values, counts) {
  return values.map((score, i) => ({score, size: counts[i + 1], tied: counts[i + 1] - counts[i]}));
}

export function explainLimitInfeasibility({
  status, labels = [], lower = [], upper = [], bins = [],
  values = [], counts = [], n, units = 'count', rowMins, rowMaxes
} = {}) {
  const size = Number(n);
  const names = labels.map((l, j) => String(l || '').trim() || ('Grade ' + (j + 1)));
  const asPct = units === 'percent';
  const srcMins = Array.isArray(rowMins) ? rowMins.map(Number) : lower.map(Number);
  const srcMaxes = Array.isArray(rowMaxes) ? rowMaxes.map(Number) : upper.map(Number);
  const sumMin = srcMins.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
  const sumMax = srcMaxes.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
  const budget = asPct ? 100 : size;

  if (status === 'counts') {
    if (Number.isFinite(budget) && sumMin > budget + 1e-9) {
      return (asPct
        ? 'Minimums add up to ' + Number(sumMin.toFixed(2)) + '%, more than 100%.'
        : 'Minimums add up to ' + sumMin + ', more than the ' + size + ' students.') +
        ' The closest curve is shown.';
    }
    if (Number.isFinite(budget) && sumMax < budget - 1e-9) {
      return (asPct
        ? 'Maximums add up to ' + Number(sumMax.toFixed(2)) + '%, less than 100%.'
        : 'Maximums add up to ' + sumMax + ', fewer than the ' + size + ' students.') +
        ' The closest curve is shown.';
    }
    return 'These limits cannot cover the class. The closest curve is shown.';
  }

  const packingMin = Number.isFinite(budget) && Math.abs(sumMin - budget) < 1e-9;
  const packingMax = Number.isFinite(budget) && Math.abs(sumMax - budget) < 1e-9;
  const splits = (packingMin ? determinedPackingSplits(lower, values, counts)
    : packingMax ? determinedPackingSplits(upper, values, counts) : []);
  const body = [];
  if ((packingMin || packingMax) && values.length && counts.length) {
    body.push('These ' + (packingMin ? 'minimums' : 'maximums') +
      ' add up to the whole class, so each grade would need exactly those counts.');
  }

  const tieLines = [];
  if (status === 'ties' && values.length && counts.length) {
    const suffixes = suffixSizes(values, counts);
    const prefixes = prefixSizes(values, counts);
    const k = lower.length;
    const describe = (name, want, atom, side) => name + " can't have exactly " + want + ': ' + atom.size +
      ' scored ' + atom.score + ' or ' + side + ' and ' + atom.tied + ' are tied at ' + atom.score + '.';
    const nearest = (atoms, want, got) => {
      const match = atoms.find(s => s.size === got);
      if (match && match.size !== want) return match;
      return atoms.filter(s => s.size !== want)
        .sort((a, b) => Math.abs(a.size - want) - Math.abs(b.size - want) || Math.abs(a.size - (got || want)) - Math.abs(b.size - (got || want)))[0];
    };
    for (let j = 0; j < k; j++) {
      const want = packingMin ? lower[j] : packingMax ? upper[j] : lower[j];
      const got = bins[j]?.count;
      if (!Number.isFinite(want) || got == null) continue;
      const meets = got >= lower[j] && (upper[j] == null || got <= upper[j]);
      const needsExact = (packingMin && got !== lower[j]) || (packingMax && !packingMin && got !== upper[j]);
      if (meets && !needsExact) continue;
      if (j === k - 1) {
        const atom = nearest(suffixes, want, got);
        if (atom) { tieLines.push({want, got, text: describe(names[j], want, atom, 'above')}); continue; }
      }
      if (j === 0) {
        const atom = nearest(prefixes, want, got);
        if (atom) { tieLines.push({want, got, text: describe(names[j], want, atom, 'below')}); continue; }
      }
      if (got !== want) {
        tieLines.push({want, got, text: names[j] + " can't have " + want + ' students (closest is ' + got +
          ') without splitting a tied score.'});
      }
    }
    // Prefer the grade that missed its count by the most (typically the high or low end).
    // Skip "exactly 1" noise when a larger miss is already explained.
    tieLines.sort((a, b) => Math.abs(b.got - b.want) - Math.abs(a.got - a.want) || b.want - a.want);
    if (tieLines.some(l => l.want > 1)) {
      for (let i = tieLines.length - 1; i >= 0; i--) if (tieLines[i].want <= 1) tieLines.splice(i, 1);
    }
  }
  const splitLines = [];
  for (const split of splits.slice().sort((a, b) => b.prefix - a.prefix)) {
    const want = packingMin ? lower[split.index] : upper[split.index];
    if (!(want > 1)) continue;
    const line = names[split.index] + " can't have exactly " + want + ': a cut after ' + split.prefix +
      ' students would split ' + split.tied + ' tied at ' + split.score + '.';
    splitLines.push(line);
  }
  const merged = [];
  for (const line of [...tieLines.map(l => l.text), ...splitLines]) {
    if (!merged.includes(line)) merged.push(line);
  }
  body.push(...merged);
  if (!body.length) {
    if (status === 'ties') return 'These counts cannot keep tied scores together. The closest curve is shown.';
    if (status && status !== 'feasible') return 'These limits cannot all be met. The closest curve is shown.';
    return '';
  }
  const kept = body.slice(0, 3);
  if (!kept.some(l => /closest curve/.test(l))) kept.push('The closest curve is shown.');
  return kept.join(' ');
}



// ---------------------------------------------------------------------------------------------
// Grade count changes and presets. Rows are {label, min, max} with string bounds, lowest grade first.
// ---------------------------------------------------------------------------------------------

export const LABEL_POOL = ['F', 'D−', 'D', 'D+', 'C−', 'C', 'C+', 'B−', 'B', 'B+', 'A−', 'A', 'A+', 'A++', 'A+++'];

export function defaultLabels(k) {
  if (k === 5) return ['F', 'D', 'C', 'B', 'A'];
  if (k === 1) return ['A'];
  return Array.from({length: k}, (_, j) => LABEL_POOL[Math.round(j * Math.max(11, k - 1) / (k - 1))]);
}

// Limits are percent of the class: [min, max] per grade, lowest grade first. Each set is loose enough to
// be met by a typical class, and the minimums add to well under 100 while the maximums add to over 100.
export const PRESETS = {
  letter: {name: 'Letter grades (A–F)', labels: ['F', 'D', 'C', 'B', 'A'],
    limits: [[5, 13], [12, 21], [24, 34], [24, 34], [12, 23]]},
  plusminus: {name: 'Plus and minus (A to F)', labels: ['F', 'D−', 'D', 'D+', 'C−', 'C', 'C+', 'B−', 'B', 'B+', 'A−', 'A'],
    limits: [[1, 8], [1, 5], [1, 6], [1, 6], [2, 8], [3, 12], [3, 12], [3, 12], [4, 14], [3, 12], [3, 12], [2, 14]]},
  passfail: {name: 'Pass or fail', labels: ['Fail', 'Pass'], limits: [[0, 25], [75, 100]]},
};

export const presetRows = key => PRESETS[key].labels.map((label, j) =>
  ({label, min: String(PRESETS[key].limits[j][0]), max: String(PRESETS[key].limits[j][1])}));

// Built-in limits are defined as percents of the class. This converts them to whole-student
// counts the same way the policy parser does, so a preset means the same thing in Count.
export function percentBoundsToCounts(min, max, n, k = 1) {
  const l = Math.round(Number(min) * 10000);
  const u = Math.round(Number(max) * 10000);
  const lo = Math.max(1, Math.ceil(n * l / 1000000));
  const cap = countMaxBound(n, k);
  const hi = Math.max(lo, Math.min(cap, Math.floor(n * u / 1000000)));
  return {min: String(lo), max: String(hi)};
}

export function presetRowsInUnits(key, units, n) {
  const rows = presetRows(key);
  if (units !== 'count' || !(n >= 1)) return rows.map(r => ({...r}));
  const grades = rows.length;
  return rows.map(r => ({label: r.label, ...percentBoundsToCounts(r.min, r.max, n, grades)}));
}

export const SAVED_PRESET_PREFIX = 'saved:';
export const isBuiltinPresetKey = key => Object.prototype.hasOwnProperty.call(PRESETS, key);
export const isSavedPresetKey = key => typeof key === 'string' && key.startsWith(SAVED_PRESET_PREFIX);

export function policyRowsEqual(a, b) {
  return Array.isArray(a) && Array.isArray(b) && a.length === b.length &&
    a.every((r, j) => r.label === b[j].label && Number(r.min) === Number(b[j].min) && Number(r.max) === Number(b[j].max));
}

// Trim, collapse spaces, cap at 40 characters. Empty after trim becomes ''.
export function normalizePresetName(name) {
  return String(name ?? '').trim().replace(/\s+/g, ' ').slice(0, 40);
}

export function sanitizePolicyRows(rows) {
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 15) return null;
  const out = [];
  const seen = new Set();
  for (const row of rows) {
    if (!row || typeof row.label !== 'string' || typeof row.min !== 'string' || typeof row.max !== 'string') return null;
    const label = row.label.trim();
    if (!label || label.length > 12 || seen.has(label) || !Number.isFinite(Number(row.min)) || !Number.isFinite(Number(row.max)))
      return null;
    seen.add(label);
    out.push({label, min: String(row.min), max: String(row.max)});
  }
  return out;
}

function presetSlug(name) {
  const slug = normalizePresetName(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  return slug || 'preset';
}

export function parseSavedPreset(item) {
  if (!item || typeof item !== 'object') return null;
  const name = normalizePresetName(item.name);
  const rows = sanitizePolicyRows(item.rows);
  if (!name || !rows) return null;
  const units = item.units === 'count' ? 'count' : 'percent';
  let id = typeof item.id === 'string' && isSavedPresetKey(item.id) ? item.id : SAVED_PRESET_PREFIX + presetSlug(name);
  if (isBuiltinPresetKey(id)) return null;
  return {id, name, units, rows: rows.map(r => ({...r}))};
}

// Accepts either an array or {presets: [...]}. Drops junk, duplicate ids, and duplicate names.
export function parseSavedPresets(raw) {
  const list = Array.isArray(raw) ? raw : (raw && Array.isArray(raw.presets) ? raw.presets : []);
  const out = [];
  const ids = new Set(), names = new Set();
  for (const item of list) {
    const parsed = parseSavedPreset(item);
    if (!parsed || ids.has(parsed.id) || names.has(parsed.name.toLowerCase())) continue;
    ids.add(parsed.id);
    names.add(parsed.name.toLowerCase());
    out.push(parsed);
  }
  return out;
}

export function findSavedPresetByName(saved, name) {
  const needle = normalizePresetName(name).toLowerCase();
  return needle ? saved.find(p => p.name.toLowerCase() === needle) ?? null : null;
}

// Insert or replace by id / case-insensitive name. Never writes a built-in key.
export function upsertSavedPreset(saved, {name, rows, units, id} = {}) {
  const cleanName = normalizePresetName(name);
  if (!cleanName) return {error: 'name', saved};
  const cleanRows = sanitizePolicyRows(rows);
  if (!cleanRows) return {error: 'rows', saved};
  const u = units === 'count' ? 'count' : 'percent';
  const list = Array.isArray(saved) ? saved : [];
  const existing = (id && list.find(p => p.id === id)) || findSavedPresetByName(list, cleanName);
  if (existing) {
    return {saved: list.map(p => p.id === existing.id
      ? {id: existing.id, name: cleanName, units: u, rows: cleanRows.map(r => ({...r}))} : p),
      id: existing.id, overwritten: true};
  }
  let newId = SAVED_PRESET_PREFIX + presetSlug(cleanName);
  if (isBuiltinPresetKey(newId) || list.some(p => p.id === newId))
    newId = SAVED_PRESET_PREFIX + presetSlug(cleanName) + '-' + Date.now().toString(36);
  return {saved: [...list, {id: newId, name: cleanName, units: u, rows: cleanRows.map(r => ({...r}))}],
    id: newId, overwritten: false};
}

export function deleteSavedPreset(saved, id) {
  const list = Array.isArray(saved) ? saved : [];
  if (!isSavedPresetKey(id) || isBuiltinPresetKey(id)) return {error: 'builtin', saved: list};
  return {saved: list.filter(p => p.id !== id), id};
}

export function applyPreset(key, saved = [], {n} = {}) {
  if (!key) return null;
  if (isBuiltinPresetKey(key)) return {rows: presetRowsInUnits(key, 'count', n), units: 'count'};
  const found = saved.find(p => p.id === key);
  return found ? {rows: found.rows.map(r => ({...r})), units: found.units} : null;
}

// The preset whose labels and limits exactly match rows (so the menu can show it), or ''.
// Built-ins win over a saved copy of the same policy. `units` is used when matching saved presets.
// When units is count and n is known, the count form of a built-in still matches that preset.
export function matchPreset(rows, saved = [], units, n) {
  const builtin = Object.keys(PRESETS).find(key =>
    policyRowsEqual(presetRows(key), rows) ||
    (units === 'count' && n >= 1 && policyRowsEqual(presetRowsInUnits(key, 'count', n), rows)));
  if (builtin) return builtin;
  const u = units === 'count' ? 'count' : 'percent';
  const found = saved.find(p => policyRowsEqual(p.rows, rows) && p.units === u);
  return found ? found.id : '';
}

// Changes the number of grades while keeping the teacher's limits. Old rows are stretched or squeezed
// along the grade scale; because each grade now covers a different share of the class, bounds are scaled
// by oldCount/newCount. Minimums round down and maximums round up so a workable policy stays workable.
export function resizeRows(rows, k, {units = 'percent', n = 50000} = {}) {
  const old = rows.length;
  if (k === old) return rows.map(r => ({...r}));
  const percent = units === 'percent';
  const total = percent ? 100 : n;
  const cap = percent ? total : countMaxBound(n, k);
  const full = {min: percent ? '0' : '1', max: String(cap)};
  const labelsAreDefault = rows.every((r, j) => r.label === defaultLabels(old)[j]);
  const fallback = defaultLabels(k);
  const used = new Set();
  const labels = Array.from({length: k}, (_, j) => {
    const pos = k === 1 ? 0 : Math.round(j * (old - 1) / (k - 1));
    let label = labelsAreDefault ? fallback[j] : rows[pos].label;
    if (used.has(label)) label = fallback[j];
    if (used.has(label)) label = 'Grade ' + (j + 1);
    used.add(label);
    return label;
  });
  if (k === 1) return [{label: labels[0], ...full}];
  const bound = (key, j) => {
    const pos = j * (old - 1) / (k - 1);
    const a = Number(rows[Math.floor(pos)][key]), b = Number(rows[Math.ceil(pos)][key]);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
    // A bound that already imposes nothing (0 or the whole class) keeps imposing nothing.
    const open = v => key === 'max' ? v >= cap : v <= (percent ? 0 : 1);
    if (open(a) && open(b)) return key === 'max' ? cap : (percent ? 0 : 1);
    return (a + (b - a) * (pos - Math.floor(pos))) * old / k;
  };
  const mins = [], maxes = [];
  for (let j = 0; j < k; j++) {
    const lo = bound('min', j), hi = bound('max', j);
    if (lo === null || hi === null) { mins.push(Number(full.min)); maxes.push(cap); continue; }
    mins.push(percent ? Math.floor(lo * 10 + 1e-9) / 10 : Math.max(1, Math.floor(lo + 1e-9)));
    maxes.push(Math.min(cap, percent ? Math.ceil(hi * 10 - 1e-9) / 10 : Math.ceil(hi - 1e-9)));
    if (maxes[j] < mins[j]) maxes[j] = mins[j];
  }
  // Keep a workable policy workable: minimums must fit in the class and maximums must cover it.
  const sum = list => list.reduce((x, y) => x + y, 0);
  const wasWorkable = sum(rows.map(r => Number(r.max))) >= total && sum(rows.map(r => Number(r.min))) <= total;
  if (wasWorkable) {
    for (let pass = 0; pass < 4 && sum(mins) > total; pass++) {
      const scale = total / sum(mins);
      mins.forEach((m, j) => { mins[j] = percent ? Math.floor(m * scale * 10) / 10 : Math.max(1, Math.floor(m * scale)); });
    }
    for (let pass = 0; pass < 4 && sum(maxes) < total; pass++) {
      const scale = total / sum(maxes);
      maxes.forEach((m, j) => { maxes[j] = Math.min(cap, percent ? Math.ceil(m * scale * 10) / 10 : Math.ceil(m * scale)); });
    }
  }
  const text = value => String(Math.round(value * 10) / 10);
  return labels.map((label, j) => ({label, min: text(mins[j]), max: text(Math.max(mins[j], maxes[j]))}));
}

// ---------------------------------------------------------------------------------------------
// Students nearest each boundary.
// ---------------------------------------------------------------------------------------------

// Finds the columns that identify a student: a name (or first and last name) and an ID as a fallback.
export function pickPersonColumns(rows, hasHeader, scoreCol = -1) {
  if (!hasHeader) return {nameCols: [], idCol: -1};
  const heads = (rows[0] || []).map(normalizeHeader);
  const find = pattern => heads.findIndex((h, i) => i !== scoreCol && pattern.test(h));
  let nameCols = [];
  const full = find(/^(?:student |full |learner |pupil )?name$/);
  if (full >= 0) nameCols = [full];
  else {
    const given = find(/^(?:first|given|forename)(?: name)?$/);
    const family = find(/^(?:last|family|surname)(?: name)?$/);
    if (given >= 0 && family >= 0) nameCols = [given, family];
    else if (given >= 0 || family >= 0) nameCols = [Math.max(given, family)];
    else {
      const loose = find(/name|^student$|^learner$/);
      if (loose >= 0 && !ID_LIKE.test(heads[loose])) nameCols = [loose];
    }
  }
  return {nameCols, idCol: find(/^(?:student |learner )?(?:id|number|no|roll no|roll number)$|(?:^| )id(?: |$)/)};
}

export function hasPersonColumns({nameCols = [], idCol = -1} = {}) {
  return (nameCols && nameCols.length > 0) || idCol >= 0;
}

export function studentLabel(row, {nameCols, idCol}) {
  const text = nameCols.map(j => row[j]).filter(v => v != null && String(v).trim() !== '').map(v => String(v).trim()).join(' ');
  if (text) return text;
  const id = idCol >= 0 ? row[idCol] : null;
  return id != null && String(id).trim() !== '' ? 'ID ' + String(id).trim() : '';
}

function firstLetter(text) {
  const m = String(text || '').trim().match(/[\p{L}\p{N}]/u);
  return m ? m[0].toUpperCase() : '';
}

export function lastNameFromText(text, fallback = '') {
  const raw = String(text || '').trim();
  if (!raw) return {last: '', initial: '', fallback};
  if (raw.includes(',')) {
    const last = raw.slice(0, raw.indexOf(',')).trim();
    const given = raw.slice(raw.indexOf(',') + 1).trim();
    return {last, initial: firstLetter(given), fallback};
  }
  const tokens = raw.split(/\s+/).filter(Boolean);
  if (tokens.length === 1) return {last: tokens[0], initial: '', fallback};
  return {last: tokens[tokens.length - 1], initial: firstLetter(tokens[0]), fallback};
}

export function lastNameParts(row, {nameCols = [], idCol = -1} = {}) {
  const cells = nameCols.map(j => row?.[j]).filter(v => v != null && String(v).trim() !== '').map(v => String(v).trim());
  const fallback = idCol >= 0 && row?.[idCol] != null && String(row[idCol]).trim() !== ''
    ? 'ID ' + String(row[idCol]).trim() : '';
  if (!cells.length) return {last: '', initial: '', fallback};
  if (nameCols.length >= 2 && cells.length >= 2) {
    return {last: cells[cells.length - 1], initial: firstLetter(cells[0]), fallback};
  }
  return lastNameFromText(cells.join(' '), fallback);
}

// Distinguish duplicate last names in one list: "Tan, A" when initials differ, otherwise "Tan (2)".
export function labelLastNames(parts) {
  const labels = parts.map(p => p.last || p.fallback || '');
  const groups = new Map();
  parts.forEach((p, i) => {
    const key = p.last || p.fallback || '';
    if (!key) return;
    const list = groups.get(key) || [];
    list.push(i);
    groups.set(key, list);
  });
  for (const idxs of groups.values()) {
    if (idxs.length < 2) continue;
    const initials = idxs.map(i => parts[i].initial);
    const uniqueInitials = initials.every(Boolean) && new Set(initials).size === initials.length;
    if (uniqueInitials) {
      idxs.forEach(i => { labels[i] = parts[i].last + ', ' + parts[i].initial; });
      continue;
    }
    const seen = new Map();
    idxs.forEach(i => {
      const base = parts[i].last
        ? (parts[i].initial ? parts[i].last + ', ' + parts[i].initial : parts[i].last)
        : (parts[i].fallback || '');
      const n = (seen.get(base) || 0) + 1;
      seen.set(base, n);
      labels[i] = n === 1 ? base : base + ' (' + n + ')';
    });
  }
  return labels;
}

// Last whitespace token of a name ("Mei Tan" → "Tan"; "Khan, Aisha" → "Aisha").
export function lastToken(text) {
  const tokens = String(text || '').trim().split(/\s+/).filter(Boolean);
  return tokens.length ? tokens[tokens.length - 1] : '';
}

export function sortByScoreHighToLow(records) {
  return [...(records || [])].sort((a, b) => (b.score - a.score) || ((a.row || 0) - (b.row || 0)));
}

// Last-token form of a student label, or the ID when there is no name.
export function rosterDisplayName(record) {
  const who = String(record?.who || '').trim();
  if (who && !/^Row /.test(who)) {
    if (/^ID /.test(who)) return who.slice(3).trim();
    return lastToken(who);
  }
  const fallback = String(record?.nameFallback || '').trim();
  if (/^ID /.test(fallback)) return fallback.slice(3).trim();
  if (fallback && !/^Row /.test(fallback)) return lastToken(fallback);
  return '';
}

// Full name as shown in bar hover and grade rows (not last-name-only).
export function rosterFullName(record) {
  const who = String(record?.who || '').trim();
  if (who && !/^Row /.test(who)) return who;
  const fallback = String(record?.nameFallback || '').trim();
  if (fallback && !/^Row /.test(fallback)) return fallback;
  return '';
}

// Group accepted records into grades. values are unique scores ascending; cuts[j] is the
// start index in values of grade j (lowest grade first). People in each grade are high-to-low.
export function rosterByGrade({values, cuts, labels, records, nameFor}) {
  if (!cuts || !labels || !values || !labels.length) return [];
  const indexOf = new Map();
  values.forEach((v, i) => indexOf.set(v, i));
  const groups = labels.map(label => ({label, names: [], people: []}));
  for (const record of records || []) {
    const idx = indexOf.has(record.score) ? indexOf.get(record.score)
      : values.findIndex(v => v === record.score);
    if (idx < 0) continue;
    let g = -1;
    for (let j = 0; j < labels.length; j++) {
      if (idx >= cuts[j] && idx < cuts[j + 1]) { g = j; break; }
    }
    if (g < 0) continue;
    groups[g].people.push(record);
  }
  const nameOf = nameFor || rosterDisplayName;
  for (const group of groups) {
    group.people = sortByScoreHighToLow(group.people);
    group.names = group.people.map(nameOf).filter(Boolean);
  }
  return groups;
}

export const NEAR_POP_CAP = 25;
export function nearPopText(names, cap = NEAR_POP_CAP) {
  const list = Array.isArray(names) ? names : [];
  if (list.length <= cap) return list.join(' · ');
  return list.slice(0, cap).join(' · ') + ' … and ' + (list.length - cap) + ' more';
}


// Join student names for a histogram bar popup. Same cap and wording as the
// grade-list popover. Middle dots, not commas, so "Last, First" names stay readable.
export function joinBarNames(names, limit = NEAR_POP_CAP) {
  return nearPopText(names, limit);
}

export const LECTURE_ROWS = [
  ["Student", "Student ID", "Midterm", "Final Exam"],
  ["Emma Thompson", "S1001", 64, 73],
  ["Olivia Johnson", "S1002", 84, 74],
  ["Ava Williams", "S1003", 84, 72],
  ["Sophia Bennett", "S1004", 63, 67],
  ["Isabella Jones", "S1005", 45, 79],
  ["Mia Garcia", "S1006", 55, 50],
  ["Madison Miller", "S1007", 64, 62],
  ["Abigail Davis", "S1008", 61, 62],
  ["Emily Rodriguez", "S1009", 50, 60],
  ["Hannah Martinez", "S1010", 76, 84],
  ["Liam Hernandez", "S1011", 56, 79],
  ["Noah Wilson", "S1012", 77, 69],
  ["Jacob Anderson", "S1013", 57, 71],
  ["Ethan Thomas", "S1014", 61, 74],
  ["Mason Taylor", "S1015", 69, 59],
  ["William Moore", "S1016", 55, 65],
  ["Michael Jackson", "S1017", 64, 61],
  ["Aiden White", "S1018", 75, 78],
  ["Jayden Harris", "S1019", 88, 71],
  ["Elijah Clark", "S1020", 42, 51],
  ["James Lewis", "S1021", 62, 45],
  ["Alexander Walker", "S1022", 42, 73],
  ["Benjamin Hall", "S1023", 66, 59],
  ["Daniel Allen", "S1024", 61, 85],
  ["Matthew Young", "S1025", 65, 80],
  ["Logan King", "S1026", 83, 68],
  ["David Wright", "S1027", 72, 69],
  ["Joseph Scott", "S1028", 75, 74],
  ["Jackson Green", "S1029", 81, 73],
  ["Anthony Baker", "S1030", 87, 45],
  ["Joshua Adams", "S1031", 57, 20],
  ["Andrew Nelson", "S1032", 76, 63],
  ["Christopher Hill", "S1033", 69, 77],
  ["Gabriel Rivera", "S1034", 73, 77],
  ["Samuel Campbell", "S1035", 49, 60],
  ["Ryan Mitchell", "S1036", 62, 47],
  ["John Carter", "S1037", 66, 60],
  ["Nathan Roberts", "S1038", 72, 50],
  ["Chloe Phillips", "S1039", 84, 79],
  ["Natalie Evans", "S1040", 77, 69],
  ["Grace Turner", "S1041", 66, 69],
  ["Alyssa Parker", "S1042", 72, 71],
  ["Samantha Cruz", "S1043", 96, 70],
  ["Ashley Edwards", "S1044", 74, 75],
  ["Sarah Collins", "S1045", 63, 71],
  ["Taylor Stewart", "S1046", 56, 67],
  ["Anna Morris", "S1047", 68, 39],
  ["Jessica Morales", "S1048", 70, 68],
  ["Lily Cook", "S1049", 79, 81],
  ["Zoey Rogers", "S1050", 30, 57],
  ["Brooklyn Gutierrez", "S1051", 78, 49],
  ["Alexis Ortiz", "S1052", 70, 45],
  ["Brianna Morgan", "S1053", 63, 75],
  ["Kaylee Cooper", "S1054", 95, 62],
  ["Riley Peterson", "S1055", 78, 41],
  ["Aubrey Bailey", "S1056", 55, 63],
  ["Peyton Reed", "S1057", 72, 47],
  ["Layla Howard", "S1058", 58, 56],
  ["Kylie Ramos", "S1059", 100, 62],
  ["Allison Cox", "S1060", 70, 76],
  ["Audrey Ward", "S1061", 74, 86],
  ["Claire Richardson", "S1062", 48, 68],
  ["Lucy Watson", "S1063", 86, 77],
  ["Stella Brooks", "S1064", 66, 55],
  ["Hazel Chavez", "S1065", 71, 51],
  ["Priya Patel", "S1066", 57, 75],
  ["Mei Chen", "S1067", 92, 100],
  ["Aisha Rahman", "S1068", 55, 55],
  ["Diego Ramirez", "S1069", 54, 51],
  ["Sofia Alvarez", "S1070", 76, 61],
  ["Jamal Washington", "S1071", 93, 69],
  ["Omar Haddad", "S1072", 87, 81],
  ["Carlos Mendoza", "S1073", 77, 64],
  ["Maria Santos", "S1074", 68, 78],
  ["Jose Torres", "S1075", 59, 59],
  ["Fatima Hassan", "S1076", 89, 75],
  ["Wei Zhang", "S1077", 42, 48],
  ["Kenji Nakamura", "S1078", 73, 72],
  ["Aaliyah Bennett", "S1079", 85, 45],
  ["Zoe Hart", "S1080", 69, 56],
];

// Built-in Example class: 150 scores in a fixed order, with fictional names and IDs.
// Score values and order stay exactly as originally generated so fits do not change.
// Every first name and every last name is unique. The roster mixes common U.S. given
// names (SSA favorites for children born after 2000) and Census surnames with a
// diverse set of other familiar names.
export const EXAMPLE_GIVEN = [
  'Emma', 'Olivia', 'Omar', 'Anika', 'Ava', 'Sophia', 'Mateo', 'Luca', 'Ben', 'Daria',
  'Lars', 'Paisley', 'Chloe', 'Isabella', 'Natalie', 'Mia', 'Asha', 'Noor', 'Arjun', 'Keiko',
  'Minh', 'Elena', 'Sofia', 'Ella', 'Viktor', 'Freya', 'Skylar', 'Ari', 'Maeve', 'Grace',
  'Madison', 'Abigail', 'Samir', 'Priya', 'Emily', 'Hannah', 'Rafael', 'Giulia', 'Owen', 'Alyssa',
  'Nils', 'Jacob', 'Tamar', 'Ethan', 'Samantha', 'Mason', 'Imani', 'Farid', 'Rohan', 'William',
  'Michael', 'Paulo', 'Bruno', 'Jack', 'Anya', 'Camila', 'Ayla', 'Eden', 'Fiona', 'Ashley',
  'Aiden', 'Ayan', 'Leila', 'Meera', 'Wei', 'Jayden', 'Ivy', 'Clara', 'Leah', 'Sarah',
  'Elijah', 'Luna', 'James', 'Taylor', 'Anna', 'Alexander', 'Benjamin', 'Amir', 'Jessica', 'Mei',
  'Daniel', 'Aria', 'Lucia', 'Noah', 'Lena', 'Hailey', 'Elif', 'Maya', 'Kayla', 'Lauren',
  'Matthew', 'Logan', 'Violet', 'Hazel', 'Stella', 'Lucy', 'Marco', 'Rosa', 'Miles', 'Claire',
  'Victoria', 'Lily', 'Shira', 'Liam', 'Zoe', 'David', 'Joseph', 'Rami', 'Neel', 'Zoey',
  'Jackson', 'Ines', 'Nina', 'Ruby', 'Allison', 'Audrey', 'Alexis', 'Levi', 'Nora', 'Brianna',
  'Anthony', 'Joshua', 'Dina', 'Riley', 'Kaylee', 'Brooklyn', 'Hugo', 'Enzo', 'Cole', 'Vera',
  'Andrew', 'Christopher', 'Gabriel', 'Sean', 'Kylie', 'Amara', 'Samuel', 'Layla', 'Peyton', 'Aubrey',
  'Dara', 'Astrid', 'Elisa', 'Diego', 'Anton', 'Carla', 'Ryan', 'Amos', 'John', 'Nathan',
];
export const EXAMPLE_FAMILY = [
  'Smith', 'Gupta', 'Johnson', 'Williams', 'Rocha', 'Brown', 'Duarte', 'Jones', 'Phan', 'Ryan',
  'Yoon', 'Garcia', 'Endo', 'Miller', 'Lin', 'Davis', 'Iyer', 'Rodriguez', 'Martinez', 'Hernandez',
  'Wilson', 'Alvarez', 'Anderson', 'Tran', 'Kelly', 'Choi', 'Kaya', 'Kato', 'Thomas', 'Yang',
  'Taylor', 'Das', 'Moore', 'Jackson', 'Lee', 'Thompson', 'Lopez', 'White', 'Harris', 'Sanchez',
  'Clark', 'Ramirez', 'Sato', 'Lewis', 'Wang', 'Robinson', 'Walker', 'Young', 'Allen', 'King',
  'Wright', 'Rojas', 'Scott', 'Dang', 'Doyle', 'Shin', 'Torres', 'Hill', 'Flores', 'Zhao',
  'Green', 'Adams', 'Nelson', 'Baker', 'Silva', 'Hall', 'Costa', 'Rivera', 'Pham', 'Campbell',
  'Mitchell', 'Carter', 'Roberts', 'Phillips', 'Huang', 'Evans', 'Turner', 'Parker', 'Cruz', 'Edwards',
  'Collins', 'Perez', 'Stewart', 'Morris', 'Morales', 'Park', 'Cook', 'Rogers', 'Gutierrez', 'Zhang',
  'Ortiz', 'Morgan', 'Becker', 'Haddad', 'Lima', 'Kiprop', 'Reyes', 'Kamara', 'Trinh', 'Quinn',
  'Bae', 'Arslan', 'Goto', 'Nowak', 'Cheng', 'Haugen', 'Patel', 'Moreau', 'Hassani', 'Santos',
  'Bekele', 'Vargas', 'Osei', 'Hoang', 'Byrne', 'Kang', 'Sahin', 'Mori', 'Kozlov', 'Zhou',
  'Dahl', 'Joshi', 'Huber', 'Rashid', 'Vieira', 'Ndlovu', 'Gomez', 'Okoye', 'Nguyen', 'Murphy',
  'Kim', 'Yilmaz', 'Ito', 'Popov', 'Liu', 'Olsen', 'Sharma', 'Klein', 'Khalil', 'Pinto',
  'Okoth', 'Diaz', 'Okoro', 'Bui', 'Foley', 'Ahn', 'Moradi', 'Ikeda', 'Urban', 'Chen',
];

export function exampleScores() {
  const groups = [[53, 18, 4], [64, 24, 5], [73, 24, 5], [83, 47, 5], [93, 37, 5]];
  return groups.flatMap(([center, count, spread]) =>
    Array.from({length: count}, (_, i) => center + (i * 7 % (2 * spread + 1)) - spread));
}

export function exampleStudents() {
  return exampleScores().map((_, i) => ({
    name: EXAMPLE_GIVEN[i] + ' ' + EXAMPLE_FAMILY[i],
    id: 'H' + (1001 + i)
  }));
}

export const DEFAULT_EXAMPLE_ID = 'lecture';
export const BUILTIN_EXAMPLES = [
  {id: 'lecture', name: 'Psychology 101'},
  {id: 'seminar', name: 'Honors seminar'},
];

export function exampleGradebook(id = DEFAULT_EXAMPLE_ID) {
  if (id === 'seminar') {
    const scores = exampleScores();
    const people = exampleStudents();
    return {
      id: 'seminar',
      name: 'Honors seminar',
      rows: [['Name', 'Student ID', 'Score'], ...people.map((p, i) => [p.name, p.id, scores[i]])],
      records: scores.map((score, i) => ({row: i + 2, score, who: people[i].name}))
    };
  }
  const rows = LECTURE_ROWS.map(row => row.slice());
  const records = [];
  for (let i = 1; i < rows.length; i++) {
    const score = Number(rows[i][3]);
    if (Number.isFinite(score)) records.push({row: i + 1, score, who: String(rows[i][0])});
  }
  return {id: 'lecture', name: 'Psychology 101', rows, records};
}


// ---------------------------------------------------------------------------------------------
// Grade colors. The default is a single muted slate-teal (from the #15313A header), interpolated
// as shades: top grade darkest, bottom grade lightest. Single-hue palettes: Blue (Tableau/matplotlib
// #1F77B4 family), Teal, and Gray. Multi-color: a muted viridis-like ramp, Tableau 10 categorical,
// and a ColorBrewer RdBu diverging ramp (high grades blue, low grades red). Index 0 is the lowest grade.
// ---------------------------------------------------------------------------------------------

export const DEFAULT_PALETTE = 'teal';
// Muted viridis-like stops, top/darkest first. Gold is muted so bars stay calm and inks stay AA.
export const VIRIDIS_SPECTRUM = ['#3C2C5C', '#3A5B86', '#2D847C', '#6A9A4E', '#C2B05A'];
// Tableau 10 (high grade first). Yellow, pink, and gray are slightly deepened so bars stay visible.
export const TABLEAU_SPECTRUM = ['#4E79A7', '#F28E2B', '#E15759', '#76B7B2', '#59A14F', '#C7A014', '#B07AA1', '#D97B88', '#9C755F', '#7A7674'];
// ColorBrewer RdBu, high-first (blue → red) so low grades are red and high grades are blue.
// The mid stop is muted gray, not white, so bars stay visible on paper.
export const RDBU_SPECTRUM = ['#2166AC', '#67A9CF', '#9AA7B0', '#EF8A62', '#B2182B'];
// Dark-mode surfaces and slightly lifted ramps so bars stay visible on charcoal paper.
export const DARK_SURFACE = '#1A252B';
export const VIRIDIS_SPECTRUM_DARK = ['#6B5B94', '#5A7AAD', '#3DA89E', '#86B862', '#D4C56A'];
export const TABLEAU_SPECTRUM_DARK = ['#7A9BC4', '#F5A652', '#EC7A7A', '#8EC9C4', '#74B86A', '#D4B44A', '#C496B8', '#E598A2', '#B89580', '#A09C9A'];
export const RDBU_SPECTRUM_DARK = ['#5B9AD4', '#7FBDE0', '#B0B8C0', '#F4A080', '#E05660'];
export const PALETTES = {
  blue:    {id: 'blue',    name: 'Blue shades',  kind: 'shade', ordered: true, hue: 204.6, sat: [0.72, 0.55], light: [0.30, 0.62], darkLight: [0.48, 0.78]},
  teal:    {id: 'teal',    name: 'Teal shades',  kind: 'shade', ordered: true, hue: 196, sat: [0.32, 0.22], light: [0.32, 0.68], darkLight: [0.50, 0.80]},
  gray:    {id: 'gray',    name: 'Gray',         kind: 'shade', ordered: true, hue: 210, sat: [0.04, 0.03], light: [0.34, 0.72], darkLight: [0.52, 0.82]},
  viridis: {id: 'viridis', name: 'Viridis',      kind: 'ramp',  ordered: true, stops: VIRIDIS_SPECTRUM, darkStops: VIRIDIS_SPECTRUM_DARK},
  tableau: {id: 'tableau', name: 'Tableau 10',   kind: 'ramp',  stops: TABLEAU_SPECTRUM, darkStops: TABLEAU_SPECTRUM_DARK},
  rdbu:    {id: 'rdbu',    name: 'Blue to Red',  kind: 'ramp',  stops: RDBU_SPECTRUM, darkStops: RDBU_SPECTRUM_DARK}
};
export const PALETTE_ROWS = {
  single: ['blue', 'teal', 'gray'],
  multi: ['viridis', 'tableau', 'rdbu']
};
export const PALETTE_IDS = [...PALETTE_ROWS.single, ...PALETTE_ROWS.multi];

export function resolvePalette(id) {
  return PALETTES[id] || PALETTES[DEFAULT_PALETTE];
}

const hexToRgb = hex => {
  const n = parseInt(String(hex).replace('#', ''), 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
};
const rgbToHex = rgb => '#' + rgb.map(v => Math.round(Math.min(255, Math.max(0, v)))
  .toString(16).padStart(2, '0')).join('').toUpperCase();
const mixRgb = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
const darkenRgb = (rgb, amount) => rgb.map(v => v * (1 - amount));

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360;
  if (s <= 0) return [l * 255, l * 255, l * 255];
  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [hue2rgb(p, q, h + 1 / 3), hue2rgb(p, q, h), hue2rgb(p, q, h - 1 / 3)].map(v => v * 255);
}

function shadeRgb(spec, t, light = spec.light) {
  const s = spec.sat[0] + (spec.sat[1] - spec.sat[0]) * t;
  const l = light[0] + (light[1] - light[0]) * t;
  return hslToRgb(spec.hue, s, l);
}

function rampRgb(stops, t) {
  const list = stops.map(hexToRgb);
  if (t <= 0) return list[0].slice();
  if (t >= 1) return list[list.length - 1].slice();
  const scaled = t * (list.length - 1);
  const i = Math.min(list.length - 2, Math.floor(scaled));
  return mixRgb(list[i], list[i + 1], scaled - i);
}

const srgbToLin = c => { c = c / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };

export function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * srgbToLin(r) + 0.7152 * srgbToLin(g) + 0.0722 * srgbToLin(b);
}

export function contrastRatio(a, b) {
  const l1 = relativeLuminance(a), l2 = relativeLuminance(b);
  const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

function inkFor(wash, barRgb) {
  let amount = 0.42;
  for (let n = 0; n < 14; n++) {
    const hex = rgbToHex(darkenRgb(barRgb, amount));
    if (contrastRatio(hex, wash) >= 4.55 && contrastRatio(hex, '#FFFFFF') >= 4.55) return hex;
    amount = Math.min(0.92, amount + 0.08);
  }
  return '#15313A';
}

function inkForDark(wash, barRgb) {
  let t = 0.58;
  for (let n = 0; n < 16; n++) {
    const hex = rgbToHex(mixRgb(barRgb, [255, 255, 255], t));
    if (contrastRatio(hex, wash) >= 4.55) return hex;
    t = Math.min(0.97, t + 0.07);
  }
  return '#F4FBFA';
}

export function mixHex(a, b, t) {
  return rgbToHex(mixRgb(hexToRgb(a), hexToRgb(b), t));
}

export function paletteAppearance() {
  try {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

// One entry per grade, lowest grade first. {bar, wash, ink, line} are uppercase #RRGGBB.
// appearance is 'light' or 'dark'. The Share card always uses light palettes.
export function gradePalette(count, scheme = DEFAULT_PALETTE, appearance = 'light') {
  const spec = resolvePalette(scheme);
  const n = Math.max(1, Math.trunc(Number(count)) || 1);
  const dark = appearance === 'dark';
  const washMix = dark ? (spec.kind === 'ramp' ? 0.78 : 0.80) : (spec.kind === 'ramp' ? 0.88 : 0.90);
  const paperRgb = dark ? hexToRgb(DARK_SURFACE) : [255, 255, 255];
  return Array.from({length: n}, (_, index) => {
    const t = n === 1 ? 0.5 : (n - 1 - index) / (n - 1);
    const barRgb = spec.kind === 'ramp'
      ? rampRgb(dark && spec.darkStops ? spec.darkStops : spec.stops, t)
      : shadeRgb(spec, t, dark && spec.darkLight ? spec.darkLight : spec.light);
    const bar = rgbToHex(barRgb);
    const wash = rgbToHex(mixRgb(barRgb, paperRgb, washMix));
    const ink = dark ? inkForDark(wash, barRgb)
      : (spec.kind === 'ramp' ? inkFor(wash, barRgb)
        : (contrastRatio('#15313A', wash) >= 4.55 ? '#15313A' : inkFor(wash, barRgb)));
    const line = dark ? rgbToHex(mixRgb(barRgb, [255, 255, 255], 0.35))
      : rgbToHex(darkenRgb(barRgb, 0.22));
    return {bar, wash, ink, line};
  });
}

// Default (teal) letter-grade bars, top/dark to bottom/light, for docs and tests.
export const GRADE_RAMP = gradePalette(5, 'teal').map(s => s.bar).reverse();
