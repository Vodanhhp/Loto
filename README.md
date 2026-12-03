# LotoLab — Demo thống kê XSMB

Bản demo giao diện thống kê xổ số miền Bắc, viết bằng HTML/CSS/JavaScript thuần để có thể xem ngay mà không cần cài đặt framework.

## Chạy thử

Mở `index.html` trực tiếp bằng trình duyệt hoặc bật GitHub Pages trong Settings → Pages và chọn nhánh `main`, thư mục `/ (root)`.

## Nguồn dữ liệu

- API kết quả mới nhất và phân trang lịch sử: [Tài liệu API Xổ Số VN](https://www.xosovnm.net/nguon-api)
- Endpoint mới nhất: `https://api.xosovnm.net/api/lottery/region/mien-bac?limit=30`
- Endpoint tải cũ: `https://api.xosovnm.net/api/lottery/region/mien-bac/load-more?beforeDate=DD%2FMM%2FYYYY&limit=31`

Ứng dụng thử gọi API trực tiếp từ trình duyệt. Nếu API lỗi hoặc bị giới hạn CORS, giao diện tự chuyển sang dữ liệu giả lập để vẫn xem được bố cục. Dữ liệu giả lập được đánh dấu rõ và không phải kết quả xổ số thật.

## Chức năng hiện có

- Dashboard tổng quan, kết quả kỳ mới nhất
- Sổ kết quả, lọc theo ngày, tải thêm các kỳ cũ
- Tần suất 00–99, chọn 7 / 30 / 60 kỳ hoặc toàn bộ dữ liệu đã tải
- Lô gan theo số kỳ chưa xuất hiện gần nhất
- Responsive cho điện thoại và máy tính

## Ghi chú

Đây là bản demo frontend. Dữ liệu đang nằm trong bộ nhớ trình duyệt; chưa có database, đồng bộ nền hoặc bảo đảm API cung cấp đầy đủ lịch sử tới mốc năm mong muốn. Bước tiếp theo là nhập kho SQLite lịch sử từ 2009 trở đi vào database riêng, kiểm tra đối chiếu và bổ sung tác vụ cập nhật hằng ngày.

Các thống kê mô tả dữ liệu quá khứ, không dự đoán hay bảo đảm kết quả tương lai.
