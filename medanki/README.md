# MedAnki AI — bản web học online

Bản web của MedAnki (extension ở `Desktop\MedAnki_App`), chuyển màn hình học
trong sidepanel thành một trang web tĩnh để mở học từ bất kỳ trình duyệt/thiết
bị nào qua GitHub Pages:

https://drdotoan.github.io/so-tay-benh-nhan/medanki/

Extension cũ trong Chrome vẫn còn đó, nhưng từ nay không cần dùng nữa nếu bạn
cài nút lưu nhanh bên dưới — cài xong xuôi thì xóa extension được.

## Lưu từ từ mọi trang web bằng nút “Save to MedAnki” (thay extension)

Trong tab **Danh sách từ** của bản web có link
**📌 Save to MedAnki — kéo thả vào thanh dấu trang**:

1. Hiện thanh dấu trang bằng `Ctrl+Shift+B` (nếu chưa thấy), kéo thả link đó
   vào thanh dấu trang. (Cách khác: bấm **Copy mã bookmarklet** rồi dán vào
   ô URL của một dấu trang mới.)
2. Mở bất kỳ bài báo/trang tiếng Anh nào, bôi đen từ cần lưu (tối đa 5 từ).
3. Bấm nút **Save to MedAnki** trên thanh dấu trang. Một tab web MedAnki mở
   ra ở dạng cửa sổ nhỏ, tự lưu từ vào sổ (kèm IPA/nghĩa tiếng Việt nếu popup
   MediTrans đang mở, thiếu thì web tự tra bằng AI/Google Translate), hiện
   thông báo đã lưu rồi tự đóng. Lưu trùng cùng một từ + câu sẽ bị bỏ qua.

Nút này chỉ là một dấu trang chạy đoạn mã ngắn do chính trình duyệt của bạn
thực thi — không cần extension, và dữ liệu đi thẳng vào bản web online này.

### Khi thanh dấu trang đang ẩn (chỉ hiện ở trang trống)

Gán từ khóa cho dấu trang: `Ctrl+Shift+O` → chuột phải nút Save to MedAnki →
**Sửa** → điền ô **Từ khóa** (ví dụ `med`) → Lưu. Sau đó khi cần lưu, không
cần hiện thanh dấu trang: bôi đen từ → `Ctrl+L` → gõ `med` → `Tab` → `Enter`
(không gõ thêm gì) là nút được gọi ngay trên trang đang đọc. Dự phòng khác:
menu ⋮ → **Bookmarks and lists** → bấm nút; hoặc `Ctrl+Shift+B` hiện thanh
tạm thời.

### Xóa extension cũ sau khi cài nút trên

1. Test trước: lưu thử 1 từ bằng nút mới, mở tab Danh sách từ kiểm tra đã có.
2. Đối chiếu số thẻ: bản web có 56 thẻ gốc. Nếu extension còn thẻ nào web chưa
   có (lưu sau thời điểm xuất bản web), mở sidepanel của extension → tab
   Danh sách từ → **Xuất CSV Anki**, rồi ở bản web bấm **Nhập file** chọn file đó.
3. Vào `chrome://extensions`, tìm **MedAnki AI** → **Remove**. Thư mục
   `Desktop\MedAnki_App` trên máy có thể xóa sau (muốn giữ làm bản cũ dự phòng
   cũng được, extension đã gỡ là không chạy nữa).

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
- Đồng bộ đa thiết bị qua Firebase: dán URL `…/medanki_data.json` của bạn vào
  Cài đặt thì web tự hợp nhất sổ từ hai chiều (kèm tiến độ ôn SM-2 của từng
  thẻ) mỗi khi mở trang và sau mỗi lần học/lưu từ. Xem mục dưới.
- Dự phòng không cần Firebase: nút **Tải file sổ từ (JSON)** trong Cài đặt để
  chuyển sổ bằng file, mở ở máy kia bằng **Nhập file sổ từ** (hợp nhất).

## Học trên máy khác / điện thoại (đồng bộ Firebase)

Sổ từ mặc định nằm trong `localStorage` của từng trình duyệt. Để học ở máy
nào cũng thấy cùng một sổ + cùng tiến độ ôn, bật Realtime Database một lần:

1. Vào https://console.firebase.google.com bằng tài khoản Google của bạn.
   Chọn project **`vat-tu-khoa`** ở danh sách trên cùng (project sẵn có của
   tài khoản này; extension cũ trỏ vào một project AI Studio khác không còn
   truy cập được). Không thấy project nào thì tạo project mới (bỏ chọn
   Google Analytics).
2. Menu trái: **Build → Realtime Database → Create database**.
3. Location chọn **asia-southeast1 (Singapore)** → Next → **Start in test mode**
   → Enable.
4. Vào tab **Rules**, sửa nội dung thành:
   `{"rules":{".read":true,".write":true}}` rồi **Publish**.
   (Bắt buộc: chế độ test mặc định tự hết hạn sau 30 ngày, lúc đó web sẽ
   đồng bộ lỗi. Rule mở đọc/ghi này chỉ hợp vì URL database ít người biết
   và dữ liệu chỉ là từ vựng học — đừng để dữ liệu bệnh nhân vào đây, và
   đừng chia sẻ URL này cho người lạ.)
5. Lấy URL database ở tab **Data**, thêm `/medanki_data.json` vào cuối, ví dụ:
   `https://<project>-default-rtdb.asia-southeast1.firebasedatabase.app/medanki_data.json`
   (URL thật của máy này nằm trong Cài đặt của web trên từng trình duyệt, cố ý
   không ghi vào repo public.)
6. Trên web (máy tính): **⚙ Cài đặt & API key** → dán URL vào ô Firebase đồng
   bộ đa thiết bị → **Lưu cài đặt** → bấm **Đồng bộ lên Firebase**. Thấy dòng
   trạng thái “☁ Đã đồng bộ đa thiết bị…” dưới tiêu đề trang là xong bước này.
7. Trên điện thoại/máy khác: mở cùng link web, vào Cài đặt dán **cùng URL đó**
   → Lưu cài đặt. Web tự tải sổ từ về (thấy đủ thẻ). Từ đó mỗi lần mở trang
   và sau mỗi lần học/lưu từ, các máy tự hợp nhất hai chiều: thẻ mới nhất ở
   mỗi máy được giữ (theo `updatedAt` từng thẻ), thẻ đã xóa ở máy này không
   bị “sống lại” ở máy kia, máy không bị ghi đè mất tiến độ.
8. Điện thoại: bấm menu ⋮ của Chrome → **Thêm vào Màn hình chính** để mở app
   nhanh như app thật. Lưu từ mới trên điện thoại bằng nút **＋ Thêm từ** ở
   tab Danh sách từ; từ lưu bằng nút Save to MedAnki trên máy tính cũng tự
   hiện trên điện thoại sau lần mở trang kế tiếp.

## Dữ liệu và API key

- Sổ từ lưu trong `localStorage` của từng trình duyệt; khi đã cấu hình URL
  Firebase ở Cài đặt, các máy tự hợp nhất sổ với nhau (xem mục trên).
  Lần đầu mở, web nạp bộ từ gốc từ `cards-seed.json` (56 thẻ trích từ dữ liệu
  extension đã lưu trên máy; đã loại 3 thẻ lưu nhầm chứa email cá nhân).
- API key (Gemini/Groq/Azure) **không có trong mã nguồn**. Bạn tự dán key của
  mình trong màn hình Cài đặt; key chỉ ở trong trình duyệt của bạn.
  Các key đang hardcode trong `background.js` của extension trên Desktop
  không được đưa lên bản web này.

## Chạy thử ở máy

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy server tĩnh trong thư
mục repo rồi vào `/medanki/`.
