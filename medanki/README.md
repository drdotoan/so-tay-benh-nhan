# MedAnki AI — bản web học online

Bản web của MedAnki (extension ở `Desktop\MedAnki_App`), chuyển màn hình học
trong sidepanel thành một trang web tĩnh để mở học từ bất kỳ trình duyệt/thiết
bị nào qua GitHub Pages:

https://drdotoan.github.io/so-tay-benh-nhan/medanki/

Extension cũ giữ nguyên, không thay đổi gì: extension vẫn dùng để bôi đen lưu
từ trên trang báo, còn bản web này dùng để ôn tập mọi nơi.

## Tính năng

- Ôn tập flashcard + dictation (gõ từ vào chỗ trống), chấm Quên/Khó/Tốt/Dễ
  theo thuật toán SM-2 giống bản extension.
- Nghe câu gốc / nghe từ: dùng Azure Speech nếu đã dán key trong
  **Cài đặt & API key**, nếu không tự động dùng giọng đọc tiếng Anh tích hợp
  của trình duyệt.
- Thiếu IPA/nghĩa/bản dịch sẽ tự tra bằng Gemini → Groq (nếu đã dán key),
  dự phòng bằng Google Translate.
- Tab **Danh sách từ**: thêm từ mới (tự tra nghĩa/IPA), nhập file
  CSV/TSV Anki, xuất file CSV Anki, xóa từ.
- Đồng bộ Firebase tùy chọn: dán URL `…/medanki_data.json` của bạn vào Cài đặt
  thì web tự đồng bộ sổ từ lên Firebase sau mỗi lần học.

## Dữ liệu và API key

- Sổ từ lưu trong `localStorage` của từng trình duyệt (mỗi máy một sổ riêng).
  Lần đầu mở, web nạp bộ từ gốc từ `cards-seed.json` (56 thẻ trích từ dữ liệu
  extension đã lưu trên máy; đã loại 3 thẻ lưu nhầm chứa email cá nhân).
- API key (Gemini/Groq/Azure) **không có trong mã nguồn**. Bạn tự dán key của
  mình trong màn hình Cài đặt; key chỉ ở trong trình duyệt của bạn.
  Các key đang hardcode trong `background.js` của extension trên Desktop
  không được đưa lên bản web này.

## Chạy thử ở máy

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy server tĩnh trong thư
mục repo rồi vào `/medanki/`.
