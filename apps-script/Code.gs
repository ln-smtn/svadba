// Принимает ответы анкеты с сайта и дописывает строку в лист «Ответы» этой таблицы.
function doPost(e) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = book.getSheetByName('Ответы') || book.insertSheet('Ответы');
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Когда', 'Имя и фамилия', 'Придёт?']);
  }
  const params = e.parameter || {};
  sheet.appendRow([new Date(), params.name || '', params.attendance || '']);
  return ContentService.createTextOutput('ok');
}
