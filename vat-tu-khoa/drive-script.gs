// Google Apps Script: nhận file Word bàn giao và ảnh từ app, lưu vào Drive của chủ script.
// Triển khai: Deploy > Manage deployments > sửa > New version > Deploy (giữ nguyên địa chỉ /exec).
// Không có mật khẩu: script chỉ nhận đúng định dạng tên file bên dưới.
// Ảnh mượn/trả: tên file 'yyyy-mm-dd HHhMM - Cho mượn|Mượn|Nhận về|Trả lại (đúng 4 tên) - tên mục - khoa - người.jpg', mô tả đầy đủ ở phần mô tả file.
var DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var root = DriveApp.getFoldersByName('Bàn giao khoa');
    var folder = root.hasNext() ? root.next() : DriveApp.createFolder('Bàn giao khoa');
    if (d.type === 'log') return appendLog(folder, d);
    if (d.mime === DOCX && /^ban-giao-(thuoc|vat-tu|may)-\d{4}-\d{2}-\d{2}-\d{4}\.docx$/.test(d.name)) {
      // mỗi lần bàn giao là một file riêng (tên có giờ), không ghi đè
    } else if (d.mime === 'image/jpeg' && (/^\d{4}-\d{2}-\d{2} \d{2}h\d{2} - (Cho mượn|Mượn|Nhận về|Trả lại) - [^\/\\\x00-\x1f]{1,220}\.jpg$/.test(d.name) || /^tua-[^\/\\\x00-\x1f]{1,150}\.jpg$/.test(d.name))) {
      var sub = d.name.indexOf('tua-') === 0 ? 'Ảnh ghi chú' : 'Ảnh mượn trả';
      var s = folder.getFoldersByName(sub);
      folder = s.hasNext() ? s.next() : folder.createFolder(sub);
    } else return ContentService.createTextOutput('bad name or type');
    var f = folder.createFile(Utilities.newBlob(Utilities.base64Decode(d.b64), d.mime, d.name));
    if (d.desc) f.setDescription(String(d.desc).slice(0, 500));
    return ContentService.createTextOutput('ok');
  } catch (err) { return ContentService.createTextOutput('error ' + err); }
}

// Mỗi thay đổi trong app thành một dòng trong Google Sheet 'Lịch sử vật tư khoa' (mỗi tháng một trang).
function appendLog(folder, d) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var name = 'Lịch sử vật tư khoa', files = folder.getFilesByName(name), ss;
    if (files.hasNext()) ss = SpreadsheetApp.open(files.next());
    else { ss = SpreadsheetApp.create(name); DriveApp.getFileById(ss.getId()).moveTo(folder); }
    var at = new Date(d.at), month = Utilities.formatDate(at, 'Asia/Ho_Chi_Minh', 'yyyy-MM');
    var sh = ss.getSheetByName(month);
    if (!sh) { sh = ss.insertSheet(month); sh.appendRow(['Thời gian', 'Người thực hiện', 'Mục', 'Nội dung', 'Mã']); }
    // chặn nội dung bị hiểu thành công thức
    var safe = function (v) { v = String(v || '').slice(0, 1000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
    sh.appendRow([Utilities.formatDate(at, 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm'), safe(d.by), safe(d.item), safe(d.text), safe(d.id)]);
    return ContentService.createTextOutput('ok');
  } finally { lock.releaseLock(); }
}

// Chạy hàm này một lần trong trình soạn thảo để cấp quyền Google Sheet.
function capQuyen() { SpreadsheetApp.getActiveSpreadsheet(); DriveApp.getRootFolder(); }
