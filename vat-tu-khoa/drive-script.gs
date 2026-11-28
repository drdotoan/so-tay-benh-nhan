// Google Apps Script: nhận file Word bàn giao và ảnh mượn/trả từ app và lưu vào Drive của chủ script.
// Triển khai: Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
var KEY = 'DAT_MAT_KHAU_O_DAY';           // phải trùng DRIVE_KEY trong app
var FOLDER = 'Bàn giao khoa';
var DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.key !== KEY) return ContentService.createTextOutput('forbidden');
    var it = DriveApp.getFoldersByName(FOLDER);
    var folder = it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER);
    var blob;
    if (d.mime === DOCX && /^ban-giao-(thuoc|vat-tu|may)-\d{4}-\d{2}-\d{2}\.docx$/.test(d.name)) {
      var old = folder.getFilesByName(d.name);
      while (old.hasNext()) old.next().setTrashed(true);   // thay file cùng tên của ngày đó
    } else if (d.mime === 'image/jpeg' && /^(muon|tra)-\d+-\d\.jpg$/.test(d.name)) {
      var sub = folder.getFoldersByName('Ảnh mượn trả');
      folder = sub.hasNext() ? sub.next() : folder.createFolder('Ảnh mượn trả');   // thư mục con của dữ liệu app
    } else return ContentService.createTextOutput('bad name or type');
    folder.createFile(Utilities.newBlob(Utilities.base64Decode(d.b64), d.mime, d.name));
    return ContentService.createTextOutput('ok');
  } catch (err) { return ContentService.createTextOutput('error ' + err); }
}
