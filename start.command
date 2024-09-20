
#!/bin/bash
# Chuyển đến thư mục chỉ định
cd /Users/basushi/Documents/Dev_App/AppQuanLyDangKyGgSheet

# Kiểm tra nếu lệnh cd thành công
if [ $? -eq 0 ]; then
  echo "Chuyển đến thư mục thành công, bắt đầu npm start..."

  # Chạy npm start trong nền
  npm start &

  # Kiểm tra nếu npm start chạy thành công
  if [ $? -eq 0 ]; then
    echo "npm start đã bắt đầu, mở trình duyệt..."
    
    # Đợi 3 giây để đảm bảo ứng dụng khởi động (có thể điều chỉnh thời gian chờ)
    sleep 3

    # Mở trình duyệt và điều hướng đến localhost:3000
    open http://localhost:3000
  else
    echo "npm start không thành công, kiểm tra lại lệnh."
    exit 1
  fi
else
  echo "Không thể chuyển đến thư mục, kiểm tra lại đường dẫn."
  exit 1
fi
