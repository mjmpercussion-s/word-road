// Word Road (was part of Catch Me If You Can): language progress tracking sheet.
// Paste this whole file into the sheet's Apps Script editor (Extensions > Apps Script).
// Then change the KEY line below to your private code. Each person gets their own sheet, script and code.
const KEY = 'PUT-YOUR-PRIVATE-CODE-HERE';

const RUN_COLS = ['Date', 'Run ID', 'Difficulty', 'Direction', 'Categories', 'Score', 'Correct', 'Asked',
  'Best streak', 'Level', 'Last place', 'Speed', 'How it ended', 'Question types', 'Language'];
const WORD_COLS = ['Date', 'Run ID', 'Question #', 'Shown', 'Right answer', 'Other answer', 'Picked', 'Result',
  'English', 'Spanish', 'Category', 'Word difficulty', 'Region', 'Place', 'Question type', 'Language'];

// Opening the web app link in a browser shows this, so you can check it's working
function doGet() {
  return ContentService.createTextOutput('OK: tracking sheet is working.');
}

// The game sends one finished run here
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return reply('bad data'); }
  if (!d || d.key !== KEY) return reply('wrong code');
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const runs = tab(ss, 'Runs', RUN_COLS), words = tab(ss, 'Words', WORD_COLS);
    const id = String(d.runId || '');
    // The game may resend a run if the signal dropped; skip it if it's already saved
    if (id && runs.getLastRow() > 1) {
      const ids = runs.getRange(2, 2, runs.getLastRow() - 1, 1).getValues().map(r => String(r[0]));
      if (ids.includes(id)) return reply('already saved');
    }
    const when = d.date ? new Date(d.date) : new Date();
    const r = d.run || {};
    runs.appendRow([when, id, r.difficulty, r.direction, r.categories, r.score, r.correct, r.asked,
      r.bestStreak, r.level, r.place, r.speed, r.ended, r.types, r.language || 'SPANISH'].map(blank));
    const rows = (d.words || []).map((w, i) => [when, id, i + 1, w.shown, w.answer, w.other, w.picked, w.result,
      w.en, w.es, w.category, w.difficulty, w.region, w.place, w.type, r.language || 'SPANISH'].map(blank));
    if (rows.length) words.getRange(words.getLastRow() + 1, 1, rows.length, WORD_COLS.length).setValues(rows);
    return reply('saved');
  } finally {
    lock.releaseLock();
  }
}

// Find a tab by name, or make it with a bold, frozen header row
function tab(ss, name, cols) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (sh.getLastColumn() < cols.length) {     // an older sheet: add the newer column names to the header
    sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
  }
  return sh;
}

// Missing values become empty cells
function blank(x) { return x === undefined || x === null ? '' : x; }

function reply(msg) { return ContentService.createTextOutput(msg); }
