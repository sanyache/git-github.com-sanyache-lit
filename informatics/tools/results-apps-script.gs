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
 * Якщо пізніше зміните цей код: «Розгорнути» → «Керувати розгортаннями» →
 * олівець → «Версія: нова» — тоді адреса /exec залишиться та сама.
 */

var FOLDER_ID = '1osIyjB5SFtBPJwnvdDqCF0r0omEHxo9F'; // папка «Результати» на Google Диску
var FILE_NAME = 'Результати тестів';

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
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
  var folder = DriveApp.getFolderById(FOLDER_ID);
  var files = folder.getFilesByName(FILE_NAME);
  var ss;
  if (files.hasNext()) {
    ss = SpreadsheetApp.open(files.next());
  } else {
    ss = SpreadsheetApp.create(FILE_NAME);
    DriveApp.getFileById(ss.getId()).moveTo(folder);
    ss.getSheets()[0].setName(title);
  }
  return ss.getSheetByName(title) || ss.insertSheet(title);
}

function toDate_(iso) {
  var t = new Date(iso);
  return isNaN(t) ? '' : t;
}
