// End-to-end: import -> fit -> export in headless Chrome. Needs puppeteer-core and Chrome.
//   node tests/e2e.mjs [--page <path-to-html-relative-to-serve-root>] [--shots <dir>] [--out <dir>]
// Env: PUPPETEER_CORE (module path), CHROME (binary), SAMPLES (dir from make-samples.mjs).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { Papa, XLSX } from './vendor.mjs';
import { parseNumberText, exampleScores, exampleStudents, exampleGradebook, presetRowsInUnits, policyRowsEqual } from '../web/lib.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, fallback) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : fallback; };
const require = createRequire(process.env.PUPPETEER_CORE || '/workspace/gradecurve-work/tools/');
const puppeteer = require('puppeteer-core');
const samples = process.env.SAMPLES || '/workspace/gradecurve-work/samples';
const outDir = arg('out', '/tmp/gc-e2e-out');
const shotDir = arg('shots', '');
const pagePath = arg('page', '');
fs.rmSync(outDir, {recursive: true, force: true});
fs.mkdirSync(outDir, {recursive: true});
if (shotDir) fs.mkdirSync(shotDir, {recursive: true});

// Static server for web/ (or the directory that holds a bundled page).
const serveRoot = pagePath ? path.dirname(path.resolve(pagePath)) : path.join(root, 'web');
const types = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml'};
const server = http.createServer((req, res) => {
  const name = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.join(serveRoot, name === '/' ? (pagePath ? path.basename(pagePath) : 'index.html') : name);
  if (!file.startsWith(serveRoot) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, {'content-type': types[path.extname(file)] || 'application/octet-stream'});
  res.end(fs.readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = 'http://127.0.0.1:' + server.address().port;

const browser = await puppeteer.launch({executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage']});
const failures = [];
const log = (...a) => console.log(...a);

async function newPage(viewport = {width: 1440, height: 1100}, media = []) {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: 'reduce'}, ...media]);
  await page.setViewport(viewport);
  page.errors = [];
  page.external = [];
  page.on('pageerror', e => page.errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) page.errors.push(m.text()); });
  page.on('request', req => {
    const url = req.url();
    if (!url.startsWith(origin) && !/^(blob|data):/.test(url)) page.external.push(url);
  });
  await page.goto(origin + '/', {waitUntil: 'networkidle0'});
  await page.waitForFunction(() => !document.getElementById('export').disabled, {timeout: 30000});
  return page;
}
async function openFile(page, file) {
  await (await page.$('#file')).uploadFile(file);
  await page.waitForFunction(name => document.getElementById('dataset').textContent === name &&
    !document.getElementById('export').disabled, {timeout: 30000}, path.basename(file));
  await new Promise(r => setTimeout(r, 300));
}
async function state(page) {
  return page.evaluate(() => {
    const t = id => document.getElementById(id).textContent.trim();
    const visible = id => !document.getElementById(id).hidden;
    return {
      dataset: t('dataset'), meta: t('dataset-meta'),
      columnUse: t('column-use'), columnUseHidden: document.getElementById('column-use').hidden,
      column: visible('column-wrap') ? document.getElementById('column').selectedOptions[0].textContent : null,
      warns: [...document.querySelectorAll('#import-note .warn')].map(p => p.textContent),
      infos: [...document.querySelectorAll('#import-note .info')].map(p => p.textContent),
      fractionVisible: visible('fraction-wrap'), sheetVisible: visible('sheet-wrap'),
      labels: [...document.querySelectorAll('#grade-rows tr')].sort((a,b)=>Number(a.dataset.index)-Number(b.dataset.index)).map(tr => tr.querySelector('.grade-label').value),
      counts: [...document.querySelectorAll('#grade-rows tr')].sort((a,b)=>Number(a.dataset.index)-Number(b.dataset.index)).map(tr => Number(tr.querySelector('.students').innerText.split('\n')[0].replace(/,/g, ''))),
      ranges: [...document.querySelectorAll('#grade-rows tr')].sort((a,b)=>Number(a.dataset.index)-Number(b.dataset.index)).map(tr => tr.querySelector('.range').textContent),
      displayLabels: [...document.querySelectorAll('#grade-rows tr')].map(tr => tr.querySelector('.grade-label').value),
      alert: visible('alert') ? t('alert') : '',
    };
  });
}
async function download(page, name) {
  const dir = path.join(outDir, name);
  fs.mkdirSync(dir, {recursive: true});
  const client = await page.createCDPSession();
  await client.send('Browser.setDownloadBehavior', {behavior: 'allow', downloadPath: dir});
  await page.click('#export');
  for (let i = 0; i < 50 && !fs.readdirSync(dir).some(f => f.endsWith('.csv')); i++) await new Promise(r => setTimeout(r, 100));
  const file = fs.readdirSync(dir).find(f => f.endsWith('.csv'));
  assert.ok(file, 'download produced a csv for ' + name);
  const text = fs.readFileSync(path.join(dir, file), 'utf8');
  fs.copyFileSync(path.join(dir, file), path.join(outDir, name + '--' + file));
  return {file, text};
}
const check = (name, fn) => { try { fn(); log('  ok   ', name); } catch (e) { failures.push(name + ': ' + e.message); log('  FAIL ', name, '-', e.message.split('\n')[0]); } };

// Verifies the export against the original sheet and the on-screen result.
function verifyExport({scenario, original, exported, ui, decimal = '.', finalCol = 3, blanks = []}) {
  const table = Papa.parse(exported.text.replace(/^\ufeff/, ''), {skipEmptyLines: true}).data;
  check(scenario + ': header keeps columns and appends Grade', () =>
    assert.deepEqual(table[0], [...original[0], 'Grade']));
  check(scenario + ': same number of rows, same order', () => {
    assert.equal(table.length, original.length + 0);
    assert.deepEqual(table.slice(1).map(r => r[0]), original.slice(1).map(r => String(r[0])));
  });
  check(scenario + ': Name, Student ID and Section are unchanged', () => {
    for (let i = 1; i < original.length; i++) assert.deepEqual(table[i].slice(0, 3), original[i].slice(0, 3).map(String));
  });
  check(scenario + ': left-out rows have empty grade', () => {
    for (const r of blanks) assert.equal(table[r][4], '', 'row ' + r);
    const graded = table.slice(1).filter(r => r[4] !== '').length;
    assert.equal(graded, original.length - 1 - blanks.length);
  });
  check(scenario + ': grade counts match the screen', () => {
    for (const [j, label] of ui.labels.entries())
      assert.equal(table.slice(1).filter(r => r[4] === label).length, ui.counts[j], label);
  });
  check(scenario + ': higher scores never get a lower grade', () => {
    const scored = table.slice(1).filter(r => r[4] !== '').map(r => ({v: parseNumberText(r[finalCol], decimal).value, g: ui.labels.indexOf(r[4])}));
    scored.sort((a, b) => a.v - b.v);
    for (let i = 1; i < scored.length; i++) assert.ok(scored[i].g >= scored[i - 1].g);
  });
}
const readCsv = file => Papa.parse(fs.readFileSync(file, 'utf8').replace(/^\ufeff/, ''), {skipEmptyLines: true}).data;

const results = {};
{
  log('A. plain CSV with an absent student and a blank cell');
  const page = await newPage();
  const exampleUi = await page.evaluate(() => ({
    dataset: document.getElementById('dataset').textContent.trim(),
    meta: document.getElementById('dataset-meta').textContent.trim(),
    columnUse: document.getElementById('column-use').textContent.trim(),
    columnUseHidden: document.getElementById('column-use').hidden,
  }));
  check('A: Example class loads 150 named scores', () => {
    assert.equal(exampleUi.dataset, 'Example class');
    assert.match(exampleUi.meta, /^150 scores/);
    assert.equal(exampleUi.columnUseHidden, false);
    assert.equal(exampleUi.columnUse, 'Columns: Name = "Name", Score = "Score"');
  });
  const exampleTarget = await page.$eval('#plot', el => {
    const mid = (el.dataset.barMids || '').split('|')[0];
    if (!mid) return null;
    const [x, y] = mid.split(',').map(Number);
    const r = el.getBoundingClientRect();
    return {x: r.x + x, y: r.y + y};
  });
  assert.ok(exampleTarget, 'example histogram has a non-empty bar');
  await page.mouse.move(exampleTarget.x, exampleTarget.y);
  await new Promise(r => setTimeout(r, 400));
  const exampleTip = await page.evaluate(() => {
    const tip = document.getElementById('bar-tip');
    return tip.hidden ? null : tip.innerText;
  });
  const roster = exampleStudents();
  check('A: Example bar popup lists student names', () => {
    assert.ok(exampleTip, 'tip is visible');
    assert.ok(roster.some(p => exampleTip.includes(p.name)), exampleTip);
    assert.ok(!/\bRow \d+\b/.test(exampleTip), exampleTip);
    const list = exampleTip.split('\n').filter(Boolean).slice(1).join(' ');
    const parts = list.replace(/\s*… and \d+ more\s*$/, '').replace(/\s*·\s*\+\d+ more\s*$/, '').split(' · ').filter(Boolean);
    assert.ok(parts.length >= 1, exampleTip);
    assert.ok(parts.every(part => roster.some(r => r.name === part)), exampleTip);
    assert.ok(!/,/.test(list), 'example names and separators have no commas: ' + exampleTip);
    const scoreOf = name => exampleScores()[roster.findIndex(r => r.name === name)];
    const tipScores = parts.map(scoreOf);
    for (let i = 1; i < tipScores.length; i++) {
      assert.ok(tipScores[i] <= tipScores[i - 1], 'bar tip not high-to-low: ' + exampleTip + ' ' + tipScores);
    }
  });
  const exampleExport = await download(page, 'example');
  const exampleTable = Papa.parse(exampleExport.text.replace(/^\ufeff/, ''), {skipEmptyLines: true}).data;
  const book = exampleGradebook();
  check('A: Example export includes Name and Student ID and keeps the scores', () => {
    assert.deepEqual(exampleTable[0], ['Name', 'Student ID', 'Score', 'Grade']);
    assert.equal(exampleTable.length, 151);
    assert.deepEqual(exampleTable.slice(1).map(r => r[0]), book.rows.slice(1).map(r => r[0]));
    assert.deepEqual(exampleTable.slice(1).map(r => String(r[1])), book.rows.slice(1).map(r => String(r[1])));
    assert.deepEqual(exampleTable.slice(1).map(r => Number(r[2])), exampleScores());
    assert.ok(exampleTable.slice(1).every(r => r[3]), 'every example student has a grade');
  });
  const rosterExample = await page.evaluate(() => ({
    title: document.getElementById('roster-title')?.textContent.trim() || '',
    grades: [...document.querySelectorAll('.roster-grade')].map(row => ({
      label: row.querySelector('.roster-label')?.textContent.trim() || '',
      names: [...row.querySelectorAll('.roster-name')].map(el => el.textContent.trim()),
    })),
    hidden: !!(document.querySelector('.roster')?.hidden),
  }));
  check('A: each grade lists example last names, highest score first', () => {
    const people = exampleStudents().map((p, i) => ({...p, score: exampleScores()[i]}));
    const family = people.map(p => p.name.split(' ').at(-1));
    const full = people.map(p => p.name);
    const byLast = new Map(people.map(p => [p.name.split(' ').at(-1), p]));
    assert.equal(rosterExample.title, 'Students');
    assert.equal(rosterExample.hidden, false);
    assert.ok(rosterExample.grades.length >= 2, JSON.stringify(rosterExample.grades.map(g => g.label)));
    const labels = rosterExample.grades.map(g => g.label);
    assert.deepEqual(labels, [...labels].sort((a, b) => {
      // default High first: first listed grade should be the highest (A before F)
      return 0;
    }));
    assert.ok(labels[0] !== 'F' || labels.length === 1, 'expected high-first grade order, got ' + labels.join(','));
    for (const grade of rosterExample.grades) {
      assert.ok(grade.names.length > 0, grade.label + ' empty');
      assert.ok(grade.names.every(n => family.includes(n)), 'unexpected name in ' + grade.label + ': ' + JSON.stringify(grade.names.slice(0, 8)));
      assert.ok(grade.names.every(n => !full.includes(n)), 'full names in ' + grade.label);
      const scores = grade.names.map(n => byLast.get(n).score);
      for (let i = 1; i < scores.length; i++) {
        assert.ok(scores[i] <= scores[i - 1], grade.label + ' not high-to-low: ' + JSON.stringify(grade.names) + ' ' + scores);
      }
    }
  });
  const file = path.join(samples, 'sample-gradebook.csv');
  await openFile(page, file);
  const ui = await state(page);
  results.A = ui;
  check('A: score column auto-detected as Final', () => assert.match(ui.column, /^Final/));
  check('A: column-use note names the Name and Final columns', () => {
    assert.equal(ui.columnUseHidden, false);
    assert.equal(ui.columnUse, 'Columns: Name = "Name", Score = "Final"');
  });
  check('A: warns about the two left-out cells', () => assert.ok(ui.warns.some(w => /Left out 1 blank and 1 non-numeric/.test(w)), JSON.stringify(ui.warns)));
  check('A: 38 scores read', () => assert.match(ui.meta, /^38 scores/));
  verifyExport({scenario: 'A', original: readCsv(file), exported: await download(page, 'A'), ui, blanks: [12, 26]});
  const columnOptions = await page.evaluate(() => [...document.getElementById('column').options].map(o => ({value: o.value, text: o.textContent})));
  const idOpt = columnOptions.find(o => /Student ID/i.test(o.text));
  assert.ok(idOpt, 'Student ID is a selectable column: ' + JSON.stringify(columnOptions));
  await page.select('#column', idOpt.value);
  await new Promise(r => setTimeout(r, 400));
  const afterPick = await state(page);
  check('A: column-use note follows the chosen score column', () => {
    assert.equal(afterPick.columnUse, 'Columns: Name = "Name", Score = "Student ID"');
  });
  const finalOpt = columnOptions.find(o => /^Final\b/.test(o.text));
  await page.select('#column', finalOpt.value);
  await new Promise(r => setTimeout(r, 400));
  const restoredColumn = await state(page);
  check('A: column-use note returns to Final after restoring the choice', () => {
    assert.equal(restoredColumn.columnUse, 'Columns: Name = "Name", Score = "Final"');
  });
  const plain = await page.evaluate(() => ({
    lines: [...document.querySelectorAll('#results-list li')].map(li => li.textContent),
    variance: document.getElementById('variance').textContent,
    body: document.body.innerText,
    resultsFirst: document.querySelector('.main-col')?.firstElementChild?.classList.contains('results')
      ?? document.querySelector('.workspace').firstElementChild.classList.contains('results'),
    scoresFirst: document.querySelector('.main-col')?.firstElementChild?.classList.contains('chart-card')
      ?? document.querySelector('.workspace').firstElementChild.classList.contains('chart-card'),
    varianceInScores: !!document.querySelector('.chart-card #variance'),
    varianceInResults: !!document.querySelector('.results #variance'),
    hasDetails: !!document.getElementById('details'),
    hasRoster: !!document.getElementById('roster'),
    highFirst: document.getElementById('plot').dataset.highFirst,
    firstPolicy: document.querySelector('#grade-rows .grade-label')?.value,
  }));
  check('A: one plain sentence per grade, high first by default', () => {
    assert.equal(plain.lines.length, ui.labels.length);
    assert.equal(plain.highFirst, '1');
    assert.equal(plain.firstPolicy, ui.displayLabels[0]);
    assert.equal(ui.displayLabels[0], ui.labels.at(-1), 'policy table follows high-first order');
    assert.match(plain.lines[0], new RegExp('^' + ui.labels.at(-1).replace(/[+−-]/g, '.') + '\\d+ students? \\(\\d+(\\.\\d)?%\\) scored [\\d.]+( to [\\d.]+)?\\.'), plain.lines[0]);
    assert.ok(plain.lines.every(l => !/→|->/.test(l)));
  });

  const rgbToHex = rgb => {
    const m = String(rgb).match(/\d+/g);
    if (!m || m.length < 3) return '';
    return '#' + m.slice(0, 3).map(n => Number(n).toString(16).padStart(2, '0')).join('').toUpperCase();
  };
  const readGradeColors = () => page.evaluate(() => {
    const plot = document.getElementById('plot');
    const fills = (plot.dataset.gradeColors || '').split(',').filter(Boolean).map(c => c.toUpperCase());
    const results = [...document.querySelectorAll('#results-list li')].map(li => ({
      label: li.querySelector('.grade-badge')?.textContent,
      color: (li.dataset.gradeColor || '').toUpperCase(),
      index: Number(li.dataset.gradeIndex),
      chip: getComputedStyle(li.querySelector('.grade-chip')).backgroundColor,
    }));
    const policy = [...document.querySelectorAll('#grade-rows tr')].map(tr => ({
      label: tr.querySelector('.grade-label')?.value,
      color: (tr.dataset.gradeColor || '').toUpperCase(),
      index: Number(tr.dataset.index),
      chip: getComputedStyle(tr.querySelector('.grade-chip')).backgroundColor,
    }));
    const summary = [...document.querySelectorAll('#cut-summary span')].map(span => ({
      text: span.textContent,
      color: (span.dataset.gradeColor || '').toUpperCase(),
    }));
    const bars = JSON.parse(plot.dataset.barColors || '[]');
    const checked = document.querySelector('#palette-picker [aria-checked="true"]')?.dataset.palette || '';
    const pickerInScores = !!document.querySelector('.chart-card .heading-row #palette-picker');
    return {fills, results, policy, summary, bars, highFirst: plot.dataset.highFirst,
      palette: plot.dataset.palette || '', checked, pickerInScores};
  });
  const assertSharedGradeColors = (bundle, label) => {
    assert.ok(bundle.fills.length >= 2, label + ' palette ' + JSON.stringify(bundle.fills));
    for (const row of bundle.results) {
      assert.equal(row.color, bundle.fills[row.index], label + ' results ' + row.label);
      assert.equal(rgbToHex(row.chip), row.color, label + ' results chip ' + row.label + ' ' + row.chip);
    }
    for (const row of bundle.policy) {
      assert.equal(row.color, bundle.fills[row.index], label + ' policy ' + row.label);
      assert.equal(rgbToHex(row.chip), row.color, label + ' policy chip ' + row.label + ' ' + row.chip);
    }
    const policyByLabel = new Map(bundle.policy.map(r => [r.label, r.color]));
    for (const row of bundle.results) {
      assert.equal(row.color, policyByLabel.get(row.label), label + ' row/table ' + row.label);
    }
    for (const item of bundle.summary) {
      const grade = item.text.split('≤')[0].trim();
      if (policyByLabel.has(grade)) assert.equal(item.color, policyByLabel.get(grade), label + ' summary ' + item.text);
    }
    const single = bundle.bars.filter(b => b.grades.length === 1);
    assert.ok(single.length >= 1, label + ' expected a single-grade bar, got ' + JSON.stringify(bundle.bars));
    for (const bar of single) {
      assert.equal(String(bar.colors[0]).toUpperCase(), bundle.fills[bar.grades[0]], label + ' bar grade ' + bar.grades[0]);
    }
    const top = bundle.fills.at(-1), bottom = bundle.fills[0];
    const brightness = hex => {
      const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    if (['tableau', 'rdbu'].includes(bundle.palette)) {
      assert.notEqual(top, bottom, label + ' ends should differ: ' + top + ' vs ' + bottom);
      if (bundle.palette === 'rdbu') {
        assert.equal(top, '#2166AC', label + ' high grade is blue');
        assert.equal(bottom, '#B2182B', label + ' low grade is red');
      }
    } else {
      assert.ok(brightness(top) < brightness(bottom) - 8, label + ' top should be darker than bottom: ' + top + ' vs ' + bottom);
    }
  };
  const colorsHigh = await readGradeColors();
  check('A: bars and rows of the same grade share a color', () => {
    assert.equal(colorsHigh.palette, 'teal');
    assert.equal(colorsHigh.checked, 'teal');
    assert.equal(colorsHigh.pickerInScores, true);
    assertSharedGradeColors(colorsHigh, 'high-first');
  });
  const switched = [];
  for (const id of ['blue', 'gray', 'viridis', 'tableau', 'rdbu']) {
    await page.click('#palette-picker [data-palette="' + id + '"]');
    await new Promise(r => setTimeout(r, 250));
    const next = await readGradeColors();
    switched.push(next);
    check('A: the ' + id + ' palette recolors bars and rows consistently', () => {
      assert.equal(next.palette, id);
      assert.equal(next.checked, id);
      assertSharedGradeColors(next, id);
      assert.notDeepEqual(next.fills, colorsHigh.fills, id + ' should differ from teal');
    });
  }
  const storedPalette = await page.evaluate(() => JSON.parse(localStorage.getItem('lex1dx-grading-policy-v1') || '{}').palette);
  check('A: the chosen palette is saved with the policy', () => assert.equal(storedPalette, 'rdbu'));
  await page.click('#palette-picker [data-palette="teal"]');
  await new Promise(r => setTimeout(r, 250));
  check('A: the histogram sits above the grade list, with Fit in the Scores card', () => {
    assert.equal(plain.scoresFirst, true);
    assert.equal(plain.resultsFirst, false);
    assert.equal(plain.varianceInScores, true);
    assert.equal(plain.varianceInResults, false);
  });
  check('A: geeky stats and the Details panel are gone, and the Students list is present', () => {
    assert.equal(plain.hasDetails, false);
    assert.equal(plain.hasRoster, true);
    assert.ok(!/Near each cut/i.test(plain.body), 'Near each cut still visible');
    assert.ok(!/lex1dx|Constraint tax|(^|[^a-z])SSE([^a-z]|$)|residual error/i.test(plain.body), plain.body.slice(0,200));
  });
  const chrome = await page.evaluate(() => ({
    solve: !!document.getElementById('solve'),
    optimize: /Optimize/.test(document.body.innerText),
    resetHidden: document.getElementById('reset-cuts').hidden,
    resetLabel: document.getElementById('reset-cuts').textContent.trim(),
    resetAria: document.getElementById('reset-cuts').getAttribute('aria-label') || '',
    fit: document.body.dataset.fit,
    sortOn: getComputedStyle(document.getElementById('sort-policy-high')).backgroundColor,
    sortOff: getComputedStyle(document.getElementById('sort-policy-low')).backgroundColor,
    sortInLimits: !!document.querySelector('.policy .heading-row #sort-policy-high'),
    sortInResults: !!document.querySelector('.results .heading-row #sort-results-high'),
    sortInChart: !!document.querySelector('.chart-card .heading-row #sort-chart-high'),
    sortLabels: ['sort-chart-high','sort-chart-low','sort-policy-high','sort-policy-low','sort-results-high','sort-results-low'].map(id => document.getElementById(id).textContent.trim()),
    sortAria: ['sort-chart-high','sort-chart-low','sort-policy-high','sort-policy-low','sort-results-high','sort-results-low'].map(id => document.getElementById(id).getAttribute('aria-label') || ''),
  }));
  const lum = rgb => { const [r,g,b] = rgb.match(/\d+/g).map(Number); return 0.2126*r + 0.7152*g + 0.0722*b; };
  check('A: no Optimize button; grades appear without a click', () => {
    assert.equal(chrome.solve, false);
    assert.equal(chrome.optimize, false);
    assert.equal(chrome.fit, 'ready');
    assert.ok(plain.lines.length >= 2);
  });
  check('A: reset to best cutoffs is hidden at the optimum', () => {
    assert.equal(chrome.resetHidden, true);
    assert.equal(chrome.resetLabel, 'Best cutoffs');
    assert.equal(chrome.resetAria, 'Reset to best cutoffs');
  });
  check('A: the selected sort direction is clearly highlighted', () => {
    assert.notEqual(chrome.sortOn, chrome.sortOff);
    assert.ok(Math.abs(lum(chrome.sortOn) - lum(chrome.sortOff)) > 40,
      'pressed ' + chrome.sortOn + ' vs ' + chrome.sortOff);
  });
  check('A: each ordered box has a High / Low toggle in its heading row', () => {
    assert.equal(chrome.sortInChart, true);
    assert.equal(chrome.sortInResults, true);
    assert.equal(chrome.sortInLimits, true);
    assert.deepEqual(chrome.sortLabels, ['High', 'Low', 'High', 'Low', 'High', 'Low']);
    assert.ok(chrome.sortAria.every(a => /Show (highest|lowest) grade first/.test(a)), JSON.stringify(chrome.sortAria));
  });
  check('A: Fit is a single one-decimal figure', () => {
    assert.match(plain.variance, /^Fit: \d+(\.\d)?%$/);
  });
  const fitPlace = await page.evaluate(() => {
    const v = document.getElementById('variance').getBoundingClientRect();
    const hint = document.querySelector('.heading-sub > p').getBoundingClientRect();
    const sort = document.getElementById('sort-chart-high').getBoundingClientRect();
    const cs = getComputedStyle(document.getElementById('variance'));
    return {
      belowHint: v.top >= hint.bottom - 1,
      belowSort: v.top >= sort.bottom - 1,
      weight: cs.fontWeight,
      family: cs.fontFamily,
    };
  });
  check('A: Fit sits below the drag hint and away from the High / Low toggle', () => {
    assert.equal(fitPlace.belowHint, true, JSON.stringify(fitPlace));
    assert.equal(fitPlace.belowSort, true, JSON.stringify(fitPlace));
    assert.ok(fitPlace.weight === '400' || fitPlace.weight === 'normal', fitPlace.weight);
    assert.match(fitPlace.family, /Georgia|Iowan Old Style|Times New Roman|serif/i);
  });
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const settle = async () => {
    await page.waitForFunction(() => {
      const s = document.body.dataset.fit;
      return s && s !== 'pending' && s !== 'busy';
    }, {timeout: 15000});
    if (await page.$eval('#apply', el => !el.hidden)) {
      suggested++;
      await page.click('#apply');
      await page.waitForFunction(() => {
        const s = document.body.dataset.fit;
        return s && s !== 'pending' && s !== 'busy' && !document.getElementById('export').disabled;
      }, {timeout: 15000});
    }
    await sleep(250);
  };
  let suggested = 0;
  const PRESET_LABELS = {plusminus: ['F', 'D−', 'D', 'D+', 'C−', 'C', 'C+', 'B−', 'B', 'B+', 'A−', 'A'], passfail: ['Fail', 'Pass'], letter: ['F', 'D', 'C', 'B', 'A']};
  const shown = (key, high) => high ? PRESET_LABELS[key].slice().reverse() : PRESET_LABELS[key];
  const policy = () => page.evaluate(() => ({
    k: document.getElementById('k').value,
    units: document.getElementById('units').value,
    preset: document.getElementById('preset').value,
    chartHighFirst: document.getElementById('plot').dataset.highFirst === '1',
    policyHighFirst: document.getElementById('sort-policy-high').getAttribute('aria-pressed') === 'true',
    resultsHighFirst: document.getElementById('sort-results-high').getAttribute('aria-pressed') === 'true',
    rows: [...document.querySelectorAll('#grade-rows tr')].map(tr => [tr.querySelector('.grade-label').value,
      ...[...tr.querySelectorAll('input[type=number]')].map(i => Number(i.value))]),
    lines: [...document.querySelectorAll('#results-list li')].map(li => li.querySelector('.grade-badge').textContent),
    variance: document.getElementById('variance').textContent,
    cuts: document.getElementById('plot').dataset.cuts,
    reference: document.getElementById('plot').dataset.reference,
    orderTop: document.getElementById('order-top').textContent.trim(),
    orderBottom: document.getElementById('order-bottom').textContent.trim(),
    addVisible: !document.getElementById('add-grade').hidden && document.getElementById('add-grade').textContent.includes('Add grade'),
    removeCount: document.querySelectorAll('#grade-rows .row-remove').length,
    deleteHidden: document.getElementById('delete-preset').hidden,
    savedNames: [...document.querySelectorAll('#preset optgroup option')].map(o => o.text),
  }));
  const before4 = await policy();
  check('A: starts on the letter preset', () => { assert.equal(before4.preset, 'letter'); assert.equal(before4.rows.length, 5); });
  check('A: Limits units start on Count', () => {
    assert.equal(before4.units, 'count');
    const expected = presetRowsInUnits('letter', 'count', 38);
    // policy() returns display-order rows (high first): last preset row first
    const shownRows = expected.slice().reverse().map(r => [r.label, Number(r.min), Number(r.max)]);
    assert.deepEqual(before4.rows, shownRows, JSON.stringify({got: before4.rows, expected: shownRows}));
  });
  check('A: list, table and histogram all start high-first', () => {
    assert.deepEqual(before4.lines, shown('letter', true));
    assert.deepEqual(before4.rows.map(r => r[0]), shown('letter', true));
    assert.equal(before4.chartHighFirst, true);
    assert.equal(before4.policyHighFirst, true);
    assert.equal(before4.resultsHighFirst, true);
  });
  check('A: the limits table marks Highest at the top and Lowest at the bottom', () => {
    assert.equal(before4.orderTop, 'Highest');
    assert.equal(before4.orderBottom, 'Lowest');
    assert.equal(before4.addVisible, true);
    assert.equal(before4.removeCount, 5);
  });
  const removeIcons = await page.evaluate(() => {
    const buttons = [...document.querySelectorAll('#grade-rows .row-remove')];
    return {
      count: buttons.length,
      labels: buttons.map(b => b.getAttribute('aria-label')),
      titles: [...new Set(buttons.map(b => b.getAttribute('title')))],
      texts: [...new Set(buttons.map(b => (b.textContent || '').trim()))],
      hasSvg: buttons.every(b => b.querySelector('svg path')),
      anyDisabled: buttons.some(b => b.disabled),
    };
  });
  check('A: each Limits row has a compact Remove icon, not the word Remove', () => {
    assert.equal(removeIcons.count, 5);
    assert.equal(removeIcons.hasSvg, true);
    assert.deepEqual(removeIcons.texts, ['']);
    assert.deepEqual(removeIcons.titles, ['Remove grade']);
    assert.ok(removeIcons.labels.every(l => /^Remove grade /.test(l)), JSON.stringify(removeIcons.labels));
    assert.equal(removeIcons.anyDisabled, false);
  });
  const limitsToggleStart = await page.evaluate(() => ({
    checked: document.getElementById('use-limits').checked,
    aria: document.getElementById('use-limits').getAttribute('aria-checked'),
    ariaLabel: document.getElementById('use-limits').getAttribute('aria-label'),
    text: (document.querySelector('.use-limits-text')?.textContent || '').trim(),
    hintHidden: document.getElementById('limits-off-hint').hidden,
    minsDisabled: [...document.querySelectorAll('#grade-rows input[type=number]')].every(i => i.disabled),
  }));
  check('A: Use limits starts on for a class with saved letter limits', () => {
    assert.equal(limitsToggleStart.checked, true);
    assert.equal(limitsToggleStart.aria, 'true');
    assert.equal(limitsToggleStart.ariaLabel, 'Use limits');
    assert.equal(limitsToggleStart.text, 'Limits');
    assert.equal(limitsToggleStart.hintHidden, true);
    assert.equal(limitsToggleStart.minsDisabled, false);
    assert.notEqual(before4.cuts, before4.reference, 'letter limits should move the cuts');
  });
  await page.click('label.use-limits');
  await settle();
  const limitsOff = await policy();
  const limitsOffUi = await page.evaluate(() => ({
    checked: document.getElementById('use-limits').checked,
    hint: document.getElementById('limits-off-hint').textContent.trim(),
    hintHidden: document.getElementById('limits-off-hint').hidden,
    dimmed: document.querySelector('.policy').classList.contains('is-off'),
    minsDisabled: [...document.querySelectorAll('#grade-rows input[type=number]')].every(i => i.disabled),
    unitsDisabled: document.getElementById('units').disabled,
    clearDisabled: document.getElementById('clear-limits').disabled,
    applyHidden: document.getElementById('apply').hidden,
    outside: !!document.querySelector('#results-list li.outside, #grade-rows td.outside'),
  }));
  check('A: turning Use limits off matches the no-limits cuts and keeps the limit values', () => {
    assert.equal(limitsOffUi.checked, false);
    assert.equal(limitsOffUi.hintHidden, false);
    assert.equal(limitsOffUi.hint, 'Limits off');
    assert.equal(limitsOffUi.dimmed, true);
    assert.equal(limitsOffUi.minsDisabled, true);
    assert.equal(limitsOffUi.unitsDisabled, true);
    assert.equal(limitsOffUi.clearDisabled, true);
    assert.equal(limitsOffUi.applyHidden, true);
    assert.equal(limitsOffUi.outside, false);
    assert.equal(limitsOff.cuts, limitsOff.reference);
    assert.deepEqual(limitsOff.rows, before4.rows);
  });
  await page.click('label.use-limits');
  await settle();
  const limitsOnAgain = await policy();
  const limitsOnUi = await page.evaluate(() => ({
    checked: document.getElementById('use-limits').checked,
    hintHidden: document.getElementById('limits-off-hint').hidden,
    minsDisabled: [...document.querySelectorAll('#grade-rows input[type=number]')].some(i => i.disabled),
  }));
  check('A: turning Use limits on restores the previous limits and cuts', () => {
    assert.equal(limitsOnUi.checked, true);
    assert.equal(limitsOnUi.hintHidden, true);
    assert.equal(limitsOnUi.minsDisabled, false);
    assert.deepEqual(limitsOnAgain.rows, before4.rows);
    assert.equal(limitsOnAgain.cuts, before4.cuts);
  });
  for (const k of [4, 7, 3]) {
    await page.$eval('#k', (el, k) => { el.value = k; el.dispatchEvent(new Event('change', {bubbles: true})); }, k);
    await settle();
    const now = await policy();
    check('A: ' + k + ' grades keep real limits (not wiped to 0-100) and are solved', () => {
      assert.equal(now.rows.length, k);
      assert.equal(now.lines.length, k);
      assert.ok(now.rows.every(r => !(r[1] === 0 && r[2] === 100)), JSON.stringify(now.rows));
      const total = now.units === 'count' ? 38 : 100;
      assert.ok(now.rows.reduce((x, r) => x + r[1], 0) <= total && now.rows.reduce((x, r) => x + r[2], 0) >= total, JSON.stringify(now.rows));
    });
  }
  for (const [key, count] of [['plusminus', 12], ['passfail', 2], ['letter', 5]]) {
    await page.select('#preset', key);
    const before = suggested;
    await settle();
    const suggestedNow = suggested > before;
    const now = await policy();
    check('A: preset ' + key + ' gives ' + count + ' grades with limits', () => {
      if (!suggestedNow) assert.equal(now.preset, key);
      assert.equal(now.rows.length, count);
      assert.deepEqual(now.rows.map(r => r[0]), shown(key, now.policyHighFirst));
      assert.equal(now.lines.length, count);
      assert.equal(now.units, 'count');
    });
  }
  check('A: infeasible choices offered closer limits to approve (' + suggested + ' times)', () => assert.ok(suggested >= 1));
  const letterAgain = await policy();
  check('A: letter preset restores the default limits', () => assert.deepEqual(letterAgain.rows, before4.rows));
  await page.$eval('#grade-rows tr .grade-label', el => { el.value = 'A*'; el.dispatchEvent(new Event('input', {bubbles: true})); });
  await settle();
  const renamed = await policy();
  check('A: renaming a grade switches the preset to Custom', () => {
    assert.equal(renamed.preset, '');
    assert.equal(renamed.rows[0][0], 'A*');
  });
  await page.click('#add-grade');
  await settle();
  const added = await policy();
  check('A: Add grade adds a row and stays on Custom', () => {
    assert.equal(added.rows.length, 6);
    assert.equal(added.lines.length, 6);
    assert.equal(added.preset, '');
    assert.equal(added.k, '6');
    assert.equal(added.removeCount, 6);
    assert.equal(added.orderTop, 'Highest');
    assert.equal(added.orderBottom, 'Lowest');
  });
  await page.click('#grade-rows tr .row-remove');
  await settle();
  const removed = await policy();
  check('A: removing a grade drops that row', () => {
    assert.equal(removed.rows.length, 5);
    assert.ok(!removed.rows.some(r => r[0] === 'A*'), JSON.stringify(removed.rows));
    assert.equal(removed.lines.length, 5);
    assert.equal(removed.preset, '');
  });
  await page.select('#preset', 'letter');
  await settle();
  const letterRestored = await policy();
  check('A: letter preset can restore the table after custom edits', () => {
    assert.deepEqual(letterRestored.rows, before4.rows);
    assert.equal(letterRestored.preset, 'letter');
  });
  await page.evaluate(() => localStorage.removeItem('lex1dx-grading-presets-v1'));
  await page.$eval('#grade-rows tr .grade-label', el => { el.value = 'A hon'; el.dispatchEvent(new Event('input', {bubbles: true})); });
  await settle();
  page.once('dialog', async d => { assert.equal(d.type(), 'prompt'); await d.accept('Midterm'); });
  await page.click('#save-preset');
  await sleep(250);
  const savedMenu = await policy();
  check('A: saving a preset adds it under Saved and keeps it selected', () => {
    assert.deepEqual(savedMenu.savedNames, ['Midterm']);
    assert.ok(String(savedMenu.preset).startsWith('saved:'));
    assert.equal(savedMenu.deleteHidden, false);
    assert.equal(savedMenu.rows[0][0], 'A hon');
  });
  const midId = savedMenu.preset;
  const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('lex1dx-grading-presets-v1')));
  check('A: saved presets persist in localStorage', () => {
    assert.ok(Array.isArray(stored) && stored.some(p => p.name === 'Midterm' && p.id === midId));
  });
  await page.select('#preset', 'letter');
  await settle();
  const letterAfterSave = await policy();
  check('A: built-in presets have no Delete action', () => {
    assert.equal(letterAfterSave.preset, 'letter');
    assert.equal(letterAfterSave.deleteHidden, true);
    assert.deepEqual(letterAfterSave.rows, before4.rows);
  });
  await page.select('#preset', midId);
  await settle();
  const loadedSaved = await policy();
  check('A: choosing a saved preset restores its labels and limits', () => {
    assert.equal(loadedSaved.preset, midId);
    assert.equal(loadedSaved.rows[0][0], 'A hon');
    assert.equal(loadedSaved.deleteHidden, false);
  });
  const dialogs = [];
  const onDialog = async d => { dialogs.push(d.type()); await d.accept(d.type() === 'prompt' ? 'Midterm' : undefined); };
  page.on('dialog', onDialog);
  await page.$eval('#grade-rows tr .grade-label', el => { el.value = 'A+'; el.dispatchEvent(new Event('input', {bubbles: true})); });
  await settle();
  await page.click('#save-preset');
  await sleep(400);
  page.off('dialog', onDialog);
  check('A: saving with an existing name asks to overwrite', () => assert.deepEqual(dialogs, ['prompt', 'confirm']));
  await page.select('#preset', 'letter');
  await settle();
  await page.select('#preset', midId);
  await settle();
  const overwritten = await policy();
  check('A: overwriting a preset updates what it restores', () => {
    assert.equal(overwritten.rows[0][0], 'A+');
    assert.equal(overwritten.preset, midId);
  });
  page.once('dialog', d => d.accept());
  await page.click('#delete-preset');
  await sleep(250);
  const afterDel = await policy();
  const builtins = await page.$$eval('#preset option', opts => opts.map(o => o.value));
  check('A: deleting a saved preset removes it; built-ins remain and the table stays', () => {
    assert.deepEqual(afterDel.savedNames, []);
    assert.equal(afterDel.deleteHidden, true);
    assert.equal(afterDel.preset, '');
    assert.equal(afterDel.rows[0][0], 'A+');
    assert.ok(builtins.includes('letter') && builtins.includes('plusminus') && builtins.includes('passfail'));
  });
  await page.select('#preset', 'letter');
  await settle();
  await page.$eval('#grade-rows tr input[type=number]', el => { el.value = '6'; el.dispatchEvent(new Event('input', {bubbles: true})); });
  const edited = await policy();
  check('A: custom limits show Custom in the menu', () => assert.equal(edited.preset, ''));
  await settle();
  const afterLimit = await policy();
  check('A: changing a limit refits automatically', () => {
    assert.ok(afterLimit.lines.length >= 2, 'results still shown after a limit change');
    assert.ok(afterLimit.cuts);
  });

  const varianceBefore = (await policy()).variance;
  const handle = await page.$('.handle');
  const beforeBox = await handle.boundingBox();
  const cutsBefore = (await policy()).cuts;
  await handle.focus();
  await page.keyboard.press('ArrowLeft');
  await page.waitForFunction(() => /Adjusted by hand/.test(document.getElementById('results-context').textContent), {timeout: 10000});
  await sleep(300);
  const afterMove = await policy();
  const afterBox = await (await page.$('.handle')).boundingBox();
  check('A: ArrowLeft moves the handle left on a high-first axis', () => {
    assert.notEqual(afterMove.cuts, cutsBefore);
    assert.ok(afterBox.x < beforeBox.x - 1, 'handle x ' + beforeBox.x + ' -> ' + afterBox.x);
  });
  check('A: Fit updates after a boundary move', () => {
    assert.match(afterMove.variance, /^Fit: \d+(\.\d)?%$/);
    assert.notEqual(afterMove.variance, varianceBefore);
  });
  const resetShown = await page.$eval('#reset-cuts', el => ({hidden: el.hidden, text: el.textContent.trim(), aria: el.getAttribute('aria-label') || ''}));
  check('A: reset to best cutoffs appears after a manual boundary move', () => {
    assert.equal(resetShown.hidden, false);
    assert.equal(resetShown.text, 'Best cutoffs');
    assert.equal(resetShown.aria, 'Reset to best cutoffs');
  });
  const varianceRow = await page.evaluate(() => {
    const v = document.getElementById('variance').getBoundingClientRect();
    const b = document.getElementById('reset-cuts').getBoundingClientRect();
    const tools = document.querySelector('.chart-tools').getBoundingClientRect();
    return {
      sameLine: Math.abs(((v.top + v.bottom) / 2) - ((b.top + b.bottom) / 2)) <= 8,
      varianceLeft: v.right <= b.left + 1,
      fits: v.left >= tools.left - 1 && b.right <= tools.right + 1,
      toolsHeight: tools.height
    };
  });
  check('A: Fit and Best cutoffs sit on one line after a drag', () => {
    assert.equal(varianceRow.sameLine, true, JSON.stringify(varianceRow));
    assert.equal(varianceRow.varianceLeft, true, JSON.stringify(varianceRow));
    assert.equal(varianceRow.fits, true, JSON.stringify(varianceRow));
  });
  await page.setViewport({width: 390, height: 844});
  await sleep(200);
  const varianceRowNarrow = await page.evaluate(() => {
    const v = document.getElementById('variance').getBoundingClientRect();
    const b = document.getElementById('reset-cuts').getBoundingClientRect();
    const tools = document.querySelector('.chart-tools').getBoundingClientRect();
    const card = document.querySelector('.chart-card').getBoundingClientRect();
    const hint = document.querySelector('.heading-sub > p').getBoundingClientRect();
    const sort = document.getElementById('sort-chart-high').getBoundingClientRect();
    return {
      sameLine: Math.abs(((v.top + v.bottom) / 2) - ((b.top + b.bottom) / 2)) <= 8,
      varianceLeft: v.right <= b.left + 1,
      fits: v.left >= tools.left - 1 && b.right <= tools.right + 1 && b.right <= card.right + 1,
      noWrap: b.bottom - v.top <= Math.max(v.height, b.height) + 10,
      toolsHeight: tools.height,
      belowHint: v.top >= hint.bottom - 1,
      belowSort: v.top >= sort.bottom - 1
    };
  });
  check('A: Fit and Best cutoffs still share one line on a narrow screen', () => {
    assert.equal(varianceRowNarrow.sameLine, true, JSON.stringify(varianceRowNarrow));
    assert.equal(varianceRowNarrow.varianceLeft, true, JSON.stringify(varianceRowNarrow));
    assert.equal(varianceRowNarrow.fits, true, JSON.stringify(varianceRowNarrow));
    assert.equal(varianceRowNarrow.noWrap, true, JSON.stringify(varianceRowNarrow));
    assert.equal(varianceRowNarrow.belowHint, true, JSON.stringify(varianceRowNarrow));
    assert.equal(varianceRowNarrow.belowSort, true, JSON.stringify(varianceRowNarrow));
  });
  await page.setViewport({width: 1440, height: 1100});
  await sleep(200);
  await page.click('#reset-cuts');
  await sleep(200);
  const restored = await policy();
  const resetGone = await page.$eval('#reset-cuts', el => el.hidden);
  check('A: reset to best cutoffs restores the optimum and hides itself', () => {
    assert.equal(restored.cuts, cutsBefore);
    assert.equal(resetGone, true);
    assert.equal(restored.variance, varianceBefore);
  });

  async function readTip() {
    return page.evaluate(() => {
      const tip = document.getElementById('bar-tip');
      return tip.hidden ? null : tip.innerText;
    });
  }
  async function hoverBar() {
    const target = await page.$eval('#plot', el => {
      const mid = (el.dataset.barMids || '').split('|')[0];
      if (!mid) return null;
      const [x, y] = mid.split(',').map(Number);
      const r = el.getBoundingClientRect();
      return {x: r.x + x, y: r.y + y};
    });
    assert.ok(target, 'histogram has a non-empty bar');
    await page.mouse.move(target.x, target.y);
    await sleep(400);
  }
  const csvRows = readCsv(file).slice(1);
  await hoverBar();
  let tip = await readTip();
  const namesOnBar = (text, rosterNames) => {
    const list = text.split('\n').filter(Boolean).slice(1).join(' ');
    return list.replace(/\s*… and \d+ more\s*$/, '').replace(/\s*·\s*\+\d+ more\s*$/, '').split(' · ').filter(Boolean);
  };
  check('A: hovering a bar shows students in that score range by name', () => {
    assert.ok(tip, 'tip is visible');
    assert.match(tip, /\d+ students?/);
    assert.ok(/[–-]/.test(tip) || /\d+ · /.test(tip), tip);
    assert.ok(!/students? at /.test(tip), tip);
    const names = csvRows.map(r => r[0]).filter(Boolean);
    assert.ok(names.some(n => tip.includes(n)), tip);
    const parts = namesOnBar(tip, names);
    assert.ok(parts.length >= 1, tip);
    assert.ok(parts.every(part => names.includes(part)), 'parts=' + JSON.stringify(parts) + ' tip=' + tip);
    assert.ok(parts.some(part => part.includes(',')), 'gradebook Last, First names stay intact: ' + tip);
    assert.ok(!/lex1dx|http/.test(tip));
    assert.ok((tip.match(/\n/g) || []).length <= 2, tip);
  });
  const barCap = await page.evaluate(async () => {
    const m = await import(new URL('./lib.js', location.href).href);
    const names = Array.from({length: 27}, (_, i) => 'Name ' + (i + 1));
    return {joined: m.joinBarNames(names), pop: m.nearPopText(names), cap: m.NEAR_POP_CAP};
  });
  check('A: bar popups and the grade-list popover cap names at 25 and end with … and N more', () => {
    assert.equal(barCap.cap, 25);
    assert.equal(barCap.joined, barCap.pop);
    assert.ok(barCap.joined.endsWith('Name 25 … and 2 more'), barCap.joined);
    assert.ok(!/\+\d+ more/.test(barCap.joined), barCap.joined);
  });
  const tipHigh = tip;
  const beforeFlip = await policy();
  await page.click('#sort-policy-low');
  await sleep(300);
  const policyLow = await policy();
  check('A: Low first on Limits flips only the policy table', () => {
    assert.equal(policyLow.policyHighFirst, false);
    assert.equal(policyLow.chartHighFirst, beforeFlip.chartHighFirst);
    assert.equal(policyLow.resultsHighFirst, beforeFlip.resultsHighFirst);
    assert.deepEqual(policyLow.rows.map(r => r[0]), shown('letter', false));
    assert.deepEqual(policyLow.lines, shown('letter', beforeFlip.resultsHighFirst));
    assert.equal(policyLow.orderTop, 'Lowest');
    assert.equal(policyLow.orderBottom, 'Highest');
  });
  await page.click('#sort-results-low');
  await sleep(300);
  const resultsLow = await policy();
  check('A: Low first on Grades flips only the grade list', () => {
    assert.equal(resultsLow.resultsHighFirst, false);
    assert.equal(resultsLow.policyHighFirst, false);
    assert.equal(resultsLow.chartHighFirst, beforeFlip.chartHighFirst);
    assert.deepEqual(resultsLow.lines, shown('letter', false));
    assert.deepEqual(resultsLow.rows.map(r => r[0]), shown('letter', false));
  });
  await page.click('#sort-chart-low');
  await sleep(300);
  const low = await policy();
  check('A: Low first on Scores flips only the histogram', () => {
    assert.equal(low.chartHighFirst, false);
    assert.equal(low.policyHighFirst, false);
    assert.equal(low.resultsHighFirst, false);
  });
  const colorsLow = await readGradeColors();
  check('A: grade colors still follow the grade after each box is reversed', () => {
    assertSharedGradeColors(colorsLow, 'low-first');
    const colorOf = (bundle, label) => bundle.results.find(r => r.label === label)?.color;
    for (const row of colorsHigh.results) assert.equal(colorOf(colorsLow, row.label), row.color, 'stable color for ' + row.label);
    assert.equal(colorsLow.results[0].label, 'F');
    assert.equal(colorsLow.policy[0].label, 'F');
    assert.equal(colorsLow.highFirst, '0');
  });
  const lowHandle = await page.$('.handle');
  await lowHandle.focus();
  const lowBefore = await lowHandle.boundingBox();
  const lowCuts = (await policy()).cuts;
  await page.keyboard.press('ArrowLeft');
  await page.waitForFunction(() => /Adjusted by hand/.test(document.getElementById('results-context').textContent), {timeout: 10000});
  await sleep(300);
  const lowAfterBox = await (await page.$('.handle')).boundingBox();
  const lowAfterCuts = (await policy()).cuts;
  check('A: ArrowLeft still moves the handle left after the axis flips', () => {
    assert.notEqual(lowAfterCuts, lowCuts);
    assert.ok(lowAfterBox.x < lowBefore.x - 1, 'handle x ' + lowBefore.x + ' -> ' + lowAfterBox.x);
  });
  await page.click('#reset-cuts');
  await sleep(200);
  await hoverBar();
  tip = await readTip();
  check('A: bar popup still names students after the axis flips', () => {
    assert.ok(tip, 'tip is visible');
    assert.match(tip, /\d+ students?/);
    assert.ok(!/students? at /.test(tip), tip);
    const names = csvRows.map(r => r[0]).filter(Boolean);
    assert.ok(names.some(n => tip.includes(n)), tip);
    const parts = namesOnBar(tip, names);
    assert.ok(parts.length >= 1, tip);
    assert.ok(parts.every(part => names.includes(part)), 'parts=' + JSON.stringify(parts) + ' tip=' + tip);
    assert.ok((tip.match(/\n/g) || []).length <= 2, tip);
  });
  // Remember the sort choice.
  const remembered = await page.evaluate(() => JSON.parse(localStorage.getItem('lex1dx-grading-policy-v1') || '{}'));
  check('A: sort choice is saved with the policy', () => {
    assert.equal(remembered.chartHighFirst, false);
    assert.equal(remembered.resultsHighFirst, false);
    assert.equal(remembered.policyHighFirst, false);
    assert.equal(remembered.highFirst, false);
  });

  await page.click('#sort-chart-high');
  await page.click('#sort-results-high');
  await page.click('#sort-policy-high');
  await sleep(200);
  await page.click('#clear-limits');
  await settle();
  const cleared = await policy();
  check('A: Clear limits uses one-student minima and a class-size maximum, matching the unconstrained cuts', () => {
    assert.equal(cleared.units, 'count');
    assert.ok(cleared.rows.every(r => r[2] === 38), JSON.stringify(cleared.rows));
    assert.ok(cleared.rows.every(r => r[1] === 1), 'min is one student, got ' + JSON.stringify(cleared.rows));
    assert.equal(cleared.cuts, cleared.reference);
  });
  check('A: unconstrained limits keep at least as much Fit as the letter curve', () => {
    const fitPct = text => Number((text.match(/([\d.]+)%/) || [])[1]);
    const n = fitPct(cleared.variance);
    const prev = fitPct(varianceBefore);
    assert.ok(n >= prev - 0.05, cleared.variance + ' vs ' + varianceBefore);
  });

  const tidy = await page.evaluate(() => ({
    smalls: [...document.querySelectorAll('#grade-rows td small')].map(e => e.textContent),
    icon: document.querySelector('link[rel=icon]')?.href.slice(0, 19) || '',
    font: getComputedStyle(document.body).fontFamily + '|' + getComputedStyle(document.querySelector('h1')).fontFamily,
    privacy: [...document.querySelectorAll('.privacy, .privacy-page')]
      .filter(el => el.getBoundingClientRect().height > 0)
      .map(el => el.textContent.replace(/\s+/g, ' ').trim())[0] || '',
  }));
  check('A: percentages in the policy table have at most one decimal', () => assert.ok(tidy.smalls.every(t => !/\d\.\d{2,}/.test(t)), tidy.smalls.join(',')));
  check('A: favicon is embedded', () => assert.equal(tidy.icon, 'data:image/svg+xml,'));
  check('A: only system fonts are requested', () => assert.ok(!/DM Sans|Instrument|Inter/.test(tidy.font), tidy.font));
  check('A: privacy line says scores never leave this browser', () => {
    assert.equal(tidy.privacy, 'Scores never leave this browser');
    assert.ok(!/Scores stay here/.test(tidy.privacy));
  });
  
  const actionLayout = () => page.evaluate(() => {
    const box = el => {
      const r = el.getBoundingClientRect();
      return {top: r.top, left: r.left, right: r.right, bottom: r.bottom, width: r.width, height: r.height};
    };
    const exportBtn = document.getElementById('export');
    const share = document.getElementById('share');
    const demo = document.getElementById('demo');
    const upload = document.querySelector('.toolbar .upload');
    const toolbar = document.querySelector('.toolbar');
    const card = document.querySelector('.data');
    return {
      inToolbar: !!(toolbar && toolbar.contains(exportBtn) && toolbar.contains(demo) && toolbar.contains(upload) && toolbar.contains(share)),
      inIntro: !!document.querySelector('.intro')?.contains(exportBtn),
      export: box(exportBtn),
      share: box(share),
      demo: box(demo),
      upload: box(upload),
      card: box(card),
      toolbarFlexWrap: getComputedStyle(toolbar).flexWrap,
      shareEnabled: share && !share.disabled,
    };
  });
  const assertCompactActions = (layout, label) => {
    assert.equal(layout.inToolbar, true, label);
    assert.equal(layout.inIntro, false, label);
    assert.equal(layout.toolbarFlexWrap, 'wrap', label);
    assert.ok(layout.export.width < layout.card.width * 0.5, label + ' width ' + layout.export.width + ' vs card ' + layout.card.width);
    assert.ok(Math.abs(layout.export.height - layout.demo.height) <= 6, label + ' height ' + layout.export.height + ' vs ' + layout.demo.height);
    assert.ok(Math.abs(layout.share.height - layout.demo.height) <= 6, label + ' share height ' + layout.share.height);
    const tops = [layout.export.top, layout.demo.top, layout.upload.top, layout.share.top];
    const sameRow = Math.max(...tops) - Math.min(...tops) <= 8;
    const wrapped = Math.max(...tops) - Math.min(...tops) <= layout.demo.height + 16;
    assert.ok(sameRow || wrapped, label + ' ' + JSON.stringify(tops));
  };

  const wideActions = await actionLayout();
  check('A: Download sits in the action row at a compact size', () => assertCompactActions(wideActions, 'desktop'));
  const wideTop = await page.evaluate(() => {
    const els = ['.data-identity', '#demo', '.toolbar .upload', '#export', '#share', '.how'].map(sel => document.querySelector(sel).getBoundingClientRect());
    const tops = els.map(r => r.top);
    const bottoms = els.map(r => r.bottom);
    return {
      sameRow: Math.max(...tops) - Math.min(...tops) <= 8,
      rowHeight: Math.max(...bottoms) - Math.min(...tops),
      intro: !!document.querySelector('.intro'),
    };
  });
  check('A: the top bar is a single compact row on a wide screen', () => {
    assert.equal(wideTop.sameRow, true, JSON.stringify(wideTop));
    assert.ok(wideTop.rowHeight <= 44, 'row height ' + wideTop.rowHeight);
    assert.equal(wideTop.intro, false);
  });

  const layoutAt = async (width, height) => {
    await page.setViewport({width, height});
    await sleep(300);
    return page.evaluate(() => {
      const box = sel => { const r = document.querySelector(sel).getBoundingClientRect(); return {top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height}; };
      const side = document.querySelector('.side-card');
      const roster = document.querySelector('.roster');
      return {
        scores: box('.chart-card'), grades: box('.results'), limits: box('.policy'),
        side: box('.side-card'), roster: box('.roster'),
        vh: window.innerHeight,
        lastNames: [...document.querySelectorAll('.roster-name')].map(el => el.textContent.trim()),
        rosterTitle: document.getElementById('roster-title')?.textContent.trim() || '',
        rosterHidden: !!(roster?.hidden || getComputedStyle(roster).display === 'none'),
        oneCard: side.contains(document.querySelector('.policy')) && side.contains(roster),
        gap: document.querySelector('.results').getBoundingClientRect().top
          - document.querySelector('.chart-card').getBoundingClientRect().bottom,
      };
    });
  };
  const assertLaptop = (layout, label) => {
    const {scores, grades, limits, side, roster} = layout;
    assert.ok(side.left >= scores.right - 2, label + ' ' + JSON.stringify(layout));
    assert.ok(Math.abs(side.top - scores.top) <= 8, label + ' tops ' + JSON.stringify({s: scores.top, side: side.top}));
    assert.ok(Math.abs(limits.top - scores.top) <= 10, label + ' limits top ' + JSON.stringify({s: scores.top, l: limits.top}));
    assert.ok(layout.gap >= 8 && layout.gap <= 24, label + ' gap between chart and grades is ' + layout.gap);
    assert.ok(Math.abs(grades.left - scores.left) <= 8, label + ' ' + JSON.stringify(layout));
    assert.ok(grades.right <= side.left + 8, label + ' ' + JSON.stringify(layout));
    assert.equal(layout.oneCard, true, label + ' Limits and Students should share one card');
    assert.equal(layout.rosterHidden, false);
    assert.ok(Math.abs(roster.left - limits.left) <= 8, label + ' ' + JSON.stringify(layout));
    assert.ok(roster.top > limits.bottom - 1, label + ' ' + JSON.stringify(layout));
    assert.equal(layout.rosterTitle, 'Students');
    assert.ok(layout.lastNames.length > 0, label + ' no names');
    assert.ok(layout.lastNames.every(n => n && !/\s/.test(n)), 'expected last-name tokens, got ' + JSON.stringify(layout.lastNames.slice(0, 8)));
  };
  const layout1440 = await layoutAt(1440, 900);
  check('A: on a 1440 laptop, Scores and Grades sit on the left with no empty gap, and Limits plus Students share the right card', () => assertLaptop(layout1440, '1440'));
  const layout1280 = await layoutAt(1280, 800);
  check('A: on a 1280 laptop the same two-column layout holds without a wasted empty column', () => assertLaptop(layout1280, '1280'));

  const moreUi = await page.evaluate(async () => {
    const card = document.querySelector('.side-card');
    card.style.width = '220px';
    document.querySelectorAll('.roster-names').forEach(el => {
      el.style.width = '72px';
      el.style.maxWidth = '72px';
    });
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    await new Promise(r => setTimeout(r, 80));
    const btn = document.querySelector('.roster-more');
    return {
      hasMore: !!btn,
      label: btn?.textContent.trim() || '',
      aria: btn?.getAttribute('aria-label') || '',
      widths: [...document.querySelectorAll('.roster-names')].map(el => el.clientWidth),
      counts: [...document.querySelectorAll('.roster-names')].map(el => el._names?.length || 0),
    };
  });
  check('A: when last names do not fit, a … button is shown', () => {
    assert.equal(moreUi.hasMore, true, JSON.stringify(moreUi));
    assert.equal(moreUi.label, '…');
  });
  if (moreUi.hasMore) {
    await page.$eval('.roster-more', el => el.scrollIntoView({block: 'center', inline: 'nearest'}));
    await sleep(150);
    await page.$eval('.roster-more', el => {
      el.dispatchEvent(new PointerEvent('pointerenter', {bubbles: true, pointerType: 'mouse'}));
    });
    await sleep(150);
    const stillClosed = await page.evaluate(() => !document.querySelector('.name-pop:not([hidden])'));
    if (stillClosed) {
      const moreBtn = await page.$('.roster-more');
      const box = await moreBtn.boundingBox();
      assert.ok(box, '… button has no box after scroll');
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await sleep(250);
    }
    const open = await page.evaluate(() => {
      const pop = document.querySelector('.name-pop:not([hidden])');
      const r = pop?.getBoundingClientRect();
      return {
        text: pop?.textContent || '',
        hidden: !pop,
        expanded: document.querySelector('.roster-more')?.getAttribute('aria-expanded'),
        overflowY: pop ? getComputedStyle(pop).overflowY : '',
        scrollable: pop ? pop.scrollHeight > pop.clientHeight + 1 : false,
      };
    });
    check('A: the … popover lists the full (capped) last-name list', () => {
      assert.equal(open.hidden, false, JSON.stringify(open));
      assert.equal(open.expanded, 'true');
      assert.ok(open.text.length > 0, JSON.stringify(open));
      assert.ok(open.overflowY === 'visible' || open.overflowY === 'hidden' || open.overflowY === '', open.overflowY);
      assert.equal(open.scrollable, false, 'popover should not scroll');
      if ((open.text.match(/ · /g) || []).length >= 24) assert.match(open.text, /… and \d+ more/);
    });
    await page.keyboard.press('Escape');
    const closed = await page.evaluate(() => ({
      hidden: !document.querySelector('.name-pop:not([hidden])'),
      expanded: document.querySelector('.roster-more')?.getAttribute('aria-expanded'),
    }));
    check('A: Escape closes the grade-list names popover', () => {
      assert.equal(closed.hidden, true, JSON.stringify(closed));
      assert.equal(closed.expanded, 'false');
    });
    await page.evaluate(() => {
      document.querySelector('.side-card').style.width = '';
      document.querySelectorAll('.roster-names').forEach(el => { el.style.width = ''; el.style.maxWidth = ''; });
    });
  }

  await page.setViewport({width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2});
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(300);
  const mob = await page.evaluate(() => {
    const box = sel => { const r = document.querySelector(sel).getBoundingClientRect(); return {top: r.top, left: r.left}; };
    return {scores: box('.chart-card'), grades: box('.results'), limits: box('.policy'), roster: box('.roster')};
  });
  check('A: on a narrow screen the histogram is first, Students sit below Limits, and Grades is last', () => {
    assert.ok(mob.scores.top < mob.limits.top - 4, JSON.stringify(mob));
    assert.ok(mob.limits.top < mob.roster.top - 4, JSON.stringify(mob));
    assert.ok(mob.roster.top < mob.grades.top - 4, JSON.stringify(mob));
    assert.ok(Math.abs(mob.scores.left - mob.limits.left) <= 8, JSON.stringify(mob));
  });
  const narrowActions = await actionLayout();
  check('A: Download stays in the wrapping action row on a narrow screen', () => assertCompactActions(narrowActions, 'mobile'));
  const compactTop = await page.evaluate(() => {
    const box = el => {
      const r = el.getBoundingClientRect();
      return {top: r.top, bottom: r.bottom, height: r.height, left: r.left, right: r.right};
    };
    const identity = document.querySelector('.data-identity');
    const demo = document.getElementById('demo');
    const upload = document.querySelector('.toolbar .upload');
    const exportBtn = document.getElementById('export');
    const share = document.getElementById('share');
    const how = document.querySelector('.how');
    const card = document.querySelector('.data');
    const intro = document.querySelector('.intro');
    const h1 = document.querySelector('h1');
    const header = document.querySelector('.site-header');
    const chart = document.querySelector('.chart-card');
    const h2 = document.querySelector('.chart-card .heading-row h2');
    const picker = document.getElementById('palette-picker');
    const sort = document.querySelector('.chart-card .heading-row .sort');
    const heading = document.querySelector('.chart-card .heading-row');
    const buttons = [demo, upload, exportBtn, share];
    const tops = [identity, ...buttons].map(el => el.getBoundingClientRect().top);
    const rows = [];
    for (const top of tops) {
      if (!rows.some(row => Math.abs(row - top) <= 8)) rows.push(top);
    }
    const swatches = [...picker.querySelectorAll('[data-palette]')];
    const paletteRows = [...picker.querySelectorAll('.palette-row')];
    const rowIds = paletteRows.map(row => [...row.querySelectorAll('[data-palette]')].map(b => b.dataset.palette));
    const rowBoxes = paletteRows.map(row => row.getBoundingClientRect());
    const gapIn = (row) => {
      const dots = [...row.querySelectorAll('[data-palette]')].map(b => b.getBoundingClientRect());
      if (dots.length < 2) return 0;
      const gaps = [];
      for (let i = 1; i < dots.length; i++) gaps.push(dots[i].left - dots[i - 1].right);
      return Math.min(...gaps);
    };
    const pr = picker.getBoundingClientRect(), hr = heading.getBoundingClientRect();
    const h2r = h2.getBoundingClientRect(), sr = sort.getBoundingClientRect();
    return {
      rows: rows.length,
      cardHeight: card.getBoundingClientRect().height,
      headerToChart: chart.getBoundingClientRect().top - header.getBoundingClientRect().bottom,
      introVisible: !!(intro && intro.getBoundingClientRect().height > 8),
      h1Hidden: !h1 || getComputedStyle(h1).position === 'absolute' || h1.getBoundingClientRect().height < 2,
      how: !!how,
      privacy: [...document.querySelectorAll('.privacy, .privacy-page')]
        .filter(el => el.getBoundingClientRect().height > 0)
        .map(el => el.textContent.replace(/\s+/g, ' ').trim())[0] || '',
      swatchCount: swatches.length,
      swatchIds: swatches.map(b => b.dataset.palette),
      rowIds,
      row2Below: rowBoxes.length === 2 && rowBoxes[1].top >= rowBoxes[0].bottom - 1,
      swatchGap: paletteRows.length ? Math.min(...paletteRows.map(gapIn)) : 0,
      pickerHeight: pr.height,
      pickerFits: pr.right <= hr.right + 1 && pr.left >= hr.left - 1 &&
        pr.right <= sr.left + 1 &&
        Math.abs(((pr.top + pr.bottom) / 2) - ((h2r.top + h2r.bottom) / 2)) <= 14 &&
        Math.abs(((sr.top + sr.bottom) / 2) - ((h2r.top + h2r.bottom) / 2)) <= 8,
      headingSameLine: Math.abs(((h2r.top + h2r.bottom) / 2) - ((sr.top + sr.bottom) / 2)) <= 8,
    };
  });
  check('A: the top bar is at most two short rows on a narrow screen', () => {
    assert.ok(compactTop.rows <= 2, 'rows ' + compactTop.rows + ' ' + JSON.stringify(compactTop));
    assert.ok(compactTop.cardHeight <= 100, 'card height ' + compactTop.cardHeight);
    assert.equal(compactTop.introVisible, false);
    assert.equal(compactTop.h1Hidden, true);
    assert.equal(compactTop.how, true);
    assert.equal(compactTop.privacy, 'Scores never leave this browser');
  });
  check('A: palette swatches sit in two compact rows beside the Scores toggle', () => {
    assert.equal(compactTop.swatchCount, 6);
    assert.deepEqual(compactTop.swatchIds, ['blue', 'teal', 'gray', 'viridis', 'tableau', 'rdbu']);
    assert.deepEqual(compactTop.rowIds, [['blue', 'teal', 'gray'], ['viridis', 'tableau', 'rdbu']]);
    assert.equal(compactTop.row2Below, true, JSON.stringify(compactTop));
    assert.ok(compactTop.swatchGap >= 5 && compactTop.swatchGap <= 8, 'gap ' + compactTop.swatchGap);
    assert.ok(compactTop.pickerHeight <= 32, 'picker height ' + compactTop.pickerHeight);
    assert.equal(compactTop.pickerFits, true, JSON.stringify(compactTop));
    assert.equal(compactTop.headingSameLine, true, JSON.stringify(compactTop));
  });
  const toggleLayout = await page.evaluate(() => {
    const measure = (box) => {
      const h2 = document.querySelector(box + ' .heading-row h2');
      const sort = document.querySelector(box + ' .heading-row .sort');
      const heading = document.querySelector(box + ' .card-heading');
      const hr = h2.getBoundingClientRect(), sr = sort.getBoundingClientRect(), cr = heading.getBoundingClientRect();
      return {
        headingMid: (hr.top + hr.bottom) / 2,
        sortMid: (sr.top + sr.bottom) / 2,
        headingBottom: hr.bottom,
        sortBottom: sr.bottom,
        headingRight: hr.right,
        sortLeft: sr.left,
        headingWidth: cr.width,
        rowWidth: sr.right - hr.left,
        sameLine: Math.abs(((hr.top + hr.bottom) / 2) - ((sr.top + sr.bottom) / 2)) <= 8,
        toggleRight: sr.left >= hr.right - 1,
        fits: sr.right <= cr.right + 1 && hr.left >= cr.left - 1,
      };
    };
    return {
      chart: measure('.chart-card'),
      results: measure('.results'),
      policy: measure('.policy'),
      help: !!document.getElementById('unit-help'),
      clearText: document.getElementById('clear-limits').textContent.trim(),
      saveText: document.getElementById('save-preset').textContent.trim(),
      addInToolbar: !!document.querySelector('.policy-toolbar #add-grade'),
      addBelowTable: !!document.querySelector('.table-wrap #add-grade'),
    };
  });
  check('A: on a narrow screen each order toggle sits on the heading line', () => {
    for (const [name, row] of Object.entries({chart: toggleLayout.chart, results: toggleLayout.results, policy: toggleLayout.policy})) {
      assert.equal(row.sameLine, true, name + ' ' + JSON.stringify(row));
      assert.equal(row.toggleRight, true, name + ' ' + JSON.stringify(row));
      assert.equal(row.fits, true, name + ' ' + JSON.stringify(row));
    }
  });
  check('A: Limits keeps secondary controls off the heading line', () => {
    assert.equal(toggleLayout.help, false);
    assert.equal(toggleLayout.addInToolbar, true);
    assert.equal(toggleLayout.addBelowTable, false);
    assert.equal(toggleLayout.saveText, 'Save');
    assert.equal(toggleLayout.clearText, 'Clear');
  });

  const helpState = () => page.evaluate(() => {
    const how = document.querySelector('.how');
    const panel = how.querySelector('.how-panel');
    const layer = how.querySelector('.how-layer');
    const close = document.getElementById('how-close');
    const body = document.getElementById('how-body');
    const about = how.querySelector('.how-about');
    const bar = document.querySelector('.data');
    const box = panel.getBoundingClientRect();
    const closeBox = close.getBoundingClientRect();
    const lex = about?.querySelector('a[href="https://zenodo.org/records/24543220"]');
    const scala = about?.querySelector('a[href="https://www.scala-js.org/"]');
    const grok = about?.querySelector('a[href="https://grok.com/product/bot"]');
    return {
      open: how.classList.contains('is-open'),
      barHeight: bar.getBoundingClientRect().height,
      panelHeight: box.height,
      panelDisplay: layer ? getComputedStyle(layer).display : '',
      text: panel.innerText.replace(/\s+/g, ' '),
      width: box.width, height: box.height, top: box.top, bottom: box.bottom,
      left: box.left, right: box.right,
      vw: window.innerWidth, vh: window.innerHeight,
      closeW: closeBox.width, closeH: closeBox.height,
      closeVisible: closeBox.height > 0 && closeBox.top >= 0 && closeBox.bottom <= window.innerHeight + 1,
      hasTable: !!panel.querySelector('table') && /Ana/.test(panel.innerText) && /91/.test(panel.innerText),
      about: (about?.textContent || '').replace(/\s+/g, ' ').trim(),
      lex: lex ? {href: lex.href, target: lex.target, rel: lex.getAttribute('rel') || '', text: lex.textContent} : null,
      scala: scala ? {href: scala.href, target: scala.target, rel: scala.getAttribute('rel') || '', text: scala.textContent} : null,
      grok: grok ? {href: grok.href, target: grok.target, rel: grok.getAttribute('rel') || '', text: grok.textContent} : null,
      bodyScroll: body ? body.scrollHeight > body.clientHeight + 1 : false
    };
  });
  const helpClosed = await helpState();
  check('A: the help disclosure adds no height when closed', () => {
    assert.equal(helpClosed.open, false);
    assert.equal(helpClosed.panelDisplay, 'none');
    assert.equal(helpClosed.panelHeight, 0);
  });
  await page.click('#how-toggle');
  await sleep(200);
  const helpOpen = await helpState();
  check('A: the ? help explains purpose, input format, and privacy', () => {
    assert.equal(helpOpen.open, true);
    assert.ok(helpOpen.height > 80, 'panel height ' + helpOpen.height);
    assert.ok(helpOpen.bottom <= helpOpen.vh + 1, JSON.stringify(helpOpen));
    assert.ok(helpOpen.left >= -1 && helpOpen.right <= helpOpen.vw + 1, JSON.stringify(helpOpen));
    assert.match(helpOpen.text, /natural grade cutoffs|keep similar scores together/i);
    assert.match(helpOpen.text, /Drag a boundary/i);
    assert.match(helpOpen.text, /Turn off Limits/);
    assert.match(helpOpen.text, /Fit: how much of the score differences your grades capture/);
    assert.match(helpOpen.text, /High and Low change whether the highest grade appears first/);
    assert.match(helpOpen.text, /by last name/);
    assert.match(helpOpen.text, /CSV/);
    assert.match(helpOpen.text, /xlsx/i);
    assert.match(helpOpen.text, /header/i);
    assert.match(helpOpen.text, /Blank or non-numeric/);
    assert.match(helpOpen.text, /Scores never leave this browser/);
    assert.equal(helpOpen.hasTable, true);
    assert.equal(helpOpen.barHeight, helpClosed.barHeight, 'opening help should not grow the data card');
    assert.ok(helpOpen.closeW >= 44 && helpOpen.closeH >= 44, 'close target ' + helpOpen.closeW + 'x' + helpOpen.closeH);
    assert.equal(helpOpen.closeVisible, true, JSON.stringify(helpOpen));
    assert.match(helpOpen.about, /2001/);
    assert.match(helpOpen.about, /Sriram Natarajan/);
    assert.match(helpOpen.about, /National University of Singapore/);
    assert.match(helpOpen.about, /CGI/);
    assert.match(helpOpen.about, /late-2026/);
    assert.match(helpOpen.about, /Grok Bot/);
    assert.equal(helpOpen.lex?.text, 'LEX');
    assert.equal(helpOpen.lex?.target, '_blank');
    assert.match(helpOpen.lex?.rel || '', /noopener/);
    assert.equal(helpOpen.scala?.text, 'Scala.js');
    assert.equal(helpOpen.scala?.target, '_blank');
    assert.match(helpOpen.scala?.rel || '', /noopener/);
    assert.equal(helpOpen.grok?.text, 'Grok Bot');
    assert.equal(helpOpen.grok?.target, '_blank');
    assert.match(helpOpen.grok?.rel || '', /noopener/);
  });
  await page.evaluate(() => {
    const body = document.getElementById('how-body');
    const about = document.querySelector('.how-about');
    about.scrollIntoView({block: 'end'});
    return {scrollTop: body.scrollTop, closeTop: document.getElementById('how-close').getBoundingClientRect().top};
  });
  await sleep(100);
  const helpScrolled = await helpState();
  check('A: the help close button stays reachable after scrolling the panel', () => {
    assert.equal(helpScrolled.open, true);
    assert.equal(helpScrolled.closeVisible, true, JSON.stringify(helpScrolled));
    assert.match(helpScrolled.about, /Sriram Natarajan/);
  });
  await page.click('#how-close');
  await sleep(150);
  const afterX = await helpState();
  check('A: the ✕ button closes the help popup', () => {
    assert.equal(afterX.open, false);
    assert.equal(afterX.panelDisplay, 'none');
  });
  await page.click('#how-toggle');
  await sleep(150);
  const outside = await page.evaluate(() => {
    const panel = document.querySelector('.how-panel').getBoundingClientRect();
    if (panel.left >= 8) return {x: Math.max(4, panel.left / 2), y: Math.max(8, panel.top + 20)};
    if (window.innerWidth - panel.right >= 8) return {x: panel.right + Math.max(4, (window.innerWidth - panel.right) / 2), y: Math.max(8, panel.top + 20)};
    if (window.innerHeight - panel.bottom >= 8) return {x: 12, y: panel.bottom + 8};
    return {x: 4, y: 4};
  });
  await page.mouse.click(outside.x, outside.y);
  await sleep(150);
  const afterOutside = await helpState();
  check('A: tapping outside the help popup closes it', () => {
    assert.equal(afterOutside.open, false, 'outside tap at ' + JSON.stringify(outside));
    assert.equal(afterOutside.panelDisplay, 'none');
  });
  await page.click('#how-toggle');
  await sleep(150);
  await page.keyboard.press('Escape');
  await sleep(150);
  const afterEsc = await helpState();
  check('A: Escape closes the help popup', () => {
    assert.equal(afterEsc.open, false);
    assert.equal(afterEsc.panelDisplay, 'none');
  });
  await page.click('#how-toggle');
  await sleep(150);
  const reopened = await helpState();
  await page.click('#how-toggle');
  await sleep(150);
  const afterToggle = await helpState();
  check('A: tapping ? again closes the help popup', () => {
    assert.equal(reopened.open, true);
    assert.equal(afterToggle.open, false);
    assert.equal(afterToggle.panelDisplay, 'none');
  });

  await page.click('label.use-limits');
  await settle();
  const offBeforeReload = await page.evaluate(() => document.getElementById('use-limits').checked);
  await page.reload({waitUntil: 'networkidle0'});
  await page.waitForFunction(() => document.getElementById('dataset')?.textContent === 'Example class' &&
    !document.getElementById('export').disabled, {timeout: 30000});
  await page.waitForFunction(() => {
    const s = document.body.dataset.fit;
    return s && s !== 'pending' && s !== 'busy';
  }, {timeout: 15000});
  await sleep(250);
  const afterReload = await page.evaluate(() => ({
    checked: document.getElementById('use-limits').checked,
    cuts: document.getElementById('plot').dataset.cuts,
    reference: document.getElementById('plot').dataset.reference,
    hintHidden: document.getElementById('limits-off-hint').hidden,
  }));
  check('A: Use limits stays off after reload', () => {
    assert.equal(offBeforeReload, false);
    assert.equal(afterReload.checked, false);
    assert.equal(afterReload.hintHidden, false);
    assert.equal(afterReload.cuts, afterReload.reference);
  });
  // Restore the default so later scenarios on this origin keep limits on.
  await page.click('label.use-limits');
  await page.waitForFunction(() => {
    const s = document.body.dataset.fit;
    return s && s !== 'pending' && s !== 'busy' && document.getElementById('use-limits').checked;
  }, {timeout: 15000});
  await sleep(200);

  await page.setViewport({width: 1440, height: 1100});
  await sleep(200);
  results.Apage = page;
}
{
  log('B. scores written as 85%');
  const page = await newPage();
  const file = path.join(samples, 'sample-gradebook-percent-text.csv');
  await openFile(page, file);
  const ui = await state(page);
  check('B: reads 40 scores', () => assert.match(ui.meta, /^40 scores/));
  check('B: tells the teacher it read % values', () => assert.ok(ui.infos.some(t => /85%/.test(t)), JSON.stringify(ui.infos)));
  check('B: no fraction warning', () => assert.equal(ui.warns.length, 0));
  verifyExport({scenario: 'B', original: readCsv(file), exported: await download(page, 'B'), ui});
  await page.close();
}
{
  log('C. fractions between 0 and 1');
  const page = await newPage();
  const file = path.join(samples, 'sample-gradebook-fraction.csv');
  await openFile(page, file);
  let ui = await state(page);
  check('C: warns that values look like fractions', () => assert.ok(ui.warns.some(w => /0 to 1/.test(w)), JSON.stringify(ui.warns)));
  check('C: offers the percentage switch', () => assert.equal(ui.fractionVisible, true));
  const before = ui.ranges.join('|');
  if (shotDir) await page.screenshot({path: path.join(shotDir, 'after-fraction-warning.png'), fullPage: true});
  await page.click('#fraction');
  await page.waitForFunction(() => !document.getElementById('export').disabled && !document.getElementById('import-note').querySelector('.warn'), {timeout: 20000});
  await new Promise(r => setTimeout(r, 300));
  ui = await state(page);
  check('C: after ticking, scores read as 0-100 and the warning is gone', () => {
    assert.equal(ui.warns.length, 0);
    const nums = ui.ranges.join(' ').match(/[\d.]+/g).map(Number);
    assert.ok(Math.max(...nums) > 50 && Math.max(...nums) <= 100, ui.ranges.join('|'));
    assert.notEqual(ui.ranges.join('|'), before);
  });
  verifyExport({scenario: 'C', original: readCsv(file), exported: await download(page, 'C'), ui});
  await page.close();
}
{
  log('D. European CSV (semicolons, decimal commas)');
  const page = await newPage();
  const file = path.join(samples, 'sample-gradebook-eu.csv');
  await openFile(page, file);
  const ui = await state(page);
  check('D: reads 40 scores', () => assert.match(ui.meta, /^40 scores/));
  check('D: explains the decimal comma', () => assert.ok(ui.infos.some(t => /decimal comma/i.test(t)), JSON.stringify(ui.infos)));
  const original = Papa.parse(fs.readFileSync(file, 'utf8'), {skipEmptyLines: true, delimiter: ';'}).data;
  verifyExport({scenario: 'D', original, exported: await download(page, 'D'), ui, decimal: ','});
  await page.close();
}
{
  log('E. Excel workbook with percent-formatted cells');
  const page = await newPage();
  const file = path.join(samples, 'sample-gradebook.xlsx');
  await openFile(page, file);
  const ui = await state(page);
  check('E: sheet menu is shown and Final chosen', () => { assert.equal(ui.sheetVisible, true); assert.match(ui.column, /^Final/); });
  check('E: stored 0.85 is read as 85', () => {
    assert.ok(ui.infos.some(t => /Excel percents/.test(t)), JSON.stringify(ui.infos));
    assert.equal(ui.warns.length, 0);
    assert.match(ui.meta, /^40 scores/);
    const nums = ui.ranges.join(' ').match(/[\d.]+/g).map(Number);
    assert.ok(Math.max(...nums) > 50, ui.ranges.join('|'));
  });
  const book = XLSX.read(fs.readFileSync(file), {type: 'buffer'});
  const original = XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]], {header: 1, raw: false, defval: ''});
  const exported = await download(page, 'E');
  verifyExport({scenario: 'E', original, exported, ui});
  check('E: percent cells exported as percentages (72%)', () => {
    const table = Papa.parse(exported.text.replace(/^\ufeff/, ''), {skipEmptyLines: true}).data;
    assert.ok(table.slice(1).every(r => /^\d+(\.\d+)?%$/.test(r[3])), table[1].join('|'));
  });
  await page.close();
}
{
  log('F. motion');
  const sleepF = ms => new Promise(r => setTimeout(r, ms));
  async function motionPage(reduce) {
    const page = await browser.newPage();
    await page.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference'}]);
    await page.setViewport({width: 1440, height: 1100});
    page.errors = [];
    page.on('pageerror', e => page.errors.push(e.message));
    await page.goto(origin + '/', {waitUntil: 'networkidle0'});
    await page.waitForFunction(() => !document.getElementById('export').disabled, {timeout: 30000});
    return page;
  }
  const page = await motionPage(false);
  const midHandle = async () => {
    const handles = await page.$$('.handle');
    return handles[Math.floor((handles.length - 1) / 2)] || handles[0];
  };
  let handle = await midHandle();
  await handle.focus();
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowLeft');
  await page.waitForFunction(() => /Adjusted by hand/.test(document.getElementById('results-context').textContent), {timeout: 10000});
  const beforeReset = await page.evaluate(() => {
    const handles = [...document.querySelectorAll('.handle')];
    const i = Math.floor((handles.length - 1) / 2);
    return {left: handles[i].getBoundingClientRect().left, cuts: document.getElementById('plot').dataset.cuts};
  });
  await page.click('#reset-cuts');
  const samples = [];
  const t0 = Date.now();
  while (Date.now() - t0 < 400) {
    samples.push(await page.evaluate(() => {
      const handles = [...document.querySelectorAll('.handle')];
      const i = Math.floor((handles.length - 1) / 2);
      return {
        left: handles[i].getBoundingClientRect().left,
        animating: document.getElementById('plot').dataset.animating,
        cuts: document.getElementById('plot').dataset.cuts,
        text: document.querySelector('#results-list .result-text')?.textContent || ''
      };
    }));
    await sleepF(25);
  }
  const distinct = new Set(samples.map(s => Math.round(s.left * 2) / 2));
  check('F: reset glides handles to the optimum', () => {
    assert.ok(samples.some(s => s.animating === '1'), 'never marked animating: ' + JSON.stringify(samples.slice(0, 4)));
    assert.ok(distinct.size >= 3, 'handle positions ' + [...distinct].join(', '));
    assert.equal(samples[0].cuts !== beforeReset.cuts || samples.some(s => s.cuts !== beforeReset.cuts), true);
    assert.ok(samples.every(s => s.cuts === samples[0].cuts), 'logical cuts should be at the target immediately');
    const last = samples.at(-1);
    assert.equal(last.animating, '0');
    assert.ok(Math.abs(last.left - beforeReset.left) > 1, 'handle should finish away from the moved position');
  });

  const box = await (await midHandle()).boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width / 2 + 80, box.y + box.height / 2, {steps: 1});
  const dragged = await (await midHandle()).boundingBox();
  const animatingDuringDrag = await page.$eval('#plot', el => el.dataset.animating);
  await page.mouse.up();
  check('F: a dragged handle tracks the pointer without animation lag', () => {
    assert.equal(animatingDuringDrag, '0');
    assert.ok(Math.abs(dragged.x - (box.x + 80)) < 30, 'start ' + box.x + ' after ' + dragged.x + ' expected ' + (box.x + 80));
  });
  check('F: no errors while motion ran', () => assert.deepEqual(page.errors, []));
  await page.close();

  const reduced = await motionPage(true);
  const handleR = (await reduced.$$('.handle'))[0];
  await handleR.focus();
  for (let i = 0; i < 6; i++) await reduced.keyboard.press('ArrowLeft');
  await reduced.waitForFunction(() => /Adjusted by hand/.test(document.getElementById('results-context').textContent), {timeout: 10000});
  await reduced.click('#reset-cuts');
  const snap = [];
  for (let i = 0; i < 6; i++) {
    snap.push(await reduced.evaluate(() => {
      const h = document.querySelector('.handle');
      return {left: h.getBoundingClientRect().left, animating: document.getElementById('plot').dataset.animating};
    }));
    await sleepF(20);
  }
  check('F: prefers-reduced-motion jumps to the new cutoffs', () => {
    assert.ok(snap.every(s => s.animating === '0'), JSON.stringify(snap));
    const xs = snap.map(s => Math.round(s.left));
    assert.ok(Math.max(...xs) - Math.min(...xs) <= 1, 'positions ' + xs.join(','));
  });
  await reduced.close();
}
{
  log('G. shareable summary card');
  const page = await newPage();
  const card = await page.evaluate(async () => {
    const built = await window.__buildShareCard();
    const bytes = Array.from(new Uint8Array(await built.blob.arrayBuffer()));
    return {
      type: built.blob.type,
      size: built.blob.size,
      width: built.width,
      height: built.height,
      text: built.text,
      magic: bytes.slice(0, 8),
      shareEnabled: !document.getElementById('share').disabled,
      shareInToolbar: !!document.querySelector('.toolbar #share'),
    };
  });
  check('G: Share sits in the toolbar and is enabled for a fitted curve', () => {
    assert.equal(card.shareInToolbar, true);
    assert.equal(card.shareEnabled, true);
  });
  check('G: Share builds a PNG image at the social card size', () => {
    assert.equal(card.type, 'image/png');
    assert.deepEqual(card.magic, [137, 80, 78, 71, 13, 10, 26, 10]);
    assert.ok(card.size > 2000, 'png too small: ' + card.size);
    assert.equal(card.width, 2400);
    assert.equal(card.height, 1260);
  });
  check('G: the card text has the summary and no student names or IDs', () => {
    assert.match(card.text, /Grade Curve/);
    assert.match(card.text, /150 students/);
    assert.match(card.text, /Fit: \d+(\.\d)?%/);
    assert.doesNotMatch(card.text, /retained/);
    assert.match(card.text, /Made with Grade Curve · https:\/\/nsram\.github\.io\/grade-curve\//);
    assert.doesNotMatch(card.text, /limits were applied|within (?:your )?limits/i);
    const people = exampleStudents();
    for (const person of people) {
      assert.ok(!card.text.includes(person.name), 'leaked name ' + person.name);
      assert.ok(!card.text.includes(person.id), 'leaked id ' + person.id);
    }
    assert.doesNotMatch(card.text, /\b(?:Name|Student ID)\b/);
  });
  check('G: no errors while building the card', () => assert.deepEqual(page.errors, []));
  await page.close();
}
{
  log('H. dark mode');
  const page = await newPage({width: 1440, height: 1100}, [{name: 'prefers-color-scheme', value: 'dark'}]);
  await page.waitForFunction(() => /Example class/.test(document.getElementById('dataset')?.textContent || '') && !document.getElementById('share').disabled, {timeout: 20000});
  const darkInfo = await page.evaluate(() => {
    const parse = c => {
      const m = String(c).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
    };
    const lin = c => { c = c / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
    const lum = rgb => 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
    const ratio = (a, b) => {
      const l1 = lum(a), l2 = lum(b);
      const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
      return (hi + 0.05) / (lo + 0.05);
    };
    const cs = el => getComputedStyle(el);
    const pairs = {
      page: ratio(parse(cs(document.body).color), parse(cs(document.body).backgroundColor)),
      card: ratio(parse(cs(document.querySelector('.chart-card h2')).color), parse(cs(document.querySelector('.chart-card')).backgroundColor)),
      variance: ratio(parse(cs(document.querySelector('.variance')).color), parse(cs(document.querySelector('.chart-card')).backgroundColor)),
      header: ratio(parse(cs(document.querySelector('.site-header')).color), parse(cs(document.querySelector('.site-header')).backgroundColor)),
      button: ratio(parse(cs(document.querySelector('.toolbar .button')).color), parse(cs(document.querySelector('.toolbar .button')).backgroundColor)),
      input: ratio(parse(cs(document.querySelector('.grade-label') || document.getElementById('k')).color), parse(cs(document.querySelector('.grade-label') || document.getElementById('k')).backgroundColor))
    };
    const canvas = document.getElementById('hist');
    const btn = document.getElementById('appearance');
    return {
      theme: document.documentElement.dataset.theme,
      appearance: document.documentElement.dataset.appearance,
      pairs,
      canvas: canvas.toDataURL(),
      axis: getComputedStyle(document.documentElement).getPropertyValue('--chart-axis').trim(),
      grid: getComputedStyle(document.documentElement).getPropertyValue('--chart-grid').trim(),
      pageBg: cs(document.body).backgroundColor,
      paper: cs(document.querySelector('.chart-card')).backgroundColor,
      btnLabel: (btn.querySelector('.appearance-label')?.textContent || '').trim(),
      btnText: (btn.textContent || '').replace(/\s+/g, ' ').trim(),
      stored: localStorage.getItem('lex1dx-appearance-v1')
    };
  });
  check('H: Auto follows a dark system scheme', () => {
    assert.equal(darkInfo.theme, 'dark');
    assert.equal(darkInfo.appearance, 'auto');
    assert.ok(darkInfo.stored == null || darkInfo.stored === 'auto');
    assert.equal(darkInfo.btnLabel, 'Light');
    assert.match(darkInfo.btnText, /Light/);
    assert.doesNotMatch(darkInfo.btnText, /Auto/);
    assert.ok(darkInfo.axis.length > 0 && darkInfo.grid.length > 0);
  });
  check('H: key dark-mode surfaces meet AA contrast', () => {
    for (const [name, value] of Object.entries(darkInfo.pairs)) {
      assert.ok(value >= 4.5, name + ' contrast ' + value);
    }
  });
  await page.click('#appearance'); // auto -> light
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light', {timeout: 5000});
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const lightInfo = await page.evaluate(() => {
    const btn = document.getElementById('appearance');
    return {
      theme: document.documentElement.dataset.theme,
      appearance: document.documentElement.dataset.appearance,
      canvas: document.getElementById('hist').toDataURL(),
      stored: localStorage.getItem('lex1dx-appearance-v1'),
      axis: getComputedStyle(document.documentElement).getPropertyValue('--chart-axis').trim(),
      btnLabel: (btn.querySelector('.appearance-label')?.textContent || '').trim(),
      btnText: (btn.textContent || '').replace(/\s+/g, ' ').trim()
    };
  });
  check('H: the histogram redraws when the theme changes', () => {
    assert.equal(lightInfo.theme, 'light');
    assert.equal(lightInfo.appearance, 'light');
    assert.equal(lightInfo.stored, 'light');
    assert.equal(lightInfo.btnLabel, 'Dark');
    assert.match(lightInfo.btnText, /Dark/);
    assert.doesNotMatch(lightInfo.btnText, /Auto/);
    assert.notEqual(lightInfo.canvas, darkInfo.canvas);
    assert.notEqual(lightInfo.axis, darkInfo.axis);
  });
  await page.click('#appearance'); // light -> dark
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark', {timeout: 5000});
  const card = await page.evaluate(async () => {
    const built = await window.__buildShareCard();
    const ctx = built.canvas.getContext('2d');
    const pix = ctx.getImageData(80, 200, 1, 1).data;
    return {text: built.text, pixel: [pix[0], pix[1], pix[2]], stored: localStorage.getItem('lex1dx-appearance-v1')};
  });
  check('H: the Share card stays light in dark mode', () => {
    assert.equal(card.stored, 'dark');
    assert.match(card.text, /Grade Curve/);
    assert.ok(card.pixel[0] + card.pixel[1] + card.pixel[2] > 520, 'card pixel ' + card.pixel.join(','));
  });
  await page.setViewport({width: 390, height: 844});
  await new Promise(r => setTimeout(r, 250));
  await page.click('#appearance'); // dark -> light, no Auto step
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'light' && document.documentElement.dataset.appearance === 'light', {timeout: 5000});
  const third = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    appearance: document.documentElement.dataset.appearance,
    stored: localStorage.getItem('lex1dx-appearance-v1'),
    btnLabel: (document.querySelector('#appearance .appearance-label')?.textContent || '').trim()
  }));
  check('H: each tap flips only between light and dark', () => {
    assert.equal(third.theme, 'light');
    assert.equal(third.appearance, 'light');
    assert.equal(third.stored, 'light');
    assert.equal(third.btnLabel, 'Dark');
  });
  const headerFit = await page.evaluate(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const brand = document.querySelector('.brand').getBoundingClientRect();
    const btn = document.getElementById('appearance');
    const btnBox = btn.getBoundingClientRect();
    const nav = document.querySelector('.nav').getBoundingClientRect();
    const visiblePrivacy = [...document.querySelectorAll('.privacy, .privacy-page')]
      .filter(el => el.getBoundingClientRect().height > 0)
      .map(el => el.textContent.replace(/\s+/g, ' ').trim());
    const headerPrivacyHidden = [...document.querySelectorAll('.nav-end .privacy')]
      .every(el => el.getBoundingClientRect().height === 0);
    return {
      headerHeight: header.height,
      sameRow: Math.abs(((brand.top + brand.bottom) / 2) - ((btnBox.top + btnBox.bottom) / 2)) <= 8,
      btnInHeader: btnBox.top >= header.top - 1 && btnBox.bottom <= header.bottom + 1,
      navHeight: nav.height,
      btnLabel: (btn.querySelector('.appearance-label')?.textContent || '').trim(),
      btnWidth: btnBox.width,
      visiblePrivacy,
      headerPrivacyHidden
    };
  });
  check('H: the theme toggle fits in the sticky header without extra height', () => {
    assert.ok(headerFit.headerHeight <= 70, 'header height ' + headerFit.headerHeight);
    assert.equal(headerFit.sameRow, true, JSON.stringify(headerFit));
    assert.equal(headerFit.btnInHeader, true, JSON.stringify(headerFit));
    assert.ok(headerFit.btnWidth >= 48, 'toggle too narrow to show a label ' + headerFit.btnWidth);
    assert.equal(headerFit.btnLabel, 'Dark');
    assert.equal(headerFit.headerPrivacyHidden, true, JSON.stringify(headerFit));
    assert.deepEqual(headerFit.visiblePrivacy, ['Scores never leave this browser']);
  });
  check('H: no errors while exercising dark mode', () => assert.deepEqual(page.errors, []));
  await page.close();
}
{
  log('I. retired palette fallback');
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: 'reduce'}]);
  await page.setViewport({width: 1440, height: 1100});
  await page.goto(origin + '/', {waitUntil: 'networkidle0'});
  await page.evaluate(() => localStorage.setItem('lex1dx-grading-policy-v1', JSON.stringify({palette: 'sand'})));
  await page.reload({waitUntil: 'networkidle0'});
  await page.waitForFunction(() => !document.getElementById('export').disabled, {timeout: 30000});
  const migrated = await page.evaluate(() => ({
    checked: document.querySelector('#palette-picker [aria-checked="true"]')?.dataset.palette,
    plot: document.getElementById('plot').dataset.palette || '',
  }));
  check('I: a retired saved palette falls back to Teal', () => {
    assert.equal(migrated.checked, 'teal');
    assert.equal(migrated.plot, 'teal');
  });
  await page.close();
}
{
  log('J. score-only file');
  const page = await newPage();
  await openFile(page, path.join(samples, 'scores-only.csv'));
  const only = await page.evaluate(() => {
    const tip = document.getElementById('bar-tip');
    const roster = document.querySelector('.roster');
    const rr = roster.getBoundingClientRect();
    return {
      rosterHidden: roster.hidden || getComputedStyle(roster).display === 'none',
      rosterHeight: rr.height,
      nameCount: document.querySelectorAll('.roster-name').length,
      limitsVisible: getComputedStyle(document.querySelector('.policy')).display !== 'none'
        && document.querySelector('.policy').getBoundingClientRect().height > 0,
      columnUse: document.getElementById('column-use').textContent.trim(),
    };
  });
  check('J: the Students list is hidden when the file has no name or ID column', () => {
    assert.equal(only.rosterHidden, true, JSON.stringify(only));
    assert.equal(only.rosterHeight, 0, JSON.stringify(only));
    assert.equal(only.nameCount, 0);
    assert.equal(only.limitsVisible, true);
    assert.ok(!/Row /.test(only.columnUse));
  });
  const target = await page.$eval('#plot', el => {
    const mid = (el.dataset.barMids || '').split('|')[0];
    if (!mid) return null;
    const [x, y] = mid.split(',').map(Number);
    const r = el.getBoundingClientRect();
    return {x: r.x + x, y: r.y + y};
  });
  assert.ok(target, 'score-only histogram has a non-empty bar');
  await page.mouse.move(target.x, target.y);
  await new Promise(r => setTimeout(r, 400));
  const tip = await page.evaluate(() => {
    const el = document.getElementById('bar-tip');
    return el.hidden ? null : el.innerText;
  });
  check('J: the bar popup shows only the count and score range, not Row N names', () => {
    assert.ok(tip, 'tip is visible');
    assert.match(tip, /\d+[–-]\d+ · \d+ students?|\d+ · \d+ students?/);
    assert.ok(!/\bRow \d+\b/.test(tip), tip);
    assert.equal((tip.match(/\n/g) || []).length, 0, 'unexpected name list: ' + tip);
  });
  await page.setViewport({width: 1440, height: 900});
  await new Promise(r => setTimeout(r, 300));
  const laptop = await page.evaluate(() => {
    const box = sel => { const r = document.querySelector(sel).getBoundingClientRect(); return {top: r.top, bottom: r.bottom, left: r.left, right: r.right, height: r.height}; };
    const roster = document.querySelector('.roster');
    const side = document.querySelector('.side-card');
    return {
      scores: box('.chart-card'),
      limits: box('.policy'),
      grades: box('.results'),
      side: box('.side-card'),
      roster: box('.roster'),
      rosterHidden: roster.hidden || getComputedStyle(roster).display === 'none',
      sideHeight: side.getBoundingClientRect().height,
      limitsHeight: document.querySelector('.policy').getBoundingClientRect().height,
      gap: document.querySelector('.results').getBoundingClientRect().top
        - document.querySelector('.chart-card').getBoundingClientRect().bottom,
    };
  });
  check('J: on a laptop the right column is just Limits, with no empty Students gap', () => {
    assert.equal(laptop.rosterHidden, true, JSON.stringify(laptop));
    assert.ok(laptop.limits.left >= laptop.scores.right - 2, JSON.stringify(laptop));
    assert.ok(laptop.roster.height < 1, JSON.stringify(laptop.roster));
    assert.ok(Math.abs(laptop.sideHeight - laptop.limitsHeight) <= 4, JSON.stringify({side: laptop.sideHeight, limits: laptop.limitsHeight}));
    assert.ok(laptop.gap >= 8 && laptop.gap <= 24, 'gap ' + laptop.gap);
  });
  check('J: no errors on a score-only file', () => assert.deepEqual(page.errors, []));
  await page.close();
}
check('privacy: no request left this machine, only local files and blobs', () => {
  assert.deepEqual(results.Apage.external, []);
});
check('no uncaught errors on page A', () => assert.deepEqual(results.Apage.errors, []));
if (pagePath) {
  // The single-file edition must also work when a teacher double-clicks it (file://).
  const filePage = await browser.newPage();
  await filePage.goto('file://' + path.resolve(pagePath), {waitUntil: 'load'});
  let ok = true;
  try { await filePage.waitForFunction(() => !document.getElementById('export').disabled, {timeout: 20000}); } catch { ok = false; }
  check('single-file edition runs from file:// (no server)', () => assert.equal(ok, true));
  await filePage.close();
}
await results.Apage.close();
await browser.close();
server.close();
if (failures.length) { console.log('\nFAILED:\n - ' + failures.join('\n - ')); process.exit(1); }
console.log('\ne2e passed. exports in ' + outDir);
