# Spec: Một người không giữ hai phòng cùng giờ (`one-room-per-person`)

## Quy tắc nghiệp vụ
1. Một người (`owner`) không được giữ hai lịch chưa hủy (`cancelled_at IS NULL`) chồng khung giờ (`startTime < other.endTime && endTime > other.startTime`) trong cùng một ngày, dù khác phòng.
2. Lịch **liền kề** (ví dụ `09:00–10:00` và `10:00–11:00`) **được phép**.
3. Lịch **đã hủy** (`cancelled_at` khác `null`) **không tính** là trùng.
4. Khi bị từ chối vì chính người đặt đã có lịch khác cùng giờ, trả HTTP `409` với câu báo lỗi riêng: `"Bạn đã có lịch đặt khác trong khung giờ này"` (khác với `"Phòng đã có người đặt trong giờ này"`).
5. **Quyết định với đặt lặp hằng tuần:** kiểm tra toàn bộ các tuần trước khi lưu; nếu **bất kỳ tuần nào** bị vướng lịch của người đặt thì từ chối toàn bộ (`all-or-nothing`, trả `409` và nêu rõ ngày bị trùng) để không tạo lịch dở dang.

## Tiêu chí nghiệm thu
1. **Đường đúng (khác giờ):** Nam đã đặt Phòng Sen `09:00–10:00` ngày `2026-12-14`, đặt thêm Phòng Trúc `11:00–12:00` cùng ngày → được phép (`201`).
2. **Đường từ chối (chồng giờ, khác phòng):** Nam đặt Phòng Trúc `09:30–10:30` ngày `2026-12-14` (chồng `09:00–10:00`) → bị từ chối `409`, báo `"Bạn đã có lịch đặt khác trong khung giờ này"`.
3. **Ranh giới (liền kề):** Nam đặt Phòng Trúc `10:00–11:00` ngày `2026-12-14` (liền kề `09:00–10:00`) → được phép (`201`).
4. **Ranh giới (lịch đã hủy):** Lịch Phòng Sen `09:00–10:00` của Nam đã bị hủy → đặt Phòng Trúc `09:00–10:00` → được phép (`201`).
5. **Đường từ chối (bao trọn / lệch giờ bắt đầu):** Nam đặt Phòng Trúc `08:30–10:30` (bao trọn `09:00–10:00`, khác giờ bắt đầu) → bị từ chối `409` (bắt được lỗi nếu quy tắc chỉ so `startTime === other.startTime`).
