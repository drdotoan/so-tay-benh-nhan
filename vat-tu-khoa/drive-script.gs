// Google Apps Script: nhận file Word bàn giao và ảnh từ app, lưu vào Drive của chủ script.
// Triển khai: Deploy > Manage deployments > sửa > New version > Deploy (giữ nguyên địa chỉ /exec).
// Không có mật khẩu: script chỉ nhận đúng định dạng tên file bên dưới.
var DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var root = DriveApp.getFoldersByName('Bàn giao khoa');
    var folder = root.hasNext() ? root.next() : DriveApp.createFolder('Bàn giao khoa');
    if (d.mime === DOCX && /^ban-giao-(thuoc|vat-tu|may)-\d{4}-\d{2}-\d{2}-\d{4}\.docx$/.test(d.name)) {
      // mỗi lần bàn giao là một file riêng (tên có giờ), không ghi đè
    } else if (d.mime === 'image/jpeg' && /^(muon|tra|tua)-\d+-\d+\.jpg$/.test(d.name)) {
      var sub = d.name.indexOf('tua-') === 0 ? 'Ảnh ghi chú' : 'Ảnh mượn trả';
      var s = folder.getFoldersByName(sub);
      folder = s.hasNext() ? s.next() : folder.createFolder(sub);
    } else return ContentService.createTextOutput('bad name or type');
    folder.createFile(Utilities.newBlob(Utilities.base64Decode(d.b64), d.mime, d.name));
    return ContentService.createTextOutput('ok');
  } catch (err) { return ContentService.createTextOutput('error ' + err); }
}
