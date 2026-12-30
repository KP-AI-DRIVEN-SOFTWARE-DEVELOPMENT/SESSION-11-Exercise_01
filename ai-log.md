# Nhật ký giao việc (Bài 07 — TDD)

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Viết `docs/specs/one-room-per-person.md` và `test/one-room-per-person.test.js` trước rồi dừng. | Tạo đủ 5 tiêu chí và 5 test đơn vị (đường đúng, chồng giờ, liền kề, đã hủy, bao trọn). | Chạy test khi chưa có code (đỏ vì thiếu `booking-rules.js`). |
| 2 | Viết code `server/booking-rules.js` và nối vào `POST /api/bookings` trong `server/index.js`, không sửa test. | Thêm `hasOwnerOverlap` và trả HTTP `409` với câu báo lỗi riêng cho trùng lịch cá nhân. | Chạy `node --test`: **5/5 qua**. |
| 3 | Thử làm yếu quy tắc thành chỉ so giờ bắt đầu rồi chạy lại test. | Test 2 và Test 5 fail ngay lập tức. | Khôi phục điều kiện đúng, chạy lại `node --test`: **5/5 qua**. |

## 2. Một chỗ agent làm lệch, làm thiếu hoặc tự đoán
- Lệch gì: Không có lệch ở bản cuối; cả 5 test đều xanh sau khi kiểm tra mutation.
- Đã xử lý và kiểm lại ra sao: Lưu kết quả chạy test tại `evidence/test-output.txt`.
