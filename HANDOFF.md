# Ghi chú bàn giao cho phiên làm việc mới

Cập nhật: 2026-12-01

## Hai app trong repo
- **Vật tư & Máy móc khoa** (`vat-tu-khoa/index.html`): app dùng chung cho khoa. Dùng Firebase, có file Apps Script `vat-tu-khoa/drive-script.gs` để lưu file lên Google Drive. **Tuyệt đối không chứa thông tin bệnh nhân.**
- **Sổ tay bệnh nhân** (`index.html` ở thư mục gốc): app cá nhân của bác sĩ, dùng cho bệnh nhân của mình. Không liên quan đến app vật tư.

## Trạng thái app vật tư (đã làm)
- Bảng máy: cột Tổng chỉ admin sửa; Đang dùng và Hỏng sửa được; Mượn và Cho mượn bấm vào để mở hộp thoại trả/nhận.
- Hộp thoại trả/nhận: số lượng không vượt quá số đang mượn, mỗi lần 1 ảnh, có ghi chú.
- Đã bỏ cột Trả/Nhận riêng.
- Ghi chú bàn giao tự động ghi các sự việc mượn/trả trong ngày.
- Tên ảnh theo 4 nhãn: "Cho mượn", "Mượn", "Nhận về", "Trả lại", kèm ngày giờ và tên vật tư.
- Ô "Người giao" trong bàn giao lấy theo email đăng nhập, không sửa được.
- Thông báo chụp ảnh đầy đủ máy và phụ kiện được hiển thị ở các hộp thoại tải ảnh.
- File Word bàn giao: cột Ghi chú được mở rộng để bảng không bị kéo dài nhiều trang (commit `83c5f94`).
- Apps Script đã triển khai Version 8.

## Việc còn lại
- Bạn kiểm tra trên app thật: tải ảnh có đúng tên mới không, trả một phần máy có trừ đúng số không, file bàn giao có ngắn gọn không.
- Chưa xác nhận: file bàn giao có còn quá dài với nhiều máy hay không (chưa xuất thử file Word để đếm số trang).
- Chưa quyết định: có dùng Groq để đọc ảnh/OCR hay không.

## Nguyên tắc làm việc
- Không đưa thông tin bệnh nhân vào app vật tư hay vào Gemini/Groq.
- Kiểm tra trên demo trước khi đẩy lên web.
- Commit và push chỉ khi được yêu cầu.
- Mỗi lần sửa, mô tả đúng màn hình và thao tác, không yêu cầu đọc lại toàn bộ file.

## Cập nhật bộ công cụ phân tích (bản demo local, CHƯA push) — 2026-12-09
- Chỉ sửa app sổ tay bệnh nhân (`index.html`): thêm mục **Phân tích AI** và **Bằng chứng lâm sàng** ở điều hướng chính; thêm tab **Phân tích AI** / **Bằng chứng** trong hồ sơ bệnh nhân; thẻ "Phân tích AI — chờ nghiệm thu" ở Tổng quan. App vật tư KHÔNG đụng vào.
- Dữ liệu mới lưu ngay trong hồ sơ bệnh nhân (`aiAnalyses`, `evidence`) qua IndexedDB + đồng bộ Drive mã hóa như cũ; bệnh nhân cũ tự thích ứng, không cần migration.
- Khi dùng module AI: chỉ upload dữ liệu **ĐÃ ẨN DANH** lên cloud; không đưa thông tin bệnh nhân vào Gemini/Groq; kết quả AI phải nghiệm thu trên overlay.
- Trạng thái: CHƯA commit/push. Kiểm tra bản demo local xong mới quyết định đẩy lên web.
- Bổ sung cùng đợt: nút "Đọc QR từ PDF báo cáo" ở tab Chẩn đoán hình ảnh — render 4 trang đầu của PDF, giải QR bằng jsQR trên máy, điền sẵn trường đường dẫn xem ảnh (link PACS) vào form CĐHA.
- Gemini đọc nội dung phiếu scan: thêm `geminiLabs()` (prompt tách riêng, trả JSON chỉ số xét nghiệm) — chỉ chạy khi người dùng tự bật checkbox "Cho phép Gemini đọc nội dung…" trong Cài đặt (mặc định tắt, lưu `sotay_gemini_lab`); OCR trên máy vẫn là mặc định. Không gửi dữ liệu bệnh nhân đi nơi khác khi chưa bật.
- Ảnh tổn thương da: thêm loại "Ảnh lâm sàng" vào danh mục CĐHA + nút tải ảnh tổn thương ở tab Chẩn đoán hình ảnh (lưu ảnh gốc vào Tệp, tạo bản ghi CĐHA gắn file 📎); kết quả AI cho ảnh này ghi ở tab Phân tích AI.
- Đoạn cuối - Tổng hợp cuối: tab mới trong hồ sơ bệnh nhân tự gom bệnh sử/khám/XN bất thường/CĐHA/AI/thuốc/bằng chứng thành bản tổng hợp ĐÃ KHỬ ĐỊNH DANH (không tên/mã BN/SĐT/địa chỉ/mã chụp/link PACS) để dán OpenEvidence hoặc OpenCode đánh giá tổng thể; kết quả lưu ở `p.synthesis`. Mục điều hướng "Tổng hợp cuối" liệt kê ca theo mức độ dữ liệu đã có.
- Tự động từ PDF: mục Phân tích AI có panel dán link/chọn file PDF → helper local `dicom-toolkit/local_server.py` (chỉ bind 127.0.0.1:8765, nằm ngoài repo web) tự giải QR, tải DICOM từ PACS về `dicom-cases/` trong OneDrive, ẩn danh và đóng zip từng series. Người dùng chỉ quyết định Đồng ý/Không ở bước đưa zip đã ẩn danh lên TotalSegmentator (helper từ chối nếu `consent` không đúng `true` hoặc gói chưa ẩn danh); gửi AI bằng Edge/Chrome có sẵn qua Playwright vì gửi bằng urllib trực tiếp bị máy chủ trả 400.
- Panel tự động chấp nhận cả link PACS trực tiếp (`/api/from-pacs-url`): bỏ qua bước PDF, tự tải DICOM theo series đã chọn bởi hệ thống (loại series xương/scanogram khi đề xuất gói AI), vẫn qua cổng Đồng ý trước khi upload.
- Tự động từ PDF: mục Phân tích AI có panel dán link/chọn file PDF → helper local (`dicom-toolkit/local_server.py`, chỉ bind 127.0.0.1:8765) tự giải QR, tải DICOM từ PACS về `dicom-cases/` trong OneDrive, ẩn danh và đóng zip từng series. Người dùng chỉ quyết định Đồng ý/Không ở bước đưa zip đã ẩn danh lên AI (helper từ chối nếu `consent` không đúng `true` hoặc gói chưa ẩn danh).
- Nhận ZIP DICOM trực tiếp: panel ở mục Phân tích AI nhận thêm file ZIP tải từ viewer PACS (`/api/from-zip-upload`, `/api/from-zip-path`) và tự quét thư mục `dicom-cases\inbox\` mỗi 15 giây (`/api/scan-inbox`, mặc định bật trong panel). Helper dùng `zip_ingest.py` tách series theo SeriesInstanceUID, ẩn danh, đóng gói lại từng series; file zip gốc có định danh được chuyển ra khỏi OneDrive vào `%LOCALAPPDATA%\pacs-originals` sau khi xử lý. Ca CT phổi đã thử pipeline này thành công (852 ảnh, gói mỏng ~213 MB).
- Đẩy file qua giao diện web: ô kéo-thả/chọn file ở panel (“Đẩy file DICOM lên xử lý”) gửi file thô (ZIP/PDF) bằng XMLHttpRequest có thanh tiến độ tới `POST /api/upload-file?filename=...` của helper — ghi thẳng xuống đĩa theo luồng, không qua base64/JSON như trước; helper kiểm tra đuôi + magic bytes (PK/%PDF), tối đa 2 GB, rồi chạy cùng pipeline (tách series/ẩn danh/đóng gói, hoặc PDF→QR→PACS). Chọn file xong tự bắt đầu tải, không cần bấm thêm nút. Đã kiểm chứng bằng file zip DICOM thật qua endpoint này.
- Đẩy DICOM theo từng bệnh nhân: cùng panel kéo-thả (hàm `dicomPanelHTML(ctx,pid)`) được gắn vào tab **Chẩn đoán hình ảnh** (nhóm Tất cả/Ảnh & CĐHA) và tab **Phân tích AI** trong hồ sơ từng bệnh nhân với tiêu đề “Đẩy DICOM cho bệnh nhân này”. Xử lý xong `recordDicomToPatient()` tự ghi 1 bản CĐHA (DICOM đã ẩn danh, mã ca, số series/ảnh) + 1 mục Phân tích AI (trạng thái chờ, chi tiết ca/series/gói đề xuất) vào đúng bệnh nhân, chống ghi trùng theo mã ca; khi bấm Đồng ý gửi AI, kết quả (link/task/file local) được cập nhật ngược vào mục đó (trạng thái “Có kết quả — chờ nghiệm thu”). Panel ở mục Phân tích AI chung giữ nguyên cho ca chưa gắn bệnh nhân.
- Hiện diện DICOM theo bệnh nhân + trạng thái xử lý rõ ràng: `dicomCasesOf(p)` gom ca DICOM từ `p.dicomCases`/`aiAnalyses`/`imaging`; bệnh nhân có DICOM hiện badge **🩻 DICOM ×N** ở danh sách bệnh nhân và đầu hồ sơ, dòng “DICOM đã tải trên máy” ở tab Thông tin, và khung “Bệnh nhân có N ca DICOM” (kèm trạng thái đã/chưa chạy AI) ở tab Phân tích AI. Panel có mục **“Ca DICOM đã xử lý gần đây”** (`GET /api/recent-cases`, gồm cả ca đang xử lý) với nút “Gắn vào bệnh nhân này” cho ca đẩy từ panel chung. Chống đẩy trùng: web khóa đẩy file thứ hai khi đang xử lý (`_dicomBusy`, báo rõ khi gửi xong 100% là đang ẩn danh, đừng đẩy lại); helper khóa tuần tự `zip_ingest` bằng `_INGEST_LOCK`.
- Ảnh tĩnh từ PACS (ECG scan, siêu âm 1-2 frame): ECG đi đường số hóa ảnh→sóng (ecg-image-kit) rồi PTB-XL/ECGFounder; siêu âm tĩnh chỉ đo/mô tả được, EchoNet-Dynamic chỉ dùng khi xuất cine loop/video nhiều frame A4C.
- Khám lâm sàng có cấu trúc: form Diễn biến thêm các ô Bệnh sử hiện tại / Khám lâm sàng (dấu sinh tồn và toàn trạng ghi ngay trong ô khám, không tách ô riêng) / Nhận định & xử trí (nội dung ghi chú chung vẫn giữ cho bản ghi cũ); tiền sử nền giữ ở tab Thông tin.
