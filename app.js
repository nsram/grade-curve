import { ScorePlot } from './plot.js';
import { APP_VERSION } from './version.js';
import { buildSummaryCard, CARD_FILE_NAME } from './card.js';
import { buildGradebook, toCsv, downloadName, parseColumn, analyzeColumns, chooseScoreColumn, scoreMenuColumns, looksLikeHeader,
  percentColumns, importNotes, columnUseNote, resultLines, presetRows, presetRowsInUnits, PRESETS, matchPreset, resizeRows, percentLabel, pickPersonColumns, studentLabel, hasPersonColumns,
  rosterFullName, rosterByGrade, nearPopText,
  varianceRetained, countMaxBound, clampCountRowMaxes, clearLimitBounds, rowLimitInputBounds, clampPolicyLimits, limitsSumLine, explainLimitInfeasibility, parseSavedPresets, upsertSavedPreset, deleteSavedPreset, applyPreset,
  findSavedPresetByName, normalizePresetName, isSavedPresetKey, isBuiltinPresetKey, exampleGradebook, DEFAULT_EXAMPLE_ID, gradePalette,
  studentCount, DEFAULT_PALETTE, PALETTE_IDS, PALETTE_ROWS, paletteAppearance, MOTION_MS, motionEase, allowMotion } from './lib.js';

const $ = id => document.getElementById(id);

function paintVersion() {
  const label = 'v' + APP_VERSION;
  for (const id of ['header-version', 'app-version', 'help-version']) {
    const el = $(id);
    if (el) el.textContent = label;
  }
}
paintVersion();
const storageKey = 'lex1dx-grading-policy-v1';
const presetStorageKey = 'lex1dx-grading-presets-v1';
const percentScale = 1000000;
const defaults = presetRows('letter');
const plainPercent = /^(?:\d+(?:\.\d{0,4})?|\.\d{1,4})$/;
const nfmt = n => Number.isFinite(n) ? n.toLocaleString(undefined, {maximumSignificantDigits: 6}) : 'Out of range';
const FIT_DELAY_MS = 280;
const range = (l, r) => l === r ? String(l) : String(l) + ' – ' + String(r);

let preferences = {};
try { preferences = JSON.parse(localStorage.getItem(storageKey) || '{}'); } catch {}
const hasSavedRows = Array.isArray(preferences.rows) && preferences.rows.length >= 1 && preferences.rows.length <= 15
  && preferences.rows.every(r => r && typeof r.label === 'string' && typeof r.min === 'string' && typeof r.max === 'string');
let rows = hasSavedRows ? preferences.rows : defaults.map(r => ({...r}));
// New visitors and built-in defaults use Count. A stored units value, or a legacy
// saved policy with no units field, is left as the user last had it.
let units = preferences.units === 'percent' || preferences.units === 'count'
  ? preferences.units
  : (hasSavedRows ? 'percent' : 'count');
// First-time visitors (and older saved prefs with no flag) keep limits on.
let useLimits = preferences.useLimits !== false;
const fallbackHighFirst = preferences.highFirst !== false;
const readOrder = key => typeof preferences[key] === 'boolean' ? preferences[key] : fallbackHighFirst;
const highFirst = {
  chart: readOrder('chartHighFirst'),
  results: readOrder('resultsHighFirst'),
  policy: readOrder('policyHighFirst'),
};
const colorSchemeStart = PALETTE_IDS.includes(preferences.palette) ? preferences.palette : DEFAULT_PALETTE;
let colorScheme = colorSchemeStart;
const BAR_WIDTH_IDS = ['auto', '1', '2', '5', '10'];
const barWidthStart = BAR_WIDTH_IDS.includes(String(preferences.barWidth)) ? String(preferences.barWidth) : 'auto';
let barWidth = barWidthStart;
let classSize = 0;
let savedPresets = [];
try { savedPresets = parseSavedPresets(JSON.parse(localStorage.getItem(presetStorageKey) || '[]')); } catch { savedPresets = []; }
let totalFit = null;
let fileData = null;
let workbook = null;
let accepted = [];
let dataset = null;
let solution = null;
let manualFit = null;
let proposed = null;
let activeLimits = null;
let generation = 0;
let edit = 0;
let inspection = 0;
let busy = false;
let freshPolicyOnLoad = false;
let limitsDirty = false;
function showStartError(message) {
  try { clearTimeout(window.__gradeCurveBoot); window.__gradeCurveBoot = 0; } catch {}
  const dataset = document.getElementById('dataset');
  if (dataset && /^Loading/.test(dataset.textContent || '')) dataset.textContent = 'Could not start';
  const box = document.getElementById('alert');
  if (box) {
    box.textContent = message;
    box.hidden = !message;
    box.classList.add('error');
  }
}
let worker;
try {
  worker = new Worker(new URL('./worker.js', import.meta.url), {type: 'module'});
} catch (error) {
  showStartError('The grade engine could not start in this browser.');
}
const pending = new Map();
let nextRequest = 0;
let fitTimer = 0;
const engineLoadError = 'The grade engine could not load. Please reload this page.';
if (worker) {
  worker.onmessage = ({data: {id, result, error}}) => {
    const call = pending.get(id);
    if (!call) return;
    pending.delete(id);
    if (error) call.reject(new Error(error)); else call.resolve(result);
  };
  worker.onerror = () => {
    showStartError(engineLoadError);
    const failure = new Error(engineLoadError);
    for (const call of pending.values()) call.reject(failure);
    pending.clear();
  };
}
function call(operation, payload) {
  return new Promise((resolve, reject) => {
    if (!worker) {
      reject(new Error(engineLoadError));
      return;
    }
    const id = ++nextRequest;
    pending.set(id, {resolve, reject});
    worker.postMessage({id, operation, payload});
  });
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      units, rows, show: $('show-reference').checked,
      useLimits,
      highFirst: highFirst.policy,
      chartHighFirst: highFirst.chart,
      resultsHighFirst: highFirst.results,
      policyHighFirst: highFirst.policy,
      palette: colorScheme,
      barWidth,
      showCurve: $('show-curve').checked,
    }));
  } catch {}
}
function persistSavedPresets() {
  try { localStorage.setItem(presetStorageKey, JSON.stringify(savedPresets)); } catch {}
}
const BUILTIN_PRESET_LABELS = {letter: 'Letter (A–F)', plusminus: 'Plus/minus', passfail: 'Pass/fail'};
function fillPresetMenu() {
  const sel = $('preset');
  const current = matchPreset(rows, savedPresets, units, dataset?.n);
  sel.replaceChildren(new Option('Custom', ''));
  for (const key of ['letter', 'plusminus', 'passfail']) sel.append(new Option(BUILTIN_PRESET_LABELS[key], key));
  if (savedPresets.length) {
    const group = document.createElement('optgroup');
    group.label = 'Saved';
    for (const item of savedPresets) group.append(new Option(item.name, item.id));
    sel.append(group);
  }
  sel.value = current;
  $('delete-preset').hidden = !isSavedPresetKey(current);
}
function alert(message = '', error = false, transient = false) {
  const el = $('alert');
  el.textContent = message;
  el.hidden = !message;
  el.classList.toggle('error', error);
  if (message && transient) el.dataset.transient = '1';
  else delete el.dataset.transient;
}
function clearTransientAlert() {
  const el = $('alert');
  if (el && el.dataset.transient === '1') alert('');
}
function clearTransientNotes() {
  if (fileData) fileData.hint = '';
  const box = $('import-note');
  if (!box) return;
  box.querySelectorAll('[data-transient="1"]').forEach(el => el.remove());
  box.hidden = box.children.length === 0;
}
function clearTransientMessages() {
  clearTransientAlert();
  clearTransientNotes();
}
function setFitStatus(status) {
  document.body.dataset.fit = status;
}
function sameCuts(a, b) {
  if (a == null || b == null) return false;
  const x = Array.from(a), y = Array.from(b);
  return x.length === y.length && x.every((v, i) => v === y[i]);
}
function cutsAwayFromOptimum() {
  return !!(manualFit && solution?.fit && !sameCuts(manualFit.cuts, solution.fit.cuts));
}
function scheduleFit(delay = FIT_DELAY_MS) {
  clearTimeout(fitTimer);
  fitTimer = 0;
  if (!dataset) {
    setFitStatus('idle');
    return;
  }
  if (delay <= 0) {
    void solve();
    return;
  }
  setFitStatus('pending');
  fitTimer = setTimeout(() => { fitTimer = 0; void solve(); }, delay);
}
function changed(options = {}) {
  if (useLimits && limitsDirty) {
    const result = clampPolicyLimits(rows, {units, n: dataset?.n ?? 50000});
    if (!result.ok) {
      showLimitsNote(result.invalid[0]?.message || 'Enter a minimum and maximum for each grade.', 'error');
      limitsDirty = true;
      save();
      fillPresetMenu();
      paintLimitsChrome();
      update();
      return;
    }
    rows = result.rows;
    limitsDirty = false;
    if (result.notes.length) showLimitsNote(result.notes.join(' '));
  }
  edit++;
  inspection++;
  const fit = currentFit();
  if (fit && fit.bins.length !== rows.length) {
    solution = manualFit = proposed = activeLimits = null;
  }
  proposed = activeLimits = null;
  clearTransientMessages();
  save();
  fillPresetMenu();
  update();
  if (options.fit === false) return;
  scheduleFit(options.immediate ? 0 : FIT_DELAY_MS);
}

function classSizeForLimits() { return dataset?.n ?? 50000; }
function showLimitsNote(message = '', kind = '') {
  const el = $('limits-note');
  if (!el) return;
  el.textContent = message || '';
  el.hidden = !message;
  if (kind) el.dataset.kind = kind;
  else delete el.dataset.kind;
}
function paintLimitsChrome() {
  const sum = $('limits-sum');
  if (sum) {
    const text = dataset && useLimits ? limitsSumLine(rows, {units, n: dataset.n}) : '';
    sum.textContent = text;
    sum.hidden = !text;
  }
  const dirty = $('limits-dirty');
  const btn = $('update-curve');
  const showDirty = !!(useLimits && limitsDirty && dataset);
  if (dirty) dirty.hidden = !showDirty;
  if (btn) {
    btn.hidden = !showDirty;
    btn.disabled = !showDirty;
  }
  if (!useLimits) {
    const note = $('limits-note');
    if (note) note.hidden = true;
  }
}
function syncLimitInputBounds() {
  const n = classSizeForLimits();
  [...document.querySelectorAll('#grade-rows tr')].forEach(tr => {
    const j = Number(tr.dataset.index);
    if (!Number.isFinite(j) || !rows[j]) return;
    const b = rowLimitInputBounds(rows, j, {units, n});
    const nums = tr.querySelectorAll('input[type=number]');
    if (nums[0]) { nums[0].min = String(b.minMin); nums[0].max = String(b.minMax); }
    if (nums[1]) { nums[1].min = String(b.maxMin); nums[1].max = String(b.maxMax); }
  });
}
function clearLimitPendingMarks() {
  document.querySelectorAll('#grade-rows input.limit-pending').forEach(el => el.classList.remove('limit-pending'));
}
function inputsForGrade(index) {
  const tr = [...document.querySelectorAll('#grade-rows tr')].find(t => Number(t.dataset.index) === index);
  return tr ? [...tr.querySelectorAll('input[type=number]')] : [];
}
function onLimitFieldInput(row, key, input) {
  row[key] = input.value;
  const j = rows.indexOf(row);
  if (units === 'count' && key === 'max') {
    const cap = countCap();
    const v = Number(row.max);
    if (Number.isFinite(v) && v > cap) {
      row.max = String(cap);
      input.value = row.max;
    }
  }
  const v = Number(row[key]);
  if (Number.isFinite(v) && j >= 0) {
    const nums = inputsForGrade(j);
    if (key === 'min' && Number.isFinite(Number(row.max)) && Number(row.max) < v) {
      const cap = units === 'percent' ? 100 : countCap();
      const raised = Math.min(cap, v);
      row.max = String(raised);
      if (nums[1]) nums[1].value = row.max;
      showLimitsNote((row.label || 'This grade') + ' max raised to ' + row.max + ' to match the minimum.');
    }
    if (key === 'max' && Number.isFinite(Number(row.min)) && Number(row.min) > v) {
      row.min = String(v);
      if (nums[0]) nums[0].value = row.min;
      showLimitsNote((row.label || 'This grade') + ' min lowered to ' + row.min + ' to match the maximum.');
    }
  }
  const raw = row[key];
  const pending = raw === '' || !Number.isFinite(Number(raw)) || (units === 'count' && raw !== '' && !Number.isInteger(Number(raw)));
  input.classList.toggle('limit-pending', pending);
  limitsDirty = true;
  save();
  fillPresetMenu();
  syncLimitInputBounds();
  paintLimitsChrome();
}
function commitLimitEdits({immediate = true, prefer} = {}) {
  clearLimitPendingMarks();
  if (!useLimits) {
    limitsDirty = false;
    paintLimitsChrome();
    return true;
  }
  const result = clampPolicyLimits(rows, {units, n: dataset?.n ?? 50000, prefer});
  if (!result.ok) {
    for (const item of result.invalid) {
      const nums = inputsForGrade(item.index);
      const el = item.key === 'min' ? nums[0] : nums[1];
      if (el) el.classList.add('limit-pending');
    }
    showLimitsNote(result.invalid[0]?.message || 'Enter a minimum and maximum for each grade.', 'error');
    limitsDirty = true;
    paintLimitsChrome();
    return false;
  }
  rows = result.rows;
  limitsDirty = false;
  if (result.notes.length) showLimitsNote(result.notes.join(' '));
  else {
    const el = $('limits-note');
    if (el && (el.dataset.kind === 'error' || el.dataset.kind === 'infeasible')) showLimitsNote('');
  }
  save();
  fillPresetMenu();
  limitInputs();
  paintLimitsChrome();
  if (immediate && dataset) changed({immediate: true});
  else update();
  return true;
}

function gradeCap() { return Math.min(15, dataset?.d ?? 15); }
function countCap(k = rows.length) { return countMaxBound(dataset?.n ?? 50000, k); }
function clampPolicyCountMaxes() {
  if (units !== 'count') return false;
  const before = rows.map(r => r.max).join('\0');
  rows = clampCountRowMaxes(rows, dataset?.n ?? 50000);
  return rows.map(r => r.max).join('\0') !== before;
}
function addGrade() {
  if (rows.length >= gradeCap()) return;
  if (limitsDirty && !commitLimitEdits({immediate: false})) return;
  limitsDirty = false;
  rows = resizeRows(rows, rows.length + 1, {units, n: dataset?.n ?? 50000});
  changed({immediate: true});
  limitInputs();
}
function removeGrade(index) {
  if (rows.length <= 1) return;
  if (limitsDirty && !commitLimitEdits({immediate: false})) return;
  limitsDirty = false;
  rows = rows.filter((_, j) => j !== index);
  changed({immediate: true});
  limitInputs();
}
function limitInputs() {
  $('k').value = rows.length;
  $('units').value = units;
  fillPresetMenu();
  $('min-heading').textContent = units === 'percent' ? 'Min %' : 'Min #';
  $('max-heading').textContent = units === 'percent' ? 'Max %' : 'Max #';
  $('units').title = units === 'percent' ? 'Percents become whole students.' : 'Each grade needs at least one student.';
  syncOrderButtons();
  $('order-top').textContent = highFirst.policy ? 'Highest' : 'Lowest';
  $('order-bottom').textContent = highFirst.policy ? 'Lowest' : 'Highest';
  const atCap = rows.length >= gradeCap();
  $('add-grade').disabled = atCap;
  $('add-grade').title = atCap ? 'At most ' + gradeCap() + ' grades.' : '';
  const palette = gradePalette(rows.length, colorScheme, paletteAppearance());
  const order = highFirst.policy ? [...rows.keys()].reverse() : [...rows.keys()];
  $('grade-rows').replaceChildren(...order.map(j => {
    const row = rows[j];
    const tr = document.createElement('tr');
    const swatch = palette[j];
    tr.dataset.index = String(j);
    tr.dataset.gradeColor = swatch.bar;
    tr.style.setProperty('--grade-color', swatch.bar);
    tr.style.setProperty('--grade-wash', swatch.wash);
    tr.style.setProperty('--grade-ink', swatch.ink);
    for (const key of ['label', 'min', 'max']) {
      const td = tr.insertCell();
      const input = document.createElement('input');
      input.setAttribute('aria-label', (key === 'label' ? 'Grade label' : key === 'min' ? 'Minimum' : 'Maximum') + ' for ' + (row.label || 'row ' + (j + 1)));
      input.value = row[key];
      if (key === 'label') {
        input.className = 'grade-label';
        input.maxLength = 12;
        input.placeholder = 'Name';
        input.title = 'Rename this grade';
        td.className = 'grade-cell';
        const chip = document.createElement('span');
        chip.className = 'grade-chip';
        chip.setAttribute('aria-hidden', 'true');
        td.append(chip, input);
      } else {
        input.type = 'number';
        const bounds = rowLimitInputBounds(rows, j, {units, n: classSizeForLimits()});
        if (key === 'min') {
          input.min = String(bounds.minMin);
          input.max = String(bounds.minMax);
        } else {
          input.min = String(bounds.maxMin);
          input.max = String(bounds.maxMax);
        }
        input.step = units === 'count' ? '1' : 'any';
      }
      if (key === 'label') {
        input.addEventListener('input', () => {row[key] = input.value; changed();});
      } else {
        input.addEventListener('input', () => onLimitFieldInput(row, key, input));
        input.addEventListener('change', () => commitLimitEdits({prefer: {index: j, key}}));
      }
      if (key !== 'label') td.append(input);
    }
    const students = tr.insertCell();
    students.className = 'students';
    const score = tr.insertCell();
    score.className = 'range';
    const actions = tr.insertCell();
    actions.className = 'row-actions';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'row-remove';
    remove.setAttribute('aria-label', 'Remove grade' + (row.label ? ' ' + row.label : ''));
    remove.title = 'Remove grade';
    remove.disabled = rows.length <= 1;
    remove.innerHTML = '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false"><path d="M4 4l8 8M12 4L4 12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></svg>';
    remove.addEventListener('click', () => removeGrade(j));
    actions.append(remove);
    return tr;
  }));
  syncLimitsMode();
}
function parsePolicy() {
  if (!dataset) throw new Error('Load scores first.');
  const labels = rows.map(r => r.label.trim());
  if (labels.includes('') || new Set(labels).size !== labels.length) throw new Error('Each grade needs a distinct label.');
  if (rows.length > dataset.d) throw new Error('Only ' + dataset.d + ' distinct scores. Use at most ' + dataset.d + ' grades.');
  const lower = [];
  const upper = [];
  let minPercent = 0;
  let maxPercent = 0;
  rows.forEach((row, j) => {
    const min = Number(row.min);
    const max = Number(row.max);
    const limit = units === 'percent' ? 100 : countMaxBound(dataset.n, rows.length);
    if (!row.min || !row.max || !Number.isFinite(min) || !Number.isFinite(max) ||
        min < (units === 'count' ? 1 : 0) || max < min || max > limit) {
      const lo = units === 'count' ? 1 : 0;
      if (units === 'count' && Number.isFinite(max) && max > limit)
        throw new Error(labels[j] + ' allows up to ' + max + ' students, but with ' + rows.length +
          ' grades this class of ' + dataset.n + ' can give at most ' + limit +
          ' to any one grade. Lower that maximum, or clear the limits and set them for this class.');
      throw new Error(labels[j] + ' needs a minimum and maximum between ' + lo + ' and ' + limit + ', with the minimum no larger than the maximum.');
    }
    if (units === 'percent') {
      if (!plainPercent.test(row.min) || !plainPercent.test(row.max))
        throw new Error('Enter percentages with up to four decimal places.');
      const l = Math.round(min * 10000);
      const u = Math.round(max * 10000);
      minPercent += l;
      maxPercent += u;
      lower.push(Math.max(1, Math.ceil(dataset.n * l / percentScale)));
      upper.push(Math.floor(dataset.n * u / percentScale));
    } else {
      if (!Number.isInteger(min) || !Number.isInteger(max)) throw new Error('Enter whole numbers for student counts.');
      lower.push(min);
      upper.push(max);
    }
  });
  let note = '';
  if (minPercent > percentScale) note = 'Minimum percentages add up to ' + nfmt(minPercent / 10000) + '%, above 100%.';
  if (units === 'percent' && maxPercent < percentScale) note = 'Maximum percentages add up to ' + nfmt(maxPercent / 10000) + '%, below 100%.';
  return {lower, upper, note};
}

function solverLimits() {
  const k = rows.length;
  if (!useLimits) return {lower: Array(k).fill(1), upper: Array(k).fill(countMaxBound(dataset.n, k)), note: ''};
  return parsePolicy();
}
function syncLimitsMode() {
  const off = !useLimits;
  const policy = document.querySelector('.policy');
  if (policy) policy.classList.toggle('is-off', off);
  const box = $('use-limits');
  if (box) {
    box.checked = useLimits;
    box.setAttribute('aria-checked', String(useLimits));
  }
  const hint = $('limits-off-hint');
  if (hint) hint.hidden = !off;
  for (const el of document.querySelectorAll('#grade-rows input[type=number]')) el.disabled = off;
  if ($('units')) $('units').disabled = off;
}
async function solve() {
  const version = generation;
  const revision = ++edit;
  ++inspection;
  clearTimeout(fitTimer);
  fitTimer = 0;
  try {
    const limits = solverLimits();
    busy = true;
    setFitStatus('updating');
    const result = await call('solve', limits);
    if (version !== generation || revision !== edit) return;
    solution = result;
    busy = false;
    const blocked = useLimits && result.status !== 'feasible';
    setFitStatus(blocked ? 'proposed' : 'ready');
    activeLimits = useLimits ? limits : null;
    if (blocked) {
      proposed = rows.map((row, j) => ({
        label: row.label, min: String(Math.min(limits.lower[j], result.fit.bins[j].count)),
        max: String(Math.max(limits.upper[j], result.fit.bins[j].count))
      }));
      const message = limits.note || explainLimitInfeasibility({
        status: result.status,
        labels: rows.map(r => r.label),
        lower: limits.lower,
        upper: limits.upper,
        bins: result.fit.bins,
        values: dataset.values,
        counts: dataset.counts,
        n: dataset.n,
        units,
        rowMins: rows.map(r => Number(r.min)),
        rowMaxes: rows.map(r => Number(r.max))
      });
      showLimitsNote(message, 'infeasible');
    } else {
      proposed = null;
      if (useLimits) {
        const el = $('limits-note');
        if (el && el.dataset.kind === 'infeasible') showLimitsNote('');
      }
    }
    update();
  } catch (error) {
    if (version !== generation || revision !== edit) return;
    busy = false;
    setFitStatus(solution ? (proposed ? 'proposed' : 'ready') : 'error');
    const msg = error.message || 'These limits could not be applied.';
    const limitIssue = /label|minimum|maximum|whole number|percent|grade|student|limit|Load scores|distinct/i.test(msg);
    if (limitIssue) showLimitsNote(msg, 'error');
    else alert(msg, true);
    update();
  }
}
function currentFit() { return manualFit || solution?.fit; }
function renderVariance(fit) {
  const el = $('variance');
  const label = pct => pct == null ? 'Fit: —' : 'Fit: ' + percentLabel(pct) + '%';
  if (!fit || !totalFit || totalFit.structuralZero || totalFit.numericZero || fit.numericZero) {
    el.textContent = 'Fit: —';
    return;
  }
  el.textContent = label(varianceRetained(fit.normalizedSSE, totalFit.normalizedSSE));
}
let resultMotion = {raf: 0, start: 0, from: new Map(), to: new Map()};
function stopResultMotion() {
  if (resultMotion.raf) {
    cancelAnimationFrame(resultMotion.raf);
    resultMotion.raf = 0;
  }
}
function rangePhrase(bin) {
  return bin.min === bin.max ? 'scored ' + nfmt(bin.min) : 'scored ' + nfmt(bin.min) + ' to ' + nfmt(bin.max);
}
function writeResultText(li, count, percent, range, outside) {
  const text = li.querySelector('.result-text');
  text.textContent = studentCount(count) + ' (' + percentLabel(percent) + '%) ' + range + '.';
  if (outside) text.append(Object.assign(document.createElement('span'), {className: 'limit', textContent: ' Outside your limits.'}));
}
function writeStudentsCell(td, n, percent, outsideNote) {
  td.replaceChildren(document.createTextNode(n.toLocaleString()));
  const meta = document.createElement('small');
  meta.textContent = percentLabel(percent) + '%' + (outsideNote || '');
  td.append(meta);
}
function tickResultMotion(now) {
  resultMotion.raf = 0;
  const e = motionEase((now - resultMotion.start) / MOTION_MS);
  for (const [index, to] of resultMotion.to) {
    const from = resultMotion.from.get(index) || to;
    const count = Math.round(from.count + (to.count - from.count) * e);
    const percent = from.percent + (to.percent - from.percent) * e;
    if (to.li) writeResultText(to.li, count, percent, to.range, e >= 1 ? to.outside : from.outside && to.outside);
    if (to.td) {
      to.td.classList.toggle('outside', to.outside);
      writeStudentsCell(to.td, count, percent, e >= 1 ? to.note : (from.note && to.note ? to.note : ''));
    }
  }
  if (e < 1) resultMotion.raf = requestAnimationFrame(tickResultMotion);
  else {
    resultMotion.from = resultMotion.to;
    resultMotion.to = new Map();
  }
}
function paintResultState(items, immediate) {
  stopResultMotion();
  const to = new Map(items.map(item => [item.index, item]));
  const run = !immediate && allowMotion() && resultMotion.from.size && items.some(item => {
    const from = resultMotion.from.get(item.index);
    return from && (from.count !== item.count || Math.abs(from.percent - item.percent) > 1e-6);
  });
  if (!run) {
    for (const item of items) {
      if (item.li) writeResultText(item.li, item.count, item.percent, item.range, item.outside);
      if (item.td) {
        item.td.classList.toggle('outside', item.outside);
        writeStudentsCell(item.td, item.count, item.percent, item.note);
      }
    }
    resultMotion.from = to;
    return;
  }
  resultMotion.to = to;
  resultMotion.start = performance.now();
  resultMotion.raf = requestAnimationFrame(tickResultMotion);
}
function flipElements(elements, firstRects) {
  for (const el of elements) {
    const first = firstRects.get(el.dataset.gradeIndex ?? el.dataset.index);
    if (!first) continue;
    const last = el.getBoundingClientRect();
    const dy = first.top - last.top;
    if (Math.abs(dy) < 1) continue;
    el.style.transition = 'none';
    el.style.transform = 'translateY(' + dy + 'px)';
    el.getBoundingClientRect();
    el.style.transition = 'transform ' + MOTION_MS + 'ms ease-out';
    el.style.transform = '';
    const done = ev => {
      if (ev.propertyName && ev.propertyName !== 'transform') return;
      el.style.transition = '';
      el.removeEventListener('transitionend', done);
    };
    el.addEventListener('transitionend', done);
  }
}
function renderResults(fit) {
  const list = $('results-list');
  const context = $('results-context');
  renderVariance(fit);
  if (!dataset || !fit) {
    stopResultMotion();
    resultMotion.from = new Map();
    context.textContent = (busy || document.body.dataset.fit === 'pending') ? 'Working…' : '';
    list.replaceChildren();
    return;
  }
  const outside = (j, n) => activeLimits && (n < activeLimits.lower[j] || n > activeLimits.upper[j]);
  context.textContent = manualFit ? 'Adjusted by hand.'
    : proposed ? 'Closest curve for these limits.'
    : dataset.n.toLocaleString() + ' students.';
  const palette = gradePalette(rows.length, colorScheme, paletteAppearance());
  const lines = resultLines({labels: rows.map(r => r.label.trim()), bins: fit.bins, total: dataset.n, format: nfmt, outside, highFirst: highFirst.results});
  const reduce = !allowMotion();
  for (const li of list.children) {
    li.style.transition = 'none';
    li.style.transform = '';
  }
  const firstRects = new Map();
  if (!reduce) {
    for (const li of list.children) firstRects.set(li.dataset.gradeIndex, li.getBoundingClientRect());
  }
  const old = new Map([...list.children].map(li => [li.dataset.gradeIndex, li]));
  const items = lines.map(line => {
    const key = String(line.index);
    let li = old.get(key);
    if (!li) {
      li = document.createElement('li');
      const summary = document.createElement('div');
      summary.className = 'result-summary';
      const chip = Object.assign(document.createElement('span'), {className: 'grade-chip'});
      chip.setAttribute('aria-hidden', 'true');
      const badge = Object.assign(document.createElement('span'), {className: 'grade-badge'});
      const text = Object.assign(document.createElement('span'), {className: 'result-text'});
      summary.append(chip, badge, text);
      const names = document.createElement('div');
      names.className = 'roster-names';
      li.append(summary, names);
    }
    const swatch = palette[line.index];
    const bin = fit.bins[line.index];
    li.classList.toggle('outside', line.outside);
    li.dataset.gradeIndex = key;
    li.querySelector('.grade-badge').textContent = line.label;
    if (swatch) {
      li.dataset.gradeColor = swatch.bar;
      li.style.setProperty('--grade-color', swatch.bar);
      li.style.setProperty('--grade-wash', swatch.wash);
      li.style.setProperty('--grade-ink', swatch.ink);
      li.querySelector('.grade-chip').style.backgroundColor = swatch.bar;
      const badge = li.querySelector('.grade-badge');
      badge.style.backgroundColor = swatch.wash;
      badge.style.color = swatch.ink;
    }
    return {li, index: line.index, count: bin.count, percent: bin.count / dataset.n * 100, range: rangePhrase(bin), outside: line.outside, note: ''};
  });
  const sameSet = items.length === old.size && items.every(item => old.has(String(item.index)));
  list.replaceChildren(...items.map(item => item.li));
  if (!reduce && sameSet && firstRects.size) flipElements(items.map(item => item.li), firstRects);
  paintResultState(items, reduce || !sameSet);
}
function update() {
  const fit = currentFit();
  const reference = solution?.reference;
  const outside = (j, n) => activeLimits && (n < activeLimits.lower[j] || n > activeLimits.upper[j]);
  renderResults(fit);
  const outsideManual = manualFit && manualFit.bins.some((bin, j) => outside(j, bin.count));
  $('apply').hidden = !proposed || !useLimits;
  const canExport = !!(fit && !proposed && !outsideManual && !busy && document.body.dataset.fit !== 'pending');
  $('export').disabled = !canExport;
  $('share').disabled = !canExport;

  $('reset-cuts').hidden = !cutsAwayFromOptimum();
  $('clear-limits').disabled = !dataset || busy || !useLimits;
  syncLimitsMode();
  [...$('grade-rows').rows].forEach(tr => {
    const j = Number(tr.dataset.index);
    const bin = fit?.bins[j];
    const n = bin?.count;
    const td = tr.querySelector('.students');
    const score = tr.querySelector('.range');
    td.classList.toggle('outside', !!bin && outside(j, n));
    td.replaceChildren(document.createTextNode(bin ? n.toLocaleString() : '—'));
    if (bin) {
      const meta = document.createElement('small');
      meta.textContent = percentLabel(n / dataset.n * 100) + '%' + (proposed && outside(j, n) ? ' · outside' : '');
      td.append(meta);
    }
    score.textContent = bin ? range(bin.min, bin.max) : '—';
  });
  plot.scheme = colorScheme;
  plot.set(dataset, fit?.cuts, reference?.cuts, rows.map(r => r.label), $('show-reference').checked, highFirst.chart);
  paintGradeNames(fit?.cuts, rows.map(r => r.label), dataset);
  paintLimitsChrome();
}
async function manual(cuts) {
  clearTransientMessages();
  const request = ++inspection;
  const stamp = edit;
  try {
    const result = await call('inspect', {cuts});
    if (request !== inspection || stamp !== edit || !solution) return;
    manualFit = result;
    update();
  } catch (error) {
    if (request === inspection && stamp === edit) alert(error.message, true);
  }
}
let byScore = new Map();
let openNearPop = null;
let nearNameObs = null;
function closeNearPop() {
  if (!openNearPop) return;
  openNearPop.hidden = true;
  if (openNearPop._btn) openNearPop._btn.setAttribute('aria-expanded', 'false');
  openNearPop = null;
}
function positionNearPop(btn, pop) {
  const br = btn.getBoundingClientRect();
  pop.style.position = 'fixed';
  pop.style.left = Math.max(8, br.left) + 'px';
  pop.style.right = 'auto';
  pop.style.top = (br.bottom + 4) + 'px';
  pop.style.bottom = 'auto';
  const pr = pop.getBoundingClientRect();
  if (pr.bottom > window.innerHeight - 8) {
    pop.style.top = 'auto';
    pop.style.bottom = (window.innerHeight - br.top + 4) + 'px';
  }
  if (pr.right > window.innerWidth - 8) {
    pop.style.left = 'auto';
    pop.style.right = '8px';
  }
}
function openNearPopFor(btn, pop) {
  if (openNearPop && openNearPop !== pop) closeNearPop();
  if (pop.parentElement !== document.body) document.body.append(pop);
  pop.hidden = false;
  btn.setAttribute('aria-expanded', 'true');
  pop._btn = btn;
  openNearPop = pop;
  positionNearPop(btn, pop);
}
let hasPeople = false;
function filePeople() {
  const rows = fileData?.rows;
  if (!rows) return {nameCols: [], idCol: -1};
  const raw = $('column')?.value;
  const fromSelect = raw !== '' && raw != null ? Number(raw) : NaN;
  const fromHeader = (rows[0] || []).findIndex(h => /^score$/i.test(String(h || '').trim()));
  const col = Number.isFinite(fromSelect) && fromSelect >= 0 ? fromSelect
    : (fromHeader >= 0 ? fromHeader : (rows[0] || []).length - 1);
  return pickPersonColumns(rows, !!$('header')?.checked, col);
}
function enrichRecords(records) {
  const rows = fileData?.rows;
  if (!rows) {
    hasPeople = records.some(r => r.who && !/^Row /.test(r.who));
    return records.map(r => ({...r, who: (r.who && !/^Row /.test(r.who)) ? r.who : ''}));
  }
  const people = filePeople();
  hasPeople = hasPersonColumns(people);
  return records.map(r => {
    const row = rows[r.row - 1] || [];
    const who = studentLabel(row, people) || '';
    const fallback = people.idCol >= 0 && row[people.idCol] != null && String(row[people.idCol]).trim() !== ''
      ? 'ID ' + String(row[people.idCol]).trim() : '';
    return {...r, who, nameFallback: fallback};
  });
}
function bindNameMore(btn, pop, names) {
  pop.textContent = nearPopText(names);
  let leaveTimer = 0;
  let openedByHover = false;
  const isFine = event => event.pointerType !== 'touch';
  const cancel = () => clearTimeout(leaveTimer);
  const later = () => { leaveTimer = setTimeout(() => { if (openNearPop === pop) closeNearPop(); }, 160); };
  btn.addEventListener('pointerenter', event => {
    if (!isFine(event)) return;
    cancel();
    openedByHover = true;
    openNearPopFor(btn, pop);
  });
  btn.addEventListener('pointerleave', event => { if (isFine(event)) later(); });
  pop.addEventListener('pointerenter', event => { if (isFine(event)) cancel(); });
  pop.addEventListener('pointerleave', event => { if (isFine(event)) later(); });
  btn.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    if (openedByHover && openNearPop === pop) { openedByHover = false; return; }
    openedByHover = false;
    if (openNearPop === pop) closeNearPop();
    else openNearPopFor(btn, pop);
  });
}
function paintNameLine(holder, names) {
  holder.replaceChildren();
  const pop = document.createElement('div');
  pop.className = 'name-pop';
  pop.hidden = true;
  pop.setAttribute('role', 'tooltip');
  const sep = () => Object.assign(document.createElement('span'), {className: 'roster-sep', textContent: '·'});
  const addName = name => {
    const span = document.createElement('span');
    span.className = 'roster-name';
    span.textContent = name;
    holder.append(span);
  };
  const fill = (shown, more) => {
    holder.replaceChildren();
    shown.forEach((name, i) => { if (i) holder.append(sep()); addName(name); });
    if (more) {
      if (shown.length) holder.append(sep());
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'roster-more';
      btn.textContent = '…';
      btn.setAttribute('aria-label', more + ' more students');
      btn.setAttribute('aria-expanded', 'false');
      holder.append(btn);
      holder.append(pop);
      bindNameMore(btn, pop, names);
    } else {
      holder.append(pop);
    }
    return holder.scrollHeight <= holder.clientHeight + 1 && holder.scrollWidth <= holder.clientWidth + 1;
  };
  if (!names.length) return;
  if (fill(names, 0)) return;
  let lo = 0, hi = names.length - 1, best = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (fill(names.slice(0, mid), names.length - mid)) { best = mid; lo = mid + 1; }
    else hi = mid - 1;
  }
  fill(names.slice(0, best), names.length - best);
}
function layoutAllRosterNames(root) {
  root.querySelectorAll('.roster-names').forEach(holder => {
    const names = holder._names;
    if (!names) return;
    const width = holder.clientWidth;
    const overflowed = holder.scrollHeight > holder.clientHeight + 1 || holder.scrollWidth > holder.clientWidth + 1;
    const hasMore = !!holder.querySelector('.roster-more');
    if (holder._fitWidth === width && !(overflowed && !hasMore)) return;
    closeNearPop();
    paintNameLine(holder, names);
    holder._names = names;
    holder._fitWidth = holder.clientWidth;
  });
}
function paintGradeNames(cuts, labels, data) {
  const list = $('results-list');
  if (!list) return;
  closeNearPop();
  document.querySelectorAll('body > .name-pop').forEach(el => el.remove());
  const holders = [...list.querySelectorAll('.roster-names')];
  if (!hasPeople || !data || !cuts || !labels) {
    list.classList.add('no-names');
    holders.forEach(holder => { holder.replaceChildren(); holder._names = []; holder.hidden = true; });
    return;
  }
  list.classList.remove('no-names');
  const groups = rosterByGrade({
    values: data.values, cuts, labels,
    records: accepted,
    nameFor: rosterFullName
  });
  const byIndex = new Map(groups.map((group, j) => [String(j), group]));
  const built = [];
  holders.forEach(holder => {
    const li = holder.closest('li');
    const names = byIndex.get(li?.dataset.gradeIndex)?.names || [];
    holder.hidden = false;
    holder._names = names;
    holder._fitWidth = undefined;
    built.push({holder, names});
  });
  requestAnimationFrame(() => {
    built.forEach(({holder, names}) => {
      paintNameLine(holder, names);
      holder._names = names;
      holder._fitWidth = holder.clientWidth;
    });
    if (!nearNameObs) nearNameObs = new ResizeObserver(() => layoutAllRosterNames(list));
    nearNameObs.disconnect();
    built.forEach(({holder}) => nearNameObs.observe(holder));
  });
}
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeNearPop(); });
document.addEventListener('pointerdown', event => {
  if (!openNearPop) return;
  if (openNearPop.contains(event.target) || openNearPop._btn?.contains(event.target)) return;
  closeNearPop();
});
const plot = new ScorePlot($('plot'), $('hist'), $('handles'), $('cut-summary'), manual, {
  tip: $('bar-tip'),
  studentsAt: score => byScore.get(score) || []
});
plot.onMove = (cuts, labels, data) => paintGradeNames(cuts, labels, data);
plot.scheme = colorScheme;
plot.barWidth = barWidth;
plot.showCurve = preferences.showCurve !== false;
if ($('bar-width')) $('bar-width').value = barWidth;
if ($('show-curve')) $('show-curve').checked = plot.showCurve;

const localeDecimal = (() => {
  try { return new Intl.NumberFormat().formatToParts(1.1).find(p => p.type === 'decimal')?.value || '.'; } catch { return '.'; }
})();
function renderNotes(notes) {
  const box = $('import-note');
  box.replaceChildren(...notes.map(note => {
    const p = document.createElement('p');
    p.className = note.kind;
    p.textContent = note.text;
    if (note.transient) p.dataset.transient = '1';
    return p;
  }));
  box.hidden = notes.length === 0;
}
function updateColumnUse(scoreCol, people) {
  const el = $('column-use');
  if (!el) return;
  if (!fileData?.rows) { el.hidden = true; el.textContent = ''; return; }
  const hasHeader = $('header').checked;
  el.textContent = columnUseNote({
    rows: fileData.rows, hasHeader, scoreCol,
    nameCols: people?.nameCols || [],
    columnCount: fileData.rows.reduce((n, row) => Math.max(n, row.length), 0)
  });
  el.hidden = false;
}
function showFileOptions() {
  const hasHeader = $('header').checked;
  const columns = analyzeColumns(fileData.rows, {hasHeader, localeDecimal,
    percentCols: fileData.percentCols || []});
  fileData.columns = columns;
  const people = pickPersonColumns(fileData.rows, hasHeader);
  const menu = scoreMenuColumns(columns, people);
  $('column').replaceChildren(...menu.map(c => new Option(
    c.header + (c.numeric ? '  (' + c.numeric.toLocaleString() + ' numbers)' : '  (text)'), String(c.index))));
  if (columns.length) {
    const pick = chooseScoreColumn(columns);
    if (menu.some(c => c.index === pick.index)) $('column').value = String(pick.index);
    else if (menu.length) $('column').value = String(menu[0].index);
    fileData.hint = pick.message;
  }
  $('column-wrap').hidden = !columns.length;
  $('header-wrap').hidden = false;
  $('sheet-wrap').hidden = !workbook;
}
function countLimitsFitClass(n) {
  return rows.every(row => {
    const min = Number(row.min);
    const max = Number(row.max);
    return row.min && row.max && Number.isInteger(min) && Number.isInteger(max)
      && min >= 1 && max >= min && max <= countMaxBound(n, rows.length);
  });
}
function countLimitsCoverClass(n) {
  if (!countLimitsFitClass(n)) return false;
  const mins = rows.map(r => Number(r.min));
  const maxes = rows.map(r => Number(r.max));
  return mins.reduce((a, b) => a + b, 0) <= n && maxes.reduce((a, b) => a + b, 0) >= n;
}
function presetKeyByLabels(current) {
  return Object.keys(PRESETS).find(key =>
    PRESETS[key].labels.length === current.length &&
    PRESETS[key].labels.every((label, j) => current[j].label === label)) || '';
}
function applyFirstLoadPolicy(n) {
  units = 'count';
  useLimits = true;
  rows = n >= 1 ? presetRowsInUnits('letter', 'count', n) : defaults.map(r => ({...r}));
  proposed = activeLimits = null;
  if ($('units')) $('units').value = 'count';
  const box = $('use-limits');
  if (box) {
    box.checked = true;
    box.setAttribute('aria-checked', 'true');
  }
  syncLimitsMode();
}
async function prepareData(records, label, notes = []) {
  // readFile clears dataset before this runs, so keep the last class size for preset matching
  // unless this is a fresh file load, which drops the previous class's policy entirely.
  const startFresh = freshPolicyOnLoad;
  freshPolicyOnLoad = false;
  const prevN = dataset?.n || classSize;
  const builtinKey = startFresh ? '' : (() => {
    const matched = matchPreset(rows, [], units, prevN);
    if (isBuiltinPresetKey(matched)) return matched;
    const fromPercent = matchPreset(rows, [], 'percent');
    return isBuiltinPresetKey(fromPercent) ? fromPercent : '';
  })();
  const token = ++generation;
  ++edit;
  ++inspection;
  clearTimeout(fitTimer);
  fitTimer = 0;
  dataset = solution = manualFit = proposed = activeLimits = totalFit = null;
  hasPeople = false;
  busy = false;
  setFitStatus('idle');
  accepted = [];
  try { clearTimeout(window.__gradeCurveBoot); window.__gradeCurveBoot = 0; } catch {}
  $('dataset').textContent = label;
  $('dataset-meta').textContent = '';
  renderNotes(notes);
  alert();
  limitInputs();
  update();
  if (records.length === 0 || records.length > 50000) {
    alert(records.length ? 'At most 50,000 scores.' : 'No numeric scores in this column.', true);
    return;
  }
  try {
    const data = await call('load', {scores: records.map(row => row.score)});
    if (token !== generation) return;
    dataset = data;
    accepted = enrichRecords(records);
    byScore = new Map();
    for (const record of accepted) {
      const same = byScore.get(record.score);
      if (same) same.push(record); else byScore.set(record.score, [record]);
    }
    $('dataset-meta').textContent = data.n.toLocaleString() + ' scores  ·  ' + data.d.toLocaleString() + ' distinct';
    if (rows.length > data.d) $('dataset-meta').textContent += '  ·  at most ' + data.d + ' grades';
    classSize = data.n;
    if (startFresh) {
      applyFirstLoadPolicy(data.n);
      fillPresetMenu();
      save();
    } else if (units === 'count' && builtinKey) {
      rows = presetRowsInUnits(builtinKey, 'count', data.n);
    } else if (units === 'count') {
      rows = clampCountRowMaxes(rows, data.n);
      if (!countLimitsCoverClass(data.n)) {
        const key = presetKeyByLabels(rows);
        if (key) {
          rows = presetRowsInUnits(key, 'count', data.n);
        } else {
          applyFirstLoadPolicy(data.n);
          alert('The previous student-count limits did not fit this class of ' + data.n + '. Limits were reset to the defaults for this class.');
        }
        fillPresetMenu();
        save();
      }
    }
    totalFit = await call('inspect', {cuts: [0, data.d]});
    if (token !== generation) return;
    limitInputs();
    update();
    await solve();
  } catch (error) {
    if (token === generation) alert(error.message, true);
  }
}
function loadColumn() {
  const col = Number($('column').value);
  const parsed = parseColumn(fileData.rows, {col, hasHeader: $('header').checked, localeDecimal,
    percentFormat: (fileData.percentCols || []).includes(col), fractionToPercent: $('fraction').checked});
  $('fraction-wrap').hidden = !(parsed.fractionLike || $('fraction').checked);
  const notes = importNotes(parsed, {workbook: !!workbook, hint: fileData.hint,
    columnName: fileData.columns?.[col]?.header ?? ''});
  const people = pickPersonColumns(fileData.rows, $('header').checked, col);
  for (const record of parsed.records) record.who = studentLabel(fileData.rows[record.row - 1], people) || '';
  updateColumnUse(col, people);
  void prepareData(parsed.records, fileData.name, notes);
}
function loadSheet() {
  const sheet = workbook.Sheets[$('sheet').value];
  fileData.rows = XLSX.utils.sheet_to_json(sheet, {header: 1, raw: true, defval: null, blankrows: true, range: 0});
  fileData.percentCols = percentColumns(sheet, XLSX);
  $('header').checked = looksLikeHeader(fileData.rows[0] || []);
  showFileOptions();
  loadColumn();
}
let currentExampleId = DEFAULT_EXAMPLE_ID;

function hideExampleMenu() {
  const menu = $('example-menu');
  const btn = $('demo');
  if (menu) menu.hidden = true;
  if (btn) btn.setAttribute('aria-expanded', 'false');
}
function showExampleMenu() {
  const menu = $('example-menu');
  const btn = $('demo');
  if (!menu || !btn) return;
  for (const item of menu.querySelectorAll('[data-example]')) {
    item.setAttribute('aria-current', item.dataset.example === currentExampleId ? 'true' : 'false');
  }
  menu.hidden = false;
  btn.setAttribute('aria-expanded', 'true');
}
function loadExample(id = DEFAULT_EXAMPLE_ID, {freshPolicy = true} = {}) {
  hideExampleMenu();
  currentExampleId = id;
  if (freshPolicy) freshPolicyOnLoad = true;
  ++generation;
  workbook = null;
  $('fraction').checked = false;
  $('fraction-wrap').hidden = true;
  $('header').checked = true;
  $('file').value = '';
  const example = exampleGradebook(id);
  fileData = {name: example.name, rows: example.rows};
  showFileOptions();
  loadColumn();
}
async function readFile(file) {
  if (!file) return;
  freshPolicyOnLoad = true;
  closeNearPop();
  document.querySelectorAll('body > .name-pop').forEach(el => el.remove());
  const token = ++generation;
  ++edit;
  clearTimeout(fitTimer);
  fitTimer = 0;
  dataset = solution = manualFit = proposed = activeLimits = totalFit = null;
  hasPeople = false;
  busy = false;
  setFitStatus('idle');
  $('dataset').textContent = 'Reading ' + file.name + '…';
  $('dataset-meta').textContent = '';
  $('import-note').hidden = true;
  const use = $('column-use');
  if (use) { use.hidden = true; use.textContent = ''; }
  $('fraction').checked = false;
  $('fraction-wrap').hidden = true;
  alert();
  update();
  try {
    const bytes = await file.arrayBuffer();
    if (token !== generation) return;
    if (/\.xlsx$/i.test(file.name)) {
      workbook = XLSX.read(bytes, {type: 'array', cellDates: true});
      $('sheet').replaceChildren(...workbook.SheetNames.map(name => new Option(name)));
      if (!workbook.SheetNames.length) throw new Error('This workbook has no sheets.');
      fileData = {name: file.name, rows: []};
      loadSheet();
    } else if (/\.csv$/i.test(file.name)) {
      const text = new TextDecoder().decode(bytes);
      const parsed = Papa.parse(text, {skipEmptyLines: false});
      const errors = parsed.errors.filter(error => error.code !== 'UndetectableDelimiter');
      if (errors.length) throw new Error('CSV parsing failed near record ' + ((errors[0].row ?? 0) + 1) + '. ' + errors[0].message);
      workbook = null;
      const entries = parsed.data;
      const last = entries[entries.length - 1];
      if (/\r?\n$/.test(text) && last && last.length === 1 && last[0] === '') entries.pop();
      fileData = {name: file.name, rows: entries};
      $('header').checked = looksLikeHeader(entries[0] || []);
      showFileOptions();
      loadColumn();
    } else throw new Error('Choose a CSV or XLSX file.');
  } catch (error) {
    if (token !== generation) return;
    fileData = workbook = null;
    $('sheet-wrap').hidden = $('column-wrap').hidden = $('header-wrap').hidden = $('fraction-wrap').hidden = true;
    $('dataset').textContent = file.name;
    alert(error.message, true);
    update();
  }
}
$('file').addEventListener('change', () => {
  const file = $('file').files[0];
  if (!file) return;
  $('file').value = '';
  void readFile(file);
});
const dataCard = document.querySelector('.data');
dataCard.addEventListener('dragenter', event => { event.preventDefault(); dataCard.classList.add('drop-ready'); });
dataCard.addEventListener('dragover', event => { event.preventDefault(); event.dataTransfer.dropEffect = 'copy'; dataCard.classList.add('drop-ready'); });
dataCard.addEventListener('dragleave', event => {
  if (!dataCard.contains(event.relatedTarget)) dataCard.classList.remove('drop-ready');
});
dataCard.addEventListener('drop', event => {
  event.preventDefault();
  dataCard.classList.remove('drop-ready');
  const file = [...(event.dataTransfer.files || [])].find(f => /\.(csv|xlsx)$/i.test(f.name));
  if (file) void readFile(file);
});
$('column').addEventListener('change', () => { if (fileData) { fileData.hint = ''; loadColumn(); } });
$('fraction').addEventListener('change', () => { if (fileData) loadColumn(); });
$('header').addEventListener('change', () => { if (fileData) { showFileOptions(); loadColumn(); } });
$('sheet').addEventListener('change', () => { if (workbook) loadSheet(); });
$('demo').addEventListener('click', event => {
  event.stopPropagation();
  if ($('example-menu').hidden) showExampleMenu();
  else hideExampleMenu();
});
$('example-menu').addEventListener('click', event => {
  const item = event.target.closest('[data-example]');
  if (!item) return;
  event.stopPropagation();
  loadExample(item.dataset.example);
});
document.addEventListener('click', event => {
  if ($('example-menu').hidden || event.target.closest('#example-wrap')) return;
  hideExampleMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hideExampleMenu();
});

$('policy-form').noValidate = true;
$('policy-form').addEventListener('submit', event => {event.preventDefault(); commitLimitEdits({immediate: true}); });
if ($('update-curve')) $('update-curve').addEventListener('click', () => commitLimitEdits({immediate: true}));
$('apply').addEventListener('click', () => {
  if (!proposed) return;
  rows = proposed;
  units = 'count';
  limitsDirty = false;
  showLimitsNote('');
  changed({immediate: true});
  limitInputs();
});
$('reset-cuts').addEventListener('click', () => {clearTransientMessages(); ++inspection; manualFit = null; update();});
$('show-reference').checked = preferences.show !== false;
$('show-reference').addEventListener('change', () => { clearTransientMessages(); save(); update(); });
$('show-curve').checked = preferences.showCurve !== false;
$('show-curve').addEventListener('change', () => {
  clearTransientMessages();
  save();
  plot.setShowCurve($('show-curve').checked);
});
$('bar-width').addEventListener('change', () => {
  clearTransientMessages();
  const next = BAR_WIDTH_IDS.includes($('bar-width').value) ? $('bar-width').value : 'auto';
  barWidth = next;
  $('bar-width').value = next;
  save();
  plot.setBarWidth(next);
});
$('use-limits').checked = useLimits;
$('use-limits').setAttribute('aria-checked', String(useLimits));
$('use-limits').addEventListener('change', () => {
  useLimits = $('use-limits').checked;
  proposed = null;
  clearTransientMessages();
  save();
  limitInputs();
  if (dataset) changed({immediate: true});
  else update();
});
function syncOrderButtons() {
  for (const box of ['chart', 'results', 'policy']) {
    $('sort-' + box + '-high').setAttribute('aria-pressed', String(highFirst[box]));
    $('sort-' + box + '-low').setAttribute('aria-pressed', String(!highFirst[box]));
  }
}
function setOrder(box, next) {
  if (highFirst[box] === next) return;
  clearTransientMessages();
  highFirst[box] = next;
  save();
  if (box === 'policy') limitInputs();
  else syncOrderButtons();
  update();
}
for (const box of ['chart', 'results', 'policy']) {
  $('sort-' + box + '-high').addEventListener('click', () => setOrder(box, true));
  $('sort-' + box + '-low').addEventListener('click', () => setOrder(box, false));
}
function syncPalettePicker() {
  for (const btn of document.querySelectorAll('#palette-picker [data-palette]')) {
    btn.setAttribute('aria-checked', String(btn.dataset.palette === colorScheme));
  }
}
function setPalette(id) {
  const next = PALETTE_IDS.includes(id) ? id : DEFAULT_PALETTE;
  if (next === colorScheme) return;
  clearTransientMessages();
  colorScheme = next;
  save();
  syncPalettePicker();
  limitInputs();
  update();
}
$('palette-picker').addEventListener('click', event => {
  const btn = event.target.closest('[data-palette]');
  if (btn) setPalette(btn.dataset.palette);
});
$('palette-picker').addEventListener('keydown', event => {
  const rows = [PALETTE_ROWS.single, PALETTE_ROWS.multi];
  const rowIndex = rows.findIndex(row => row.includes(colorScheme));
  const row = rows[rowIndex >= 0 ? rowIndex : 0];
  const col = Math.max(0, row.indexOf(colorScheme));
  let next = null;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    const step = event.key === 'ArrowRight' ? 1 : -1;
    next = row[(col + step + row.length) % row.length];
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    const other = rows[event.key === 'ArrowDown' ? 1 : 0];
    if (other && other !== row) next = other[Math.min(col, other.length - 1)];
  }
  if (!next) return;
  event.preventDefault();
  setPalette(next);
});
syncPalettePicker();
$('clear-limits').addEventListener('click', () => {
  if (!dataset) return;
  limitsDirty = false;
  showLimitsNote('');
  const bounds = clearLimitBounds({units, n: dataset.n, k: rows.length});
  rows = rows.map(r => ({...r, min: bounds.min, max: bounds.max}));
  changed({immediate: true});
  limitInputs();
});
$('add-grade').addEventListener('click', addGrade);
$('k').addEventListener('change', () => {
  if (limitsDirty && !commitLimitEdits({immediate: false})) return;
  const k = Math.max(1, Math.min(15, Math.trunc(Number($('k').value) || 1)));
  if (k !== rows.length) {
    rows = resizeRows(rows, k, {units, n: dataset?.n ?? 50000});
    changed({immediate: true});
    limitInputs();
  } else limitInputs();
});
$('preset').addEventListener('change', () => {
  const key = $('preset').value;
  if (!key) return;
  limitsDirty = false;
  showLimitsNote('');
  const applied = applyPreset(key, savedPresets, {n: dataset?.n});
  if (!applied) return;
  rows = applied.rows;
  units = applied.units;
  if (units === 'count') rows = clampCountRowMaxes(rows, dataset?.n ?? 50000);
  changed({immediate: true});
  limitInputs();
});
$('save-preset').addEventListener('click', () => {
  alert('');
  const suggested = isSavedPresetKey($('preset').value)
    ? (savedPresets.find(p => p.id === $('preset').value)?.name || '')
    : '';
  const entered = prompt('Name this preset', suggested);
  if (entered == null) return;
  const name = normalizePresetName(entered);
  if (!name) { alert('Enter a name for this preset.', true, true); return; }
  const existing = findSavedPresetByName(savedPresets, name);
  if (existing && !confirm('A preset named "' + existing.name + '" already exists. Replace it?')) return;
  const result = upsertSavedPreset(savedPresets, {name, rows, units, id: existing?.id});
  if (result.error) { alert(result.error === 'name' ? 'Enter a name for this preset.' : 'This grade list cannot be saved.', true, true); return; }
  savedPresets = result.saved;
  persistSavedPresets();
  fillPresetMenu();
  $('preset').value = result.id;
  $('delete-preset').hidden = false;
  alert('');
});
$('delete-preset').addEventListener('click', () => {
  const key = $('preset').value;
  const item = savedPresets.find(p => p.id === key);
  if (!item || !isSavedPresetKey(key)) return;
  if (!confirm('Delete the preset "' + item.name + '"?')) return;
  clearTransientMessages();
  const result = deleteSavedPreset(savedPresets, key);
  savedPresets = result.saved;
  persistSavedPresets();
  fillPresetMenu();
});
$('units').addEventListener('change', () => {
  const target = $('units').value;
  const old = units;
  try {
    const limits = parsePolicy();
    if (target === 'count') {
      rows = rows.map((r, j) => ({...r, min: String(limits.lower[j]), max: String(limits.upper[j])}));
    } else {
      rows = rows.map((r, j) => ({...r,
        min: String(Math.floor(limits.lower[j] * percentScale / dataset.n) / 10000),
        max: String(Math.ceil(limits.upper[j] * percentScale / dataset.n) / 10000)
      }));
    }
  } catch {
    rows = rows.map(r => ({...r, min: target === 'count' ? '1' : '0',
      max: target === 'count' ? String(countMaxBound(dataset?.n ?? 50000, rows.length)) : '100'}));
  }
  if (target === 'count') rows = clampCountRowMaxes(rows, dataset?.n ?? 50000);
  if (old !== target) {units = target; changed({immediate: true}); limitInputs();}
});
function shareModel() {
  const fit = currentFit();
  if (!dataset || !fit) return null;
  return {
    labels: rows.map(r => r.label.trim()),
    bins: fit.bins.map(bin => ({count: bin.count, min: bin.min, max: bin.max})),
    cuts: fit.cuts ? [...fit.cuts] : null,
    dataset: {values: dataset.values, counts: dataset.counts, n: dataset.n, d: dataset.d},
    scheme: colorScheme,
    highFirst: highFirst.chart,
    varianceText: $('variance').textContent.trim(),
    useLimits
  };
}
async function makeShareCard() {
  const model = shareModel();
  if (!model) throw new Error('There is no curve to share yet.');
  return buildSummaryCard(model);
}
function hideShareMenu() { $('share-menu').hidden = true; }
function showShareMenu() { $('share-menu').hidden = false; }
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), {href: url, download: name});
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
async function copyImage(blob) {
  if (!navigator.clipboard || typeof ClipboardItem !== 'function') {
    throw new Error('Copying images is not available in this browser.');
  }
  await navigator.clipboard.write([new ClipboardItem({'image/png': blob})]);
}
function canShareFile(file) {
  try { return !!(navigator.canShare && navigator.canShare({files: [file]})); }
  catch { return false; }
}
async function shareOrOffer(card) {
  const file = new File([card.blob], CARD_FILE_NAME, {type: 'image/png'});
  if (canShareFile(file)) {
    try {
      await navigator.share({files: [file], title: 'Grade curve'});
      return 'shared';
    } catch (error) {
      if (error && error.name === 'AbortError') return 'aborted';
    }
  }
  showShareMenu();
  return 'menu';
}
$('share').addEventListener('click', async event => {
  event.stopPropagation();
  if ($('share').disabled) return;
  if (!$('share-menu').hidden) { hideShareMenu(); return; }
  try {
    const card = await makeShareCard();
    window.__lastShareCard = {text: card.text, type: card.blob.type, size: card.blob.size,
      width: card.width, height: card.height};
    const mode = await shareOrOffer(card);
    if (mode === 'menu') $('share').dataset.cardReady = '1';
    else hideShareMenu();
    $('share')._card = card;
  } catch (error) {
    hideShareMenu();
    alert(error.message || 'Could not build the summary image.', true);
  }
});
$('share-download').addEventListener('click', async () => {
  hideShareMenu();
  try {
    const card = $('share')._card || await makeShareCard();
    downloadBlob(card.blob, CARD_FILE_NAME);
  } catch (error) {
    alert(error.message || 'Could not download the summary image.', true);
  }
});
$('share-copy').addEventListener('click', async () => {
  try {
    const card = $('share')._card || await makeShareCard();
    await copyImage(card.blob);
    $('share-copy').textContent = 'Copied';
    setTimeout(() => { $('share-copy').textContent = 'Copy image'; }, 1500);
  } catch (error) {
    alert(error.message || 'Could not copy the summary image.', true);
  }
});
document.addEventListener('click', event => {
  if ($('share-menu').hidden || event.target.closest('.share-wrap')) return;
  hideShareMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') hideShareMenu();
});
window.__buildShareCard = makeShareCard;
$('export').addEventListener('click', () => {
  const fit = currentFit();
  if (!fit || $('export').disabled) return;
  const gradeFor = score => rows[fit.bins.findIndex(bin => score <= bin.max)].label.trim();
  const table = fileData?.rows.length
    ? buildGradebook({rows: fileData.rows, hasHeader: $('header').checked, records: accepted, gradeFor,
        percentCols: fileData.percentCols || []})
    : [['Row', 'Score', 'Grade'], ...accepted.map(record => [record.row, record.score, gradeFor(record.score)])];
  const url = URL.createObjectURL(new Blob([toCsv(Papa, table)], {type: 'text/csv;charset=utf-8'}));
  const a = Object.assign(document.createElement('a'), {href: url, download: downloadName(fileData?.name)});
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
const appearanceKey = 'lex1dx-appearance-v1';
const APPEARANCES = ['auto', 'light', 'dark'];
function readAppearance() {
  try {
    const stored = localStorage.getItem(appearanceKey);
    if (APPEARANCES.includes(stored)) return stored;
  } catch {}
  return document.documentElement.dataset.appearance || 'auto';
}
function resolvedTheme(pref) {
  if (pref === 'light' || pref === 'dark') return pref;
  try { return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  catch { return 'light'; }
}
function syncAppearanceButton() {
  const theme = document.documentElement.dataset.theme || resolvedTheme(readAppearance());
  const btn = $('appearance');
  if (!btn) return;
  btn.dataset.mode = theme;
  const next = theme === 'dark' ? 'Light' : 'Dark';
  const label = btn.querySelector('.appearance-label');
  if (label) label.textContent = next;
  const aria = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  btn.setAttribute('aria-label', aria);
  btn.title = aria;
}
function applyAppearance(pref, persist = true) {
  const mode = APPEARANCES.includes(pref) ? pref : 'auto';
  const theme = resolvedTheme(mode);
  document.documentElement.dataset.appearance = mode;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  if (persist) try { localStorage.setItem(appearanceKey, mode); } catch {}
  syncAppearanceButton();
  limitInputs();
  update();
}
applyAppearance(readAppearance(), false);
$('appearance').addEventListener('click', () => {
  applyAppearance(resolvedTheme(readAppearance()) === 'dark' ? 'light' : 'dark');
});
const how = $('how');
function howIsOpen() { return how.classList.contains('is-open'); }
function setHowOpen(open) {
  how.classList.toggle('is-open', open);
  $('how-toggle').setAttribute('aria-expanded', String(open));
  $('how-layer').hidden = !open;
  if (open) $('how-close').focus();
  else $('how-toggle').focus();
}
function closeHow() { if (howIsOpen()) setHowOpen(false); }
$('how-toggle').addEventListener('click', event => {
  event.preventDefault();
  event.stopPropagation();
  setHowOpen(!howIsOpen());
});
$('how-close').addEventListener('click', event => {
  event.preventDefault();
  event.stopPropagation();
  closeHow();
});
$('how-backdrop').addEventListener('click', event => {
  event.preventDefault();
  closeHow();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && howIsOpen()) {
    event.preventDefault();
    closeHow();
  }
});
try {
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (readAppearance() === 'auto') applyAppearance('auto', false);
  });
} catch {}

limitInputs();
loadExample(DEFAULT_EXAMPLE_ID, {freshPolicy: false});

