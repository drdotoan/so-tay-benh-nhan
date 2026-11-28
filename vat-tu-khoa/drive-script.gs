// Google Apps Script: nhận file Word bàn giao từ app và lưu vào Drive của chủ script.
// Triển khai: Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
var KEY = 'DAT_MAT_KHAU_O_DAY';           // phải trùng DRIVE_KEY trong app
var FOLDER = 'Bàn giao khoa';
var DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.key !== KEY) return ContentService.createTextOutput('forbidden');
    if (d.mime !== DOCX || !/^ban-giao-(thuoc|vat-tu|may)-\d{4}-\d{2}-\d{2}\.docx$/.test(d.name)) return ContentService.createTextOutput('bad name or type');
    var it = DriveApp.getFoldersByName(FOLDER);
    var folder = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER);
    var old = folder.getFilesByName(d.name);
    while (old.hasNext()) old.next().setTrashed(true);   // thay file cùng tên của ngày đó
    folder.createFile(Utilities.newBlob(Utilities.base64Decode(d.b64), d.mime, d.name));
    return ContentService.createTextOutput('ok');
  } catch (err) { return ContentService.createTextOutput('error ' + err); }
}
