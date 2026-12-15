# AGENTS.md — Quy tắc bắt buộc khi sửa code repo `so-tay-benh-nhan`

Repo này deploy tự động lên GitHub Pages từ nhánh `main`. Trang chính cần giữ đồng bộ với web live:
`https://drdotoan.github.io/so-tay-benh-nhan/vat-tu-khoa/`

## 1. Tăng phiên bản hiển thị mỗi lần sửa `vat-tu-khoa/`

- Mỗi lần chỉnh sửa bất kỳ file nào trong `vat-tu-khoa/`, **bắt buộc tăng số phiên bản hiển thị lên 1 nấc** trước khi bàn giao:
  `v1` → `v2` → `v3` → ...
- Nhãn phiên bản nằm ở thanh tiêu đề góc trên bên trái của app `vat-tu-khoa/`:
  thẻ `<span id="appver">` trong `header` của file `vat-tu-khoa/index.html`
  (ngay cạnh tiêu đề "Vật tư & Máy móc khoa", phía trên dòng tên người dùng — ví dụ `Khánh Toàn Đỗ · Quản trị`).
  Tìm nhanh bằng từ khóa `appver`. Không tạo thêm nhãn phiên bản ở nơi khác.
- Định dạng nhãn: `v<N> · <HH:mm>` — giờ Việt Nam lúc sửa, 24h, ví dụ: `v1 · 17:53`.
- Tăng đúng 1 nấc cho mỗi lượt sửa được đẩy lên GitHub. Nếu một lượt sửa bị sửa tiếp trước khi push
  thì vẫn tính là cùng một phiên bản mới đó.

## 2. Tự động commit & push sau khi sửa xong (không hỏi lại)

Ngay sau khi sửa xong và kiểm tra đạt, **không cần chờ người dùng xác nhận**, chạy lần lượt:

```powershell
git add .
git commit -m "Cap nhat vat-tu-khoa v<N>"
git push
```

- `<N>` là số phiên bản mới vừa tăng ở mục 1, ví dụ: `Cap nhat vat-tu-khoa v2`.
- Chỉ chạy các lệnh trên từ thư mục gốc repo `so-tay-benh-nhan`.
- Repo có `.gitignore` cho `mach-moc-truc-quan.html` (bản offline cũ đã xóa khỏi web ở commit c0fcaeb,
  chỉ còn file thừa trên máy) — `git add .` không được đẩy lại file này lên web.

## 3. Báo cáo cuối mỗi lần phản hồi

Cuối mỗi lần phản hồi về một lượt sửa `vat-tu-khoa/`, thông báo rõ phiên bản vừa đẩy, ví dụ:

> Đã đẩy bản v1 lên GitHub, đợi khoảng 45 giây rồi nhấn Ctrl+F5 để kiểm tra.

## 4. Ghi chú khác

- Luôn kéo bản mới nhất trước khi sửa (`git pull` fast-forward) vì bản trên GitHub có thể mới hơn bản trên máy này.
- Không sửa file trùng với việc đang giao dở; kiểm tra kỹ bằng cách chạy thử trước khi commit.
- Các thay đổi ngoài `vat-tu-khoa/` (ví dụ sửa chính file `AGENTS.md` này) vẫn commit/push bình thường,
  nhưng chỉ tăng nhãn phiên bản khi có sửa trong `vat-tu-khoa/`.
