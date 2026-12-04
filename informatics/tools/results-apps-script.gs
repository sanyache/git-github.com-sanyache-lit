/*
 * Google Apps Script: приймає результати тестів із сайту
 * і записує їх у таблицю «Результати тестів» у папці «Результати» на Google Диску
 * (https://drive.google.com/drive/folders/1osIyjB5SFtBPJwnvdDqCF0r0omEHxo9F).
 * Для кожного тесту створюється окремий аркуш.
 *
 * ЯК УВІМКНУТИ (один раз):
 *   1. Відкрийте https://script.google.com → «Новий проєкт».
 *   2. Видаліть усе з Code.gs і вставте весь цей файл. Збережіть (Ctrl+S).
 *   3. «Розгорнути» → «Нове розгортання» → тип «Вебзастосунок».
 *        Виконувати як: «Я»
 *        Хто має доступ: «Усі»
 *      Натисніть «Розгорнути» і дозвольте доступ до Google Диска.
 *   4. Скопіюйте «URL вебзастосунку» (закінчується на /exec)
 *      і вставте його в informatics/results-config.js:
 *        window.RESULTS_URL = "https://script.google.com/macros/s/.../exec";
 *
 * Таблицю скрипт створить сам у папці «Результати» (FOLDER_ID нижче).
 *
 * КОД ДОСТУПУ ДО ТЕСТУ
 *   У таблиці є аркуш «Доступ» (створюється сам, коли учень уперше відкриє тест):
 *     Тест | Код
 *   Впишіть код навпроти назви тесту. Учень вводить цей код перед початком тесту.
 *   Порожній код — тест закритий. Щоб закрити тест після уроку, зітріть або змініть код.
 *   Тести, яких немає на аркуші «Доступ», працюють без коду.
 * Якщо пізніше зміните цей код: «Розгорнути» → «Керувати розгортаннями» →
 * олівець → «Версія: нова» — тоді адреса /exec залишиться та сама.
 */

var FOLDER_ID = '1osIyjB5SFtBPJwnvdDqCF0r0omEHxo9F'; // папка «Результати» на Google Диску
var FILE_NAME = 'Результати тестів';
var ACCESS_SHEET = 'Доступ';

/* Перевірка коду доступу: GET ?action=check&test=...&code=... → {"ok":true|false,"reason":...} */
function doGet(e) {
  var p = (e && e.parameter) || {};
  var res = { ok: false, reason: 'bad' };
  if (p.action === 'check') {
    var code = accessCode_(String(p.test || ''), true);
    if (code === null) res = { ok: true };
    else if (code === '') res = { ok: false, reason: 'closed' };
    else res = { ok: normCode_(p.code) === code, reason: normCode_(p.code) === code ? '' : 'wrong' };
  }
  return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
}

/* Код тесту з аркуша «Доступ»: null — тесту немає на аркуші (код не потрібен), '' — тест закритий */
function accessCode_(test, addIfMissing) {
  var ss = getSpreadsheet_();
  var sh = ss.getSheetByName(ACCESS_SHEET);
  if (!sh) {
    if (!addIfMissing) return null;
    sh = ss.insertSheet(ACCESS_SHEET);
    sh.appendRow(['Тест', 'Код']);
    sh.getRange(1, 1, 1, 2).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.setColumnWidth(1, 340);
  }
  var rows = sh.getDataRange().getDisplayValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === test) return normCode_(rows[i][1]);
  }
  if (addIfMissing && test) { sh.appendRow([test, '']); return ''; }
  return null;
}

function normCode_(c) { return String(c == null ? '' : c).trim().toLowerCase(); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    var need = accessCode_(String(d.test || ''), false);
    if (need !== null && (need === '' || normCode_(d.code) !== need)) d.name = (d.name || '') + ' ⚠ без коду доступу';
    var sheet = getSheet_(String(d.test || 'Тест').slice(0, 90));
    var blocks = d.blocks || [];
    if (sheet.getLastRow() === 0) {
      var head = ['Завершено', 'Учень', 'Клас', 'Варіант']
        .concat(blocks.map(function (b) { return b.title; }))
        .concat(['Разом', 'Максимум', 'Початок']);
      sheet.appendRow(head);
      sheet.getRange(1, 1, 1, head.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([toDate_(d.finishedAt), d.name || '', d.cls || '', d.variant || '']
      .concat(blocks.map(function (b) { return Number(b.got) || 0; }))
      .concat([Number(d.total) || 0, Number(d.max) || '', toDate_(d.startedAt)]));
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error: ' + err);
  } finally {
    lock.releaseLock();
  }
}

function getSheet_(title) {
  var ss = getSpreadsheet_(title);
  return ss.getSheetByName(title) || ss.insertSheet(title);
}

function getSpreadsheet_(firstSheetName) {
  var folder = DriveApp.getFolderById(FOLDER_ID);
  var files = folder.getFilesByName(FILE_NAME);
  var ss;
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    ss = SpreadsheetApp.create(FILE_NAME);
    DriveApp.getFileById(ss.getId()).moveTo(folder);
    if (firstSheetName) ss.getSheets()[0].setName(firstSheetName);
  }
  return ss;
}

function toDate_(iso) {
  var t = new Date(iso);
  return isNaN(t) ? '' : t;
}
