# App build full stack

    - FE next, BE dùng api next luôn
    - Database thì lưu nội bộ file json trong folder data

# Chú ý quan trọng 😍😍😍

    Trước khi chạy một dự án mới: lên gg tạo một cái form khảo sát -> click vào bảng excel tương ứng của form đó cung cấp, trên url đang load trang excel -> **lấy id của sheet excel này (chuỗi sau /d/id-ne)**

    Trong trang sheetExcel này: nhấn nút share -> thêm vào tk mail để kết nối đến api. Tk mail này nằm trong : folder keys -> file keys...json -> prop client-mail

    Vào projectInput>input.json, thay đổi các giá trị của env cho đúng với dự án: link group zalo, google sheet id, range trong google sheet id chứa các trường dữ liêu ta cần

# Hướng dẫn sử dụng

    Đầu tiên vào app: bấm nút **Lấy ds đăng kí mới nhất** để cập nhật ds người đăng kí trên gg sheet mới nhất. 
    
    Logic ở đây: nó sẽ xử lý lấy ds mới nhất để lưu vào users.json, nếu users.json đã tồn tại users thì nó sẽ so sánh và thêm những users mới vào

    Trong app, khi tiến hành thay đổi trạng thái của 1 / nhiều users -> bấm nút Cập nhật thay đổi để lưu users mới nhất vào db users.json

# Lưu trữ

    Các dự án cũ sẽ được lưu bằng tay (copy/paste vào folder dataStore)
    Dự án chính đang chạy auto lưu và ghi dữ liệu vào folder data
