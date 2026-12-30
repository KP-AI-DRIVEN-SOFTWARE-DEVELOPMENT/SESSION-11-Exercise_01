# Báo cáo TDD — Bài 07 (`one-room-per-person`)

## 1. Quy tắc xử lý đặt lặp hằng tuần
- Kiểm tra toàn bộ các tuần trước khi lưu. Nếu bất kỳ tuần nào bị trùng lịch của người đặt → **từ chối toàn bộ** (`all-or-nothing`, HTTP `409`), không tạo lịch dở dang.

## 2. Kết quả kiểm tra làm yếu quy tắc (Mutation Check)
- Thử làm yếu hàm `hasOwnerOverlap` từ `b.start_time < endTime && b.end_time > startTime` thành chỉ so giờ bắt đầu `b.start_time === startTime`:
  - Test **2** (`09:30–10:30` chồng `09:00–10:00`) → **Đỏ (bắt được lỗi)**.
  - Test **5** (`08:30–10:30` bao trọn `09:00–10:00`) → **Đỏ (bắt được lỗi)**.
- Sau khi giữ đúng điều kiện `b.start_time < endTime && b.end_time > startTime`: **5/5 test xanh**.

## 3. Câu báo lỗi phân biệt rõ nguyên nhân
- Trùng phòng: `"Phòng đã có người đặt trong giờ này"` (`409`).
- Trùng lịch cá nhân (khác phòng): `"Bạn đã có lịch đặt khác trong khung giờ này"` (`409`).
