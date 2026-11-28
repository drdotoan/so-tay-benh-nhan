// Google Apps Script: nhận file bàn giao (Word) và ảnh mượn/trả từ app, lưu vào Drive của chủ script.
// Triển khai: Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
var KEY = 'DAT_MAT_KHAU_O_DAY';           // phải trùng DRIVE_KEY trong app
var DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function folderOf(n) { var it = DriveApp.getFoldersByName(n); return it.hasNext() ? it.next() : DriveApp.createFolder(n); }
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.key !== KEY) return out({ok: false, error: 'forbidden'});
    var folder, replace = false;
    if (d.mime === DOCX && /^ban-giao-(thuoc|vat-tu|may)-\d{4}-\d{2}-\d{2}\.docx$/.test(d.name)) { folder = folderOf('Bàn giao khoa'); replace = true; }
    else if (d.mime === 'image/jpeg' && /^muon-\d+-\d\.jpg$/.test(d.name)) { folder = folderOf('Ảnh mượn trả'); }
    else return out({ok: false, error: 'bad name or type'});
    var blob = Utilities.newBlob(Utilities.base64Decode(d.b64), d.mime, d.name);
    if (replace) { var old = folder.getFilesByName(d.name); while (old.hasNext()) old.next().setTrashed(true); }
    var f = folder.createFile(blob);
    return out({ok: true, url: f.getUrl()});
  } catch (err) { return out({ok: false, error: String(err)}); }
}
