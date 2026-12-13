// Принимает ответы анкеты с сайта и дописывает строку в лист «Ответы» этой таблицы.
const COLUMNS = [
  ['Когда', null],
  ['Имя и фамилия', 'name'],
  ['Придёт?', 'attendance'],
  ['Алкоголь', 'alcohol'],
  ['Горячее', 'food'],
  ['С ребёнком?', 'with_child'],
  ['Имя ребёнка', 'child_name'],
  ['Возраст ребёнка', 'child_age'],
];

function doPost(e) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName('Ответы') || book.insertSheet('Ответы');
  const headers = COLUMNS.map(([title]) => title);
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  // parameters, а не parameter: в «алкоголе» можно отметить несколько вариантов
  const values = (e && e.parameters) || {};
  const row = COLUMNS.map(([, key]) => (key ? (values[key] || []).join(', ') : new Date()));
  sheet.appendRow(row);
  return ContentService.createTextOutput('ok');
}
