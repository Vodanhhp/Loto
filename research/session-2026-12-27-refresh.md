# LotoLab — phiên kiểm tra 27/12/2026

## Phạm vi và an toàn
- Repository: `Vodanhhp/Loto`, branch `main`.
- Chỉ nghiên cứu; không thay đổi thuật toán, trọng số, UI/web hoặc production.
- Đã đọc `MODEL_CORE_PRINCIPLES.md` và master ledger 100 vòng. Ledger hiện vẫn ghi 85 đánh giá, 14 bị chặn, vòng 62 không áp dụng. Không tự tăng tally hoặc đánh dấu các vòng hai tâm/null hoàn thành.
- Không tìm thấy preregistration độc lập có thể xác định chắc chắn trong các tệp đã kiểm tra; không tự tạo giao thức thay thế.

## Nguồn và phiên bản
- CSV: `data/xsmb-2-digits.csv`, blob SHA `07ebb1d2c168e8bbff667151cbb310fc388ef428`.
- 7.658 kỳ, 2005-10-01 đến 2026-12-25; 28 cột, 27 giá trị số/kỳ (ĐB + 26 vị trí G1–G7).
- Kiểm tra bằng mã JS thực thi trong phiên: mọi dòng có 28 cột, ngày đúng định dạng, giá trị 0–99; 0 dòng sai, 0 ngày trùng, 22 khoảng trống lịch, 98 ngày lịch thiếu. Không nội suy.
- Mã phân tích đã kiểm tra: `research/session-2026-12-26-refresh.js`, blob SHA `a469d78e05de8fc2712522d4cb25ffd7dc942077`. Mã này là mã audit/baseline/walk-forward trước đó; phiên này bổ sung phép tính trực tiếp trên snapshot đã fetch, không sửa mã nguồn mô hình.

## Kết quả tính lại
- Top-10 cửa sổ 30: 04, 97, 19, 32, 66, 08, 54, 71, 93, 01.
- Walk-forward mở rộng 1.000 kỳ, mỗi kỳ chỉ dùng dữ liệu quá khứ; hits/kỳ theo cửa sổ: 30=2.349, 60=2.369, 120=2.349, 365=2.353, 730=2.32, 1825=2.318.
- Mức nền lý thuyết theo 27 lượt rút và Top-10: 2.37657 số khác nhau/kỳ. Kết quả mô tả trên không cho thấy cửa sổ ngắn vượt nền một cách nhất quán; chưa hiệu chỉnh đa kiểm định, không kết luận lợi thế.

## Chấm tiến cứu ngày 27/12/2026
- Hai nguồn độc lập công bố cùng bảng: Tradeline cập nhật 18:35 và TT Xổ Số cập nhật 18:34. ĐB 91568; 27 kết quả hai chữ số: 68, 81, 74, 41, 96, 90, 20, 07, 82, 16, 34, 27, 82, 88, 62, 25, 15, 31, 08, 57, 29, 53, 98, 07, 39, 59, 65.
- Top-10 30 kỳ đã tính từ CSV đến 25/12: 04, 97, 19, 32, 66, 08, 54, 71, 93, 01. Giao với 27 lượt kết quả: 08; 1/10 số trong Top-10 xuất hiện ít nhất một lần.
- Đây là một kỳ đơn lẻ, chỉ dùng chấm tiến cứu, không cập nhật CSV chuẩn và không tạo bằng chứng hiệu quả.

## Sổ 100 vòng
- 01–10: kiểm tra cấu trúc, ngày, giá trị, trùng và khoảng trống đã chạy trên snapshot; không có đối chiếu chính thức với nguồn CSV upstream trong phiên.
- 11–20: baseline nhiều cửa sổ và walk-forward đã tính lại; các thống kê mô tả ghi ở trên.
- 21–90: không chạy lại trong phiên này; giữ nguyên trạng thái lịch sử/blocked của master ledger.
- 91–97: walk-forward 1.000 kỳ tính lại; chưa chạy calibration đầy đủ, holdout khóa riêng hoặc hiệu chỉnh đa kiểm định.
- 98–100: blocked — chưa có calibration/so sánh holdout đã đăng ký đủ điều kiện.
- Không cộng các lần chạy lại vào tally 85/100 hiện hữu; 14 blocked, 1 N/A vẫn giữ nguyên.

## Kết luận
Không có bằng chứng mới đủ mạnh để thay đổi mô hình. Giữ nguyên trọng số 40/25/20/15, EGM shadow 15%, logic hai tâm và toàn bộ production. Không phát hành bộ số thử nghiệm vì kết quả nghiên cứu chưa vượt qua kiểm định holdout/đối chứng cần thiết.
