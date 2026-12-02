import assert from 'node:assert/strict';
import { Papa, XLSX } from './vendor.mjs';
import { buildGradebook, toCsv, downloadName, percentText, parseNumberText, detectDecimal, parseColumn,
  headerTier, looksLikeHeader, analyzeColumns, chooseScoreColumn, columnUseNote, percentColumns, importNotes, percentLabel, studentCount, resultLines,
  defaultLabels, PRESETS, presetRows, presetRowsInUnits, percentBoundsToCounts, matchPreset, resizeRows,
  normalizePresetName, sanitizePolicyRows, parseSavedPreset, parseSavedPresets, findSavedPresetByName,
  upsertSavedPreset, deleteSavedPreset, applyPreset, policyRowsEqual, isBuiltinPresetKey, isSavedPresetKey,
  pickPersonColumns, hasPersonColumns, studentLabel, lastNameParts, lastNameFromText, labelLastNames, lastToken, rosterDisplayName, rosterByGrade, sortByScoreHighToLow, varianceRetained, minPercentForOne, clearLimitBounds,
  exampleScores, exampleStudents, exampleGradebook, EXAMPLE_GIVEN, EXAMPLE_FAMILY, joinBarNames, nearPopText, NEAR_POP_CAP,
  GRADE_RAMP, VIRIDIS_SPECTRUM, VIRIDIS_SPECTRUM_DARK, TABLEAU_SPECTRUM, TABLEAU_SPECTRUM_DARK,
  RDBU_SPECTRUM, RDBU_SPECTRUM_DARK,
  DARK_SURFACE, gradePalette, contrastRatio, relativeLuminance,
  DEFAULT_PALETTE, PALETTE_IDS, PALETTE_ROWS, resolvePalette } from '../web/lib.js';

// Step 1: gradebook export keeps every column and row order and appends a grade column.
{
  const rows = [
    ['Name', 'Student ID', 'Section', 'Final'],
    ['Smith, Jane', '1001', 'A', '88'],
    ['Lee, Bo', '1002', 'B', 'absent'],
    ['Núñez, Ana', '1003', 'A', '-5'],
    ['=cmd', '1004', 'B', '71'],
  ];
  const records = [{row: 2, score: 88}, {row: 4, score: -5}, {row: 5, score: 71}];
  const table = buildGradebook({rows, hasHeader: true, records, gradeFor: s => s >= 80 ? 'A' : s >= 0 ? 'C' : 'F'});
  assert.deepEqual(table[0], ['Name', 'Student ID', 'Section', 'Final', 'Grade']);
  assert.deepEqual(table.map(r => r[0]), ['Name', 'Smith, Jane', 'Lee, Bo', 'Núñez, Ana', '=cmd']);
  assert.deepEqual(table.map(r => r[4]), ['Grade', 'A', '', 'F', 'C']);
  const csv = toCsv(Papa, table);
  assert.ok(csv.startsWith('\ufeff'));
  const back = Papa.parse(csv.slice(1), {skipEmptyLines: true}).data;
  assert.equal(back.length, 5);
  assert.equal(back[1][0], 'Smith, Jane');
  assert.equal(back[3][3], '-5', 'plain negative numbers are not escaped');
  assert.equal(back[4][0], "'=cmd", 'formula-like text is escaped');
  // existing Grade column is not overwritten
  const clash = buildGradebook({rows: [['Name', 'Grade'], ['x', 'B']], hasHeader: true, records: [], gradeFor: () => 'A'});
  assert.deepEqual(clash[0], ['Name', 'Grade', 'Grade (Grade Curve)']);
  // headerless sheets get generated headers and keep all data rows
  const bare = buildGradebook({rows: [[70], [90, 'x']], hasHeader: false, records: [{row: 1, score: 70}, {row: 2, score: 90}], gradeFor: s => s > 80 ? 'A' : 'C'});
  assert.deepEqual(bare, [['Column 1', 'Column 2', 'Grade'], [70, '', 'C'], [90, 'x', 'A']]);
  // Excel percent cells go back out as percentages
  const pct = buildGradebook({rows: [['Final'], [0.85], [0.295]], hasHeader: true, records: [], gradeFor: () => '', percentCols: [0]});
  assert.deepEqual(pct.map(r => r[0]), ['Final', '85%', '29.5%']);
  assert.equal(percentText(0.29), '29%');
  assert.equal(downloadName('Section 2 final.xlsx'), 'Section 2 final-graded.csv');
  assert.equal(downloadName(''), 'grades.csv');
}

// Step 2: number parsing.
{
  const v = (t, d) => parseNumberText(t, d)?.value;
  assert.equal(v('85'), 85);
  assert.deepEqual(parseNumberText('85%'), {value: 85, percent: true});
  assert.equal(v(' 85.5 % '), 85.5);
  assert.equal(v('1,234.5'), 1234.5);
  assert.equal(v('1.234,5', ','), 1234.5);
  assert.equal(v('85,5', ','), 85.5);
  assert.equal(v('1 234,5', ','), 1234.5);
  assert.equal(v('1\u202f234,5', ','), 1234.5);
  assert.equal(v("1'234.5"), 1234.5);
  assert.equal(v('\u221212'), -12);
  assert.equal(v('1e3'), 1000);
  for (const bad of ['N/A', 'absent', '', '1,2,3', '85,5', '1,23', '12/05/2026', 'TRUE', '--', '%', '1.2.3']) assert.equal(parseNumberText(bad, '.'), null, bad);
  assert.equal(parseNumberText('1.234.567', '.'), null);
  assert.equal(v('1.234.567', ','), 1234567);
  assert.equal(detectDecimal(['85,5', '90,25']), ',');
  assert.equal(detectDecimal(['1,234.5', '88']), '.');
  assert.equal(detectDecimal(['1.234,5']), ',');
  assert.equal(detectDecimal(['1,234', '2,500']), '.', 'lone groups follow the default locale');
  assert.equal(detectDecimal(['1,234', '2,500'], ','), ',', 'lone groups follow a decimal-comma locale');
  assert.equal(detectDecimal(['1,234,567', '88']), '.');
  assert.equal(detectDecimal(['1.234.567']), ',');
  assert.equal(detectDecimal(['88', '90.5']), '.');
}
// Step 2: column parsing.
{
  const text = ['Name,Final', 'A,85%', 'B,90', 'C,', 'D,N/A', 'E,"1,000"'].map(l => l.split(',')).flatMap(c => [c]);
  const rows = [['Name', 'Final'], ['A', '85%'], ['B', '90'], ['C', ''], ['D', 'N/A'], ['E', '1,000']];
  const p = parseColumn(rows, {col: 1, hasHeader: true});
  assert.deepEqual(p.records, [{row: 2, score: 85}, {row: 3, score: 90}, {row: 6, score: 1000}]);
  assert.equal(p.blank, 1);
  assert.equal(p.invalid, 1);
  assert.deepEqual(p.badRows, [5]);
  assert.equal(p.percentSigns, 1);
  // European export
  const eu = parseColumn([['x'], ['85,5'], ['90,25'], ['1.000,5']], {col: 0, hasHeader: true});
  assert.deepEqual(eu.records.map(r => r.score), [85.5, 90.25, 1000.5]);
  assert.equal(eu.decimal, ',');
  // Excel percent cells: stored 0.85 means 85, with floating point noise removed
  const pc = parseColumn([['Final'], [0.85], [0.29], [0.9]], {col: 0, hasHeader: true, percentFormat: true});
  assert.deepEqual(pc.records.map(r => r.score), [85, 29, 90]);
  assert.equal(pc.excelPercent, 3);
  assert.equal(pc.fractionLike, false);
  // 0-1 fractions: warn, and scale only on request
  const fr = [['Final'], [0.85], [0.29], [0.9]];
  const raw = parseColumn(fr, {col: 0, hasHeader: true});
  assert.equal(raw.fractionLike, true);
  assert.deepEqual(raw.records.map(r => r.score), [0.85, 0.29, 0.9]);
  assert.ok(importNotes(raw, {columnName: 'Final'}).some(n => n.kind === 'warn' && /0 to 1/.test(n.text)));
  const scaled = parseColumn(fr, {col: 0, hasHeader: true, fractionToPercent: true});
  assert.deepEqual(scaled.records.map(r => r.score), [85, 29, 90]);
  assert.ok(!importNotes(scaled, {columnName: 'Final'}).some(n => n.kind === 'warn'));
  // ordinary scores never trigger the fraction warning; neither do 0/1 pass-fail flags
  assert.equal(parseColumn([['s'], [1], [0.5], [70]], {col: 0, hasHeader: true}).fractionLike, false);
  assert.equal(parseColumn([['s'], [1], [0], [1]], {col: 0, hasHeader: true}).fractionLike, false);
  // dates, booleans and NaN are rejected
  const odd = parseColumn([['s'], [new Date(0)], [true], [NaN], [50]], {col: 0, hasHeader: true});
  assert.equal(odd.records.length, 1);
  assert.equal(odd.invalid, 3);
}
// Step 2: header and column detection.
{
  assert.equal(headerTier('Student ID'), 0);
  assert.equal(headerTier('Section'), 0);
  assert.equal(headerTier('Name'), 0);
  for (const h of ['Score', 'Total Points', 'Total', 'Final Score', 'Percent', 'Percentage', 'Grade %', 'Grade%', 'final_percent', 'Marks', 'Mark', 'Exam Score', 'Midterm Score', 'Exam Marks']) assert.equal(headerTier(h), 1, h);
  for (const h of ['Final', 'Final Exam', 'Exam', 'Final Grade', 'Overall', 'Finals', 'Exams', 'Midterm', 'Midterms', 'Midterm Exam']) assert.equal(headerTier(h), 2, h);
  assert.equal(headerTier('Quiz Total (out of 20)'), 3);
  assert.equal(looksLikeHeader(['Name', 'Final']), true);
  assert.equal(looksLikeHeader([85, 90]), false);
  assert.equal(looksLikeHeader(['85%', '1,5']), false);
  const gradebook = [['Name', 'Student ID', 'Section', 'Final'], ['A', '1001', 'A', '85'], ['B', '1002', 'B', '70'], ['C', '1003', 'A', '92']];
  const cols = analyzeColumns(gradebook, {hasHeader: true});
  assert.equal(cols[1].idLike, true);
  const pick = chooseScoreColumn(cols);
  assert.equal(pick.index, 3);
  assert.equal(pick.ambiguous, false);
  const twoTotals = [['Name', 'Final', 'Total Points'], ['A', '80', '85'], ['B', '70', '75']];
  const tie = chooseScoreColumn(analyzeColumns(twoTotals, {hasHeader: true}));
  assert.equal(tie.index, 2, 'tier 1 beats tier 2');
  assert.equal(tie.ambiguous, false);
  const both = chooseScoreColumn(analyzeColumns([['Name', 'Score', 'Total'], ['A', '1', '2'], ['B', '3', '4']], {hasHeader: true}));
  assert.equal(both.ambiguous, true);
  assert.match(both.message, /Several score columns/);
  assert.match(both.message, /"Score", "Total"/);
  const unnamed = chooseScoreColumn(analyzeColumns([['Name', 'Quiz 1', 'Quiz 2'], ['A', '1', '2'], ['B', '3', '4']], {hasHeader: true}));
  assert.equal(unnamed.index, 2);
  assert.equal(unnamed.ambiguous, true);
  const lone = chooseScoreColumn(analyzeColumns([[55], [60], [75]], {hasHeader: false}));
  assert.deepEqual([lone.index, lone.ambiguous], [0, false]);
  // text columns are never chosen
  const letters = chooseScoreColumn(analyzeColumns([['Name', 'Grade', 'Total'], ['A', 'B+', '85'], ['B', 'C', '70']], {hasHeader: true}));
  assert.equal(letters.index, 2);
  // letter-grade "Final Grade" must not beat a numeric Midterm / Homework column
  const letterFinal = chooseScoreColumn(analyzeColumns([
    ['Name', 'Final Grade', 'Midterm', 'Homework'],
    ['A', 'A', '88', '12'],
    ['B', 'B+', '71', '11'],
    ['C', 'C', '64', '9']
  ], {hasHeader: true}));
  assert.equal(letterFinal.index, 2);
  const midtermScore = chooseScoreColumn(analyzeColumns([
    ['Name', 'Homework', 'Midterm Score'],
    ['A', '12', '88'],
    ['B', '11', '71']
  ], {hasHeader: true}));
  assert.equal(midtermScore.index, 2);
  const rows = [['Student', 'Final'], ['A', '88'], ['B', '71']];
  assert.equal(columnUseNote({rows, hasHeader: true, scoreCol: 1, nameCols: [0], columnCount: 2}),
    'Columns: Name = "Student", Score = "Final"');
  assert.equal(columnUseNote({rows: [['Name', 'Student ID', 'Final'], ['A', '1', '88']], hasHeader: true, scoreCol: 2, nameCols: [], columnCount: 3}),
    'Columns: Name: none, Score = "Final"');
  assert.equal(columnUseNote({rows: [['Final'], ['88'], ['71']], hasHeader: true, scoreCol: 0, nameCols: [], columnCount: 1}),
    'Columns: Score = "Final" (only column)');
  assert.equal(columnUseNote({rows: [['First', 'Last', 'Score'], ['A', 'B', '88']], hasHeader: true, scoreCol: 2, nameCols: [0, 1], columnCount: 3}),
    'Columns: Name = "First" + "Last", Score = "Score"');
  assert.equal(columnUseNote({rows: [[88], [71]], hasHeader: false, scoreCol: 0, nameCols: [], columnCount: 1}),
    'Columns: Score = "Column 1" (only column)');
}
// Step 2: Excel percent-formatted cells are detected from a real workbook.
{
  const sheet = XLSX.utils.aoa_to_sheet([['Name', 'Final', 'Raw'], ['A', 0.85, 85], ['B', 0.7, 70]]);
  sheet.B2.z = sheet.B3.z = '0%';
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, 'S');
  const bytes = XLSX.write(book, {type: 'array', bookType: 'xlsx', cellStyles: true});
  const read = XLSX.read(bytes, {type: 'array', cellDates: true});
  const loaded = read.Sheets.S;
  assert.deepEqual(percentColumns(loaded, XLSX), [1]);
  const rows = XLSX.utils.sheet_to_json(loaded, {header: 1, raw: true, defval: null, blankrows: true, range: 0});
  const p = parseColumn(rows, {col: 1, hasHeader: true, percentFormat: true});
  assert.deepEqual(p.records, [{row: 2, score: 85}, {row: 3, score: 70}]);
}

// Step 3: plain-language lines.
{
  assert.equal(percentLabel(12), '12');
  assert.equal(percentLabel(20.6667), '20.7');
  assert.equal(percentLabel(15.3333), '15.3');
  assert.equal(percentLabel(100), '100');
  assert.equal(percentLabel(0.001), '<0.1');
  assert.equal(studentCount(1), '1 student');
  assert.equal(studentCount(18), '18 students');
  const lines = resultLines({labels: ['F', 'D', 'A'], total: 150, format: String,
    bins: [{count: 18, min: 49, max: 57}, {count: 1, min: 60, max: 60}, {count: 131, min: 61, max: 98}],
    outside: j => j === 1});
  assert.deepEqual(lines.map(l => l.label), ['A', 'D', 'F'], 'highest grade first');
  assert.equal(lines[2].text, '18 students (12%) scored 49 to 57.');
  assert.equal(lines[1].text, '1 student (0.7%) scored 60.');
  assert.equal(lines[1].outside, true);
  assert.equal(lines[0].outside, false);
}

// Step 4: changing the number of grades keeps the limits; presets.
{
  const letter = presetRows('letter');
  const sum = (rows, key) => rows.reduce((x, r) => x + Number(r[key]), 0);
  assert.equal(matchPreset(letter), 'letter');
  assert.equal(matchPreset(presetRows('passfail')), 'passfail');
  assert.equal(matchPreset([{label: 'F', min: '0', max: '100'}]), '');
  for (const key of Object.keys(PRESETS)) {
    const rows = presetRows(key);
    assert.ok(sum(rows, 'min') <= 100 && sum(rows, 'max') >= 100, key + ' quotas are workable');
    assert.equal(new Set(rows.map(r => r.label)).size, rows.length);
  }
  assert.equal(presetRows('plusminus').length, 12);
  assert.deepEqual(defaultLabels(5), ['F', 'D', 'C', 'B', 'A']);
  assert.deepEqual(defaultLabels(12), PRESETS.plusminus.labels);
  // same count: untouched copy
  assert.deepEqual(resizeRows(letter, 5), letter);
  // 5 -> 4 and 5 -> 7 and 5 -> 12 keep real bounds, stay workable, and are never reset to 0-100
  for (const k of [2, 3, 4, 6, 7, 10, 12, 15]) {
    const out = resizeRows(letter, k, {units: 'percent'});
    assert.equal(out.length, k);
    assert.equal(new Set(out.map(r => r.label)).size, k, 'distinct labels for ' + k);
    assert.ok(sum(out, 'min') <= 100 + 1e-9, 'mins fit at k=' + k + ': ' + sum(out, 'min'));
    assert.ok(sum(out, 'max') >= 100 - 1e-9, 'maxes cover at k=' + k + ': ' + sum(out, 'max'));
    assert.ok(out.every(r => Number(r.min) >= 0 && Number(r.max) <= 100 && Number(r.min) <= Number(r.max)));
    if (k >= 3) assert.ok(out.some(r => r.min !== '0' || r.max !== '100'), 'bounds preserved at k=' + k);
    if (k >= 3) assert.ok(out.every(r => Number(r.max) < 100), 'no grade left unlimited at k=' + k);
  }
  assert.deepEqual(resizeRows(letter, 4).map(r => r.label), defaultLabels(4));
  // the teacher's order of magnitude survives: the middle grades keep the biggest limits
  const four = resizeRows(letter, 4);
  assert.ok(Number(four[1].max) > Number(four[0].max) && Number(four[2].max) >= Number(four[3].max));
  // 12 -> 5 collapses sensibly and 12 -> 12 is a no-op
  const pm = presetRows('plusminus');
  const five = resizeRows(pm, 5);
  assert.ok(sum(five, 'min') <= 100 && sum(five, 'max') >= 100);
  assert.ok(five.every(r => Number(r.max) < 100));
  assert.deepEqual(resizeRows(pm, 12), pm);
  // one grade must hold everyone; growing from one grade starts unconstrained
  assert.deepEqual(resizeRows(letter, 1), [{label: 'A', min: '0', max: '100'}]);
  const grown = resizeRows([{label: 'A', min: '0', max: '100'}], 3);
  assert.equal(grown.length, 3);
  assert.ok(grown.every(r => r.min === '0' && r.max === '100'), 'unconstrained stays unconstrained');
  // custom labels survive a shrink where they can
  const custom = [{label: 'Low', min: '5', max: '30'}, {label: 'Mid', min: '30', max: '60'}, {label: 'High', min: '10', max: '50'}];
  assert.deepEqual(resizeRows(custom, 2).map(r => r.label), ['Low', 'High']);
  const regrown = resizeRows(custom, 4).map(r => r.label);
  assert.equal(new Set(regrown).size, 4);
  // counts: bounds scale in students, minimums stay at least 1
  const counts = [{label: 'F', min: '2', max: '8'}, {label: 'D', min: '4', max: '9'}, {label: 'C', min: '8', max: '14'}, {label: 'B', min: '6', max: '12'}, {label: 'A', min: '3', max: '9'}];
  const c8 = resizeRows(counts, 8, {units: 'count', n: 40});
  assert.equal(c8.length, 8);
  assert.ok(c8.every(r => Number.isInteger(Number(r.min)) && Number.isInteger(Number(r.max)) && Number(r.min) >= 1 && Number(r.max) <= 40));
  assert.ok(sum(c8, 'min') <= 40 && sum(c8, 'max') >= 40);
  // junk bounds fall back to unconstrained instead of NaN
  const junk = resizeRows([{label: 'A', min: '', max: ''}, {label: 'B', min: 'x', max: '9'}], 3);
  assert.ok(junk.every(r => r.min !== 'NaN' && r.max !== 'NaN'));
}

// Saved presets: validate, upsert, overwrite, delete; match and apply.
{
  assert.equal(normalizePresetName('  Mid  term  '), 'Mid term');
  assert.equal(normalizePresetName('   '), '');
  assert.equal(normalizePresetName('x'.repeat(50)).length, 40);
  assert.ok(sanitizePolicyRows([{label: 'A', min: '10', max: '20'}]));
  assert.equal(sanitizePolicyRows([]), null);
  assert.equal(sanitizePolicyRows([{label: '', min: '1', max: '2'}]), null);
  assert.equal(sanitizePolicyRows([{label: 'A', min: '1', max: '2'}, {label: 'A', min: '3', max: '4'}]), null);
  assert.equal(sanitizePolicyRows([{label: 'A', min: 'x', max: '2'}]), null);
  assert.deepEqual(parseSavedPresets('nope'), []);
  assert.deepEqual(parseSavedPresets([{name: '', rows: presetRows('letter')}]), []);
  const mid = {name: ' Midterm ', units: 'percent', rows: [{label: 'A hon', min: '12', max: '23'}, {label: 'B', min: '24', max: '34'}]};
  const parsed = parseSavedPresets([mid, mid, {name: 'Junk'}, {id: 'letter', name: 'Nope', rows: presetRows('letter')}]);
  assert.equal(parsed.length, 2, JSON.stringify(parsed));
  assert.equal(parsed[0].name, 'Midterm');
  assert.equal(parsed[1].name, 'Nope');
  assert.ok(parsed.every(p => isSavedPresetKey(p.id) && !isBuiltinPresetKey(p.id)));
  const created = upsertSavedPreset([], {name: ' Midterm ', rows: mid.rows, units: 'percent'});
  assert.equal(created.overwritten, false);
  assert.ok(created.id.startsWith('saved:'));
  const again = upsertSavedPreset(created.saved, {name: 'midterm', rows: [{label: 'A+', min: '10', max: '20'}], units: 'count'});
  assert.equal(again.overwritten, true);
  assert.equal(again.id, created.id);
  assert.equal(again.saved.length, 1);
  assert.equal(again.saved[0].name, 'midterm');
  assert.equal(again.saved[0].units, 'count');
  assert.equal(again.saved[0].rows[0].label, 'A+');
  assert.ok(findSavedPresetByName(again.saved, 'MIDTERM'));
  const refused = deleteSavedPreset(again.saved, 'letter');
  assert.equal(refused.error, 'builtin');
  assert.equal(refused.saved.length, 1);
  const gone = deleteSavedPreset(again.saved, again.id);
  assert.equal(gone.saved.length, 0);
  const letter = presetRows('letter');
  const savedCopy = upsertSavedPreset([], {name: 'My letter', rows: letter, units: 'percent'}).saved;
  assert.equal(matchPreset(letter), 'letter', 'built-ins win over a saved copy');
  assert.equal(matchPreset(letter, savedCopy), 'letter');
  const customRows = [{label: 'A hon', min: '12', max: '23'}, {label: 'B', min: '24', max: '34'}];
  const saved = upsertSavedPreset([], {name: 'Midterm', rows: customRows, units: 'percent'});
  assert.equal(matchPreset(customRows, saved.saved, 'percent'), saved.id);
  assert.equal(matchPreset(customRows, saved.saved, 'count'), '');
  const applied = applyPreset(saved.id, saved.saved);
  assert.equal(applied.units, 'percent');
  assert.ok(policyRowsEqual(applied.rows, customRows));
  assert.equal(applyPreset('letter').units, 'count');
  assert.ok(policyRowsEqual(applyPreset('letter').rows, letter), 'without n, count defaults still carry percent bounds');
  const letterCounts = applyPreset('letter', [], {n: 150});
  assert.equal(letterCounts.units, 'count');
  assert.ok(policyRowsEqual(letterCounts.rows, presetRowsInUnits('letter', 'count', 150)));
  assert.notEqual(letterCounts.rows[0].min, letter[0].min);
  assert.equal(matchPreset(letterCounts.rows, [], 'count', 150), 'letter');
  assert.equal(matchPreset(letter, [], 'percent'), 'letter');
  const f = percentBoundsToCounts(5, 13, 150);
  assert.equal(f.min, String(Math.max(1, Math.ceil(150 * 5 / 100))));
  assert.equal(f.max, String(Math.floor(150 * 13 / 100)));
  assert.equal(applyPreset('saved:missing', saved.saved), null);
  assert.equal(upsertSavedPreset([], {name: '  ', rows: customRows}).error, 'name');
}

// Step 5: people columns and students nearest each cut.
{
  const gb = [['Name', 'Student ID', 'Section', 'Final'], ['Khan, Aisha', '1001', 'A', '88'], ['', '1002', 'B', '89'], [null, null, 'B', '90']];
  const cols = pickPersonColumns(gb, true, 3);
  assert.deepEqual(cols, {nameCols: [0], idCol: 1});
  assert.equal(studentLabel(gb[1], cols), 'Khan, Aisha');
  assert.equal(studentLabel(gb[2], cols), 'ID 1002', 'falls back to the ID when the name is blank');
  assert.equal(studentLabel(gb[3], cols), '');
  assert.deepEqual(pickPersonColumns([['First Name', 'Last Name', 'ID', 'Total']], true, 3), {nameCols: [0, 1], idCol: 2});
  assert.equal(studentLabel(['Ana', 'Núñez', '7', 90], {nameCols: [0, 1], idCol: 2}), 'Ana Núñez');
  assert.deepEqual(lastNameParts(gb[1], cols), {last: 'Khan', initial: 'A', fallback: 'ID 1001'});
  assert.deepEqual(lastNameFromText('Mei Tan'), {last: 'Tan', initial: 'M', fallback: ''});
  assert.deepEqual(lastNameFromText('Khan, Aisha'), {last: 'Khan', initial: 'A', fallback: ''});
  assert.deepEqual(lastNameParts(['Ana', 'Núñez', '7', 90], {nameCols: [0, 1], idCol: 2}), {last: 'Núñez', initial: 'A', fallback: 'ID 7'});
  assert.deepEqual(lastNameParts(['', '1002', 'B', '89'], cols), {last: '', initial: '', fallback: 'ID 1002'});
  assert.deepEqual(labelLastNames([
    {last: 'Tan', initial: 'M', fallback: ''},
    {last: 'Tan', initial: 'J', fallback: ''},
    {last: 'Ng', initial: 'A', fallback: ''}
  ]), ['Tan, M', 'Tan, J', 'Ng']);
  assert.deepEqual(labelLastNames([
    {last: 'Tan', initial: '', fallback: ''},
    {last: 'Tan', initial: '', fallback: ''}
  ]), ['Tan', 'Tan (2)']);
  assert.deepEqual(labelLastNames([
    {last: 'Tan', initial: 'A', fallback: ''},
    {last: 'Tan', initial: 'A', fallback: ''}
  ]), ['Tan, A', 'Tan, A (2)']);
  assert.deepEqual(pickPersonColumns([['Surname', 'Mark']], true, 1), {nameCols: [0], idCol: -1});
  assert.deepEqual(pickPersonColumns([['Student', 'Mark']], true, 1), {nameCols: [0], idCol: -1});
  assert.deepEqual(pickPersonColumns([['Score']], false, 0), {nameCols: [], idCol: -1});
  assert.deepEqual(pickPersonColumns([['Student ID', 'Final']], true, 1), {nameCols: [], idCol: 0});
  assert.equal(hasPersonColumns(pickPersonColumns(gb, true, 3)), true);
  assert.equal(hasPersonColumns(pickPersonColumns([['Student ID', 'Final']], true, 1)), true);
  assert.equal(hasPersonColumns(pickPersonColumns([['Score']], true, 0)), false);
  assert.equal(hasPersonColumns(pickPersonColumns([['Score']], false, 0)), false);
  assert.equal(hasPersonColumns({nameCols: [], idCol: -1}), false);
  assert.equal(studentLabel(['', '', '88'], {nameCols: [], idCol: -1}), '');
  assert.equal(lastToken('Mei Tan'), 'Tan');
  assert.equal(lastToken('Khan, Aisha'), 'Aisha');
  assert.equal(lastToken('Ana'), 'Ana');
  assert.equal(lastToken(''), '');
  assert.equal(rosterDisplayName({who: 'Mei Tan'}), 'Tan');
  assert.equal(rosterDisplayName({who: 'ID 1001'}), '1001');
  assert.equal(rosterDisplayName({who: 'Row 3'}), '');
  assert.equal(rosterDisplayName({who: '', nameFallback: 'ID 7'}), '7');
  const records = [
    {row: 1, score: 70, who: 'Ann Cole'},
    {row: 2, score: 95, who: 'Zed Ames'},
    {row: 3, score: 90, who: 'Bob Young'},
    {row: 4, score: 80, who: 'Cy West'},
    {row: 5, score: 80, who: 'ID 22'},
  ];
  assert.deepEqual(sortByScoreHighToLow(records).map(r => r.score), [95, 90, 80, 80, 70]);
  const groups = rosterByGrade({
    values: [70, 80, 90, 95], cuts: [0, 2, 4], labels: ['B', 'A'], records
  });
  assert.deepEqual(groups.map(g => g.label), ['B', 'A']);
  assert.deepEqual(groups[0].names, ['West', '22', 'Cole']);
  assert.deepEqual(groups[1].names, ['Ames', 'Young']);
  assert.deepEqual(rosterByGrade({values: [70], cuts: null, labels: ['A'], records: []}), []);
}

// resultLines order and % variance
{
  const bins = [{count: 18, min: 49, max: 57}, {count: 1, min: 60, max: 60}, {count: 131, min: 61, max: 98}];
  const high = resultLines({labels: ['F', 'D', 'A'], bins, total: 150, format: String, highFirst: true});
  const low = resultLines({labels: ['F', 'D', 'A'], bins, total: 150, format: String, highFirst: false});
  assert.deepEqual(high.map(l => l.label), ['A', 'D', 'F']);
  assert.deepEqual(high.map(l => l.index), [2, 1, 0]);
  assert.deepEqual(low.map(l => l.label), ['F', 'D', 'A']);
  assert.deepEqual(low.map(l => l.index), [0, 1, 2]);
  assert.equal(high[2].text, low[0].text);
  assert.equal(varianceRetained(4.54, 100), 95.46);
  assert.equal(varianceRetained(0, 100), 100);
  assert.equal(varianceRetained(0, 0), null);
  const lower = (p, n) => Math.max(1, Math.ceil(n * Math.round(p * 10000) / 1000000));
  const upper = (p, n) => Math.floor(n * Math.round(p * 10000) / 1000000);
  for (const n of [1, 2, 3, 7, 15, 25, 38, 40, 99, 100, 150, 301, 1000, 49999, 50000]) {
    assert.equal(lower(minPercentForOne(n), n), 1, 'min percent for n=' + n);
    assert.equal(upper(100, n), n, 'max 100% for n=' + n);
  }
  assert.deepEqual(clearLimitBounds({units: 'count', n: 38}), {min: '1', max: '38'});
  assert.deepEqual(clearLimitBounds({units: 'percent', n: 38}), {min: String(minPercentForOne(38)), max: '100'});
}


// Built-in Example class: same 150 scores, fictional names and IDs.
{
  const scores = exampleScores();
  const groups = [[53, 18, 4], [64, 24, 5], [73, 24, 5], [83, 47, 5], [93, 37, 5]];
  const expected = groups.flatMap(([center, count, spread]) =>
    Array.from({length: count}, (_, i) => center + (i * 7 % (2 * spread + 1)) - spread));
  assert.equal(scores.length, 150);
  assert.deepEqual(scores, expected);
  const people = exampleStudents();
  assert.equal(people.length, 150);
  assert.equal(new Set(people.map(p => p.name)).size, 150);
  assert.equal(new Set(people.map(p => p.id)).size, 150);
  assert.deepEqual(people.map(p => p.id), Array.from({length: 150}, (_, i) => String(1001 + i)));
  assert.ok(people.every(p => /^[A-Za-z]+ [A-Za-z]+$/.test(p.name)), 'Name is "First Last"');
  const firsts = people.map(p => p.name.split(' ')[0]);
  const lasts = people.map(p => p.name.split(' ')[1]);
  assert.equal(EXAMPLE_GIVEN.length, 150);
  assert.equal(EXAMPLE_FAMILY.length, 150);
  assert.deepEqual(firsts, EXAMPLE_GIVEN);
  assert.deepEqual(lasts, EXAMPLE_FAMILY);
  assert.equal(new Set(firsts.map(n => n.toLowerCase())).size, 150, 'every first name is unique');
  assert.equal(new Set(lasts.map(n => n.toLowerCase())).size, 150, 'every last name is unique');
  assert.ok(firsts.every(n => n.length >= 3 && n.length <= 6), 'first names are short');
  assert.ok(lasts.every(n => n.length >= 3 && n.length <= 7), 'last names are short');
  const book = exampleGradebook();
  assert.deepEqual(book.rows[0], ['Name', 'Student ID', 'Score']);
  assert.equal(book.rows.length, 151);
  assert.equal(book.records.length, 150);
  assert.deepEqual(book.records.map(r => r.score), scores);
  assert.equal(book.records[0].row, 2);
  assert.equal(book.records[0].who, people[0].name);
}


// Bar popups join students with a middle dot so "Last, First" names stay intact.
{
  assert.equal(joinBarNames(['Khan, Aisha', 'Rocha, Bao']), 'Khan, Aisha · Rocha, Bao');
  assert.equal(joinBarNames(['Ada Lori']), 'Ada Lori');
  assert.deepEqual(joinBarNames(['Khan, Aisha', 'Rocha, Bao', 'Martin, Bruno']).split(' · '),
    ['Khan, Aisha', 'Rocha, Bao', 'Martin, Bruno']);
  const many = Array.from({length: 27}, (_, i) => 'Name ' + (i + 1));
  const joined = joinBarNames(many);
  assert.equal(joined, nearPopText(many));
  assert.equal(NEAR_POP_CAP, 25);
  assert.ok(joined.startsWith('Name 1 · Name 2'));
  assert.ok(joined.endsWith('Name 25 … and 2 more'));
  assert.ok(!/\+\d+ more/.test(joined));
  assert.equal(joinBarNames(many.slice(0, 25)), many.slice(0, 25).join(' · '));
  assert.equal(joinBarNames([]), '');
  assert.equal(nearPopText(many, 3), 'Name 1 · Name 2 · Name 3 … and 24 more');
}


// Grade colors: teal shades are the default (top darkest, bottom lightest); other palettes work too.
{
  assert.equal(DEFAULT_PALETTE, 'teal');
  assert.deepEqual(PALETTE_IDS, ['blue', 'teal', 'gray', 'viridis', 'tableau', 'rdbu']);
  assert.equal(resolvePalette('nope').id, 'teal');
  for (const retired of ['indigo', 'sage', 'sand', 'grade']) assert.equal(resolvePalette(retired).id, 'teal', retired);
  const teal = ['#9BB6BF', '#7DA2B0', '#5D90A2', '#4A7787', '#375E6C']; // F..A
  assert.deepEqual(GRADE_RAMP, ['#375E6C', '#4A7787', '#5D90A2', '#7DA2B0', '#9BB6BF']);
  assert.equal(gradePalette(1)[0].bar, '#5D90A2', 'a single grade uses the mid teal shade');
  assert.equal(gradePalette(1, 'teal')[0].bar, gradePalette(1)[0].bar);
  const two = gradePalette(2);
  assert.equal(two[1].bar, '#375E6C', 'top is darkest teal');
  assert.equal(two[0].bar, '#9BB6BF', 'bottom is lightest teal');
  const five = gradePalette(5);
  assert.deepEqual(five.map(s => s.bar), teal);
  assert.ok(relativeLuminance(five[4].bar) < relativeLuminance(five[0].bar), 'top is darker than bottom');
  assert.ok(contrastRatio(five[0].bar, '#F5F7F9') >= 1.8, 'lightest bar stays visible on the page');
  const twelve = gradePalette(12);
  assert.equal(twelve.length, 12);
  assert.equal(twelve[11].bar, five[4].bar);
  assert.equal(twelve[0].bar, five[0].bar);
  assert.equal(new Set(twelve.map(s => s.bar)).size, 12, 'interpolated teal shades are distinct');
  const gray = gradePalette(5, 'gray');
  assert.deepEqual(gray.map(s => s.bar), ['#B5B8BA', '#9C9FA2', '#83878B', '#6B6F73', '#53575A']);
  const blue = gradePalette(5, 'blue');
  assert.deepEqual(blue.map(s => s.bar), ['#69A8D3', '#4496CF', '#2B83C0', '#1F6DA3', '#155684']);
  assert.equal(gradePalette(1, 'blue')[0].bar, '#2B83C0');
  assert.deepEqual(PALETTE_ROWS.single, ['blue', 'teal', 'gray']);
  assert.deepEqual(PALETTE_ROWS.multi, ['viridis', 'tableau', 'rdbu']);
  const viridis = gradePalette(5, 'viridis');
  assert.deepEqual(VIRIDIS_SPECTRUM, ['#3C2C5C', '#3A5B86', '#2D847C', '#6A9A4E', '#C2B05A']);
  assert.deepEqual(viridis.map(s => s.bar), VIRIDIS_SPECTRUM.slice().reverse());
  assert.equal(viridis[4].bar, '#3C2C5C');
  assert.equal(viridis[0].bar, '#C2B05A');
  const tableau = gradePalette(5, 'tableau');
  assert.equal(tableau[4].bar, TABLEAU_SPECTRUM[0]);
  assert.equal(tableau[0].bar, TABLEAU_SPECTRUM.at(-1));
  const rdbu = gradePalette(5, 'rdbu');
  assert.deepEqual(rdbu.map(s => s.bar), RDBU_SPECTRUM.slice().reverse());
  assert.equal(rdbu[4].bar, '#2166AC', 'high grade is blue');
  assert.equal(rdbu[0].bar, '#B2182B', 'low grade is red');
  for (const id of PALETTE_IDS) {
    for (const n of [1, 2, 3, 5, 7, 12, 15]) {
      const palette = gradePalette(n, id);
      assert.equal(palette.length, n);
      for (const swatch of palette) {
        assert.ok(contrastRatio(swatch.ink, swatch.wash) >= 4.5, id + ' ' + n + ' ink/wash ' + swatch.ink + ' ' + swatch.wash);
        assert.ok(contrastRatio(swatch.ink, '#FFFFFF') >= 4.5, id + ' ' + n + ' ink/white ' + swatch.ink);
      }
      if (n >= 2) {
        const lums = palette.map(s => relativeLuminance(s.bar));
        if (resolvePalette(id).ordered) {
          for (let i = 0; i < n - 1; i++) assert.ok(lums[i] > lums[i + 1], id + ' ' + n + ' shades get darker toward the top');
        } else {
          assert.notEqual(palette[n - 1].bar, palette[0].bar, id + ' ' + n + ' ends should differ');
        }
      }
    }
  }
  assert.deepEqual(gradePalette(5, 'viridis', 'dark').map(s => s.bar), VIRIDIS_SPECTRUM_DARK.slice().reverse());
  assert.deepEqual(gradePalette(5, 'rdbu', 'dark').map(s => s.bar), RDBU_SPECTRUM_DARK.slice().reverse());
  assert.deepEqual(gradePalette(5, 'tableau', 'dark').map(s => s.bar)[4], TABLEAU_SPECTRUM_DARK[0]);
  for (const id of PALETTE_IDS) {
    for (const n of [1, 2, 3, 5, 7, 12, 15]) {
      const palette = gradePalette(n, id, 'dark');
      assert.equal(palette.length, n);
      for (const swatch of palette) {
        assert.ok(contrastRatio(swatch.ink, swatch.wash) >= 4.5, 'dark ' + id + ' ' + n + ' ink/wash ' + swatch.ink + ' ' + swatch.wash);
        assert.ok(contrastRatio(swatch.bar, DARK_SURFACE) >= 2, 'dark ' + id + ' ' + n + ' bar/paper ' + swatch.bar);
      }
      if (n >= 2) {
        const lums = palette.map(s => relativeLuminance(s.bar));
        if (resolvePalette(id).ordered) {
          for (let i = 0; i < n - 1; i++) assert.ok(lums[i] > lums[i + 1], 'dark ' + id + ' ' + n + ' shades get darker toward the top');
        } else {
          assert.notEqual(palette[n - 1].bar, palette[0].bar, 'dark ' + id + ' ' + n + ' ends should differ');
        }
      }
    }
  }
  assert.notDeepEqual(gradePalette(5, 'teal', 'dark').map(s => s.bar), gradePalette(5, 'teal').map(s => s.bar));
}

console.log('lib tests passed');
