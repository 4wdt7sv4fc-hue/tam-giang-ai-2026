TAM GIANG AI – WEBSITE 24 ĐỊA ĐIỂM

Các tệp:
- index.html
- style.css
- script.js

Cách cập nhật:
1. Sao lưu thư mục website hiện tại.
2. Thay file script.js cũ bằng script.js trong gói này.
3. Giữ nguyên index.html và style.css hiện tại (hai file được đóng kèm để tiện đồng bộ).
4. Mở website bằng Live Server hoặc triển khai lại thư mục lên hosting.

Nội dung cập nhật:
- Giữ nguyên TG001–TG009.
- Bổ sung TG010–TG024 từ bảng DANH_SACH_DIA_DIEM trong file Excel.
- Danh sách thẻ địa điểm và lựa chọn địa điểm trong AI Smart Route dùng chung mảng dữ liệu 24 điểm.
- Bản đồ Leaflet có 24 ghim; dữ liệu popup có phần dự phòng lấy từ dữ liệu trong script.js nếu Google Sheets chưa tải được hoặc chưa cập nhật.
- Tọa độ TG010–TG024 được đọc từ bảng Excel và cần được kiểm tra lại trên thực địa trước khi dùng điều hướng hoặc tổ chức chuyến đi.
- Các địa điểm có ghi chú cần liên hệ/xin phép hoặc chưa xác minh khả năng hoạt động vẫn giữ nguyên cảnh báo trong mô tả.

Lưu ý:
- Gói này cập nhật mã nguồn website ở mức frontend. Chưa tự động đẩy code lên GitHub/Render.
- Không thay đổi backend Flask hoặc API Gemini.
