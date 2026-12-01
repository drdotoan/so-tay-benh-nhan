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
