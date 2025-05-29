# Version 1.0.0

- Mục tiêu: xây dựng một app full marketing cho công ty cô Trang đẹp nhất vũ trụ.

## Nhiệm vụ ban đầu

- ✅ cài gói pg để dùng với postgress, test thử xem nó chạy không nhé.
- ✅thiét lập lại route đẻ chọn nhiều tính năng khác nhau, tính năng mặc định nên là: "Khóa học đang triển khai với route là /current-courses"
- ✅Thêm route: /update-database -> chuyển hóa và cập nhật db postgress từ các file json clients đã đăng kí
  - PHải thiết kế toàn bộ bảng data trên nháp trước để hình dung cấu trúc dữ liệu, rồi từ đó mới build tính năng và logic được.
  - Ở đây, tính năng chính của nó là load data từ dataStore về và đồng bộ vào sql -> tức là các thao tác gởi mail, marketing này nọ ta đều làm dựa trên datas từ sql
  - Bổ sung thêm ngay khi vào route này, thì fetch để độc thông tin lần sync gần nhất

## Build tính năng campaign -> chạy chiến dịch gởi mail.
- Đầu tiên là giao diện tổng:
  - Phía trên là nút "Tạo chiến dịch" -> mover đến page tạo một chiến dịch mới
  - PHía dưới là danh sách chiến dịch đã triển khai -> list thôi, có nút để chuyển đến giao diẹn xem chiến dịch
- GIao diện tạo chiến dịch
  - Đầu tiên phải có hàng nút để lấy từng danh sách email cụ thể
    - ds email khác hàng tiềm năng
    - ds email khách hàng thân thiết
    - ds email khách hàng vip bạc: trên 2 khóa học
    - ds email khách hàng vip vàng: trên 4 khóa học.
  - Nút tạo mã -> fetch lên api xử lý -> đọc bảng chiến dịch, lấy id để tạo mã tương ứng + kèm với một ô input để 

## Version 1.0.1
- Thêm api thay đổi tên học viên, hoặc chỉnh sửa thông tin học viên