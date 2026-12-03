# LotoLab — Thống kê XSMB 2 số cuối

Ứng dụng tập trung vào xổ số miền Bắc, chỉ phân tích hai số cuối của các giải. Giải Đặc biệt có bộ thống kê riêng, độc lập với bảng lô tô.

## Dữ liệu lịch sử

Nguồn chính: [khiemdoan/vietnam-lottery-xsmb-analysis](https://github.com/khiemdoan/vietnam-lottery-xsmb-analysis), tệp [xsmb-2-digits.csv](https://github.com/khiemdoan/vietnam-lottery-xsmb-analysis/blob/main/data/xsmb-2-digits.csv).

- Kho CSV đang chứa **7.631 kỳ**, từ **01/10/2005 đến 01/12/2026** (theo nội dung tệp đã kiểm tra).
- CSV có các cột ngày, 2 số cuối giải Đặc biệt và 2 số cuối của các giải còn lại.
- Frontend tải trực tiếp CSV từ GitHub Raw khi mở trang; không cần nhập tay hay dùng dữ liệu giả lập.
- Kho GitHub là nguồn dữ liệu bên ngoài; ngày cập nhật thực tế phụ thuộc lần cập nhật của kho nguồn.

## Phạm vi thống kê

- Lô tô 00–99: tần suất, lô nóng, lô gan, theo dõi các cửa sổ 7/30/60 kỳ hoặc toàn bộ dữ liệu.
- Giải Đặc biệt: tần suất riêng 00–99, số ĐB gan, lịch sử hai số cuối ĐB.
- Sổ kết quả: ngày quay, hai số cuối ĐB và 27 số cuối trong ngày.
- Chỉ hỗ trợ XSMB; không có xổ số miền Trung hoặc miền Nam.

## Chạy thử

Mở `index.html` bằng trình duyệt hoặc triển khai lên Vercel/GitHub Pages. Cần kết nối mạng để tải CSV từ GitHub Raw.

## Lưu ý

Thống kê chỉ mô tả kết quả quá khứ, không dự báo hay bảo đảm kết quả tương lai. Dữ liệu lịch sử cần được đối chiếu với nguồn kết quả chính thức nếu dùng cho mục đích tra cứu quan trọng.
