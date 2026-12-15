# LotoLab — Phiên nghiên cứu bổ sung 100 vòng

- Ngày chạy: 2026-12-15
- Nguồn: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`
- Commit dữ liệu: `a957444a2ccf431934900bc4cda8ccd0cf9e5079`
- Quy mô: 7.644 kỳ, 2005-10-01 đến 2026-12-14; 26 vị trí G1–G7; giải đặc biệt tách riêng.
- Trạng thái: hoàn thành 100/100 phép kiểm tra và diagnostic.
- Quyết định: giữ nguyên thuật toán, trọng số, ngưỡng và số ứng viên. Các phép thử có phụ thuộc, mang tính thăm dò; không phải 100 giả thuyết độc lập.

## Danh mục 100 vòng

| Vòng | Nội dung |
|---:|---|
| 01–10 | Toàn vẹn dữ liệu, schema, ngày trùng, khoảng lịch, số lặp trong kỳ, chẵn/lẻ, nhóm hàng chục và độ phủ. |
| 11–17 | Xếp hạng tần suất 00–99 trên cửa sổ 30, 60, 120, 365, 730, 1.825 và toàn bộ 7.644 kỳ. |
| 18–20 | Giao top-10 giữa cửa sổ ngắn/dài, tương quan thứ hạng và snapshot top-10 365 kỳ. |
| 21–26 | Walk-forward top-10 trên 365 kỳ cuối với cửa sổ 30, 60, 120, 365, 730, 1.825; không dùng dữ liệu tương lai. |
| 27–33 | Tỷ lệ xuất hiện kỳ kế tiếp theo 7 nhóm khoảng cách kể từ lần xuất hiện gần nhất (gap). |
| 34–41 | Tỷ lệ kỳ kế tiếp sau chuỗi hiện diện liên tục từ 0 đến 7+ kỳ. |
| 42–49 | Tỷ lệ kỳ kế tiếp sau chuỗi vắng mặt liên tục từ 0 đến 7+ kỳ. |
| 50–56 | Top-5 theo từng ngày trong tuần, kèm số kỳ mẫu. |
| 57–66 | Mười cặp đồng xuất hiện nhiều nhất trong lịch sử. |
| 67–72 | Mốc cặp ngẫu nhiên và walk-forward kiểm tra top-10 cặp từ các cửa sổ 30, 60, 120, 365, 730 kỳ trên 100 kỳ cuối. |
| 73–75 | Fit hai cụm vòng tròn trên 730 kỳ gần nhất; khoảng cách tâm, phân bố và số ngày hội tụ/phân kỳ. |
| 76–80 | Tự tương quan của biến động khoảng cách hai tâm tại lag 1, 2, 3, 5, 7. |
| 81 | Độ lớn tuyệt đối và phân vị 10/90 của biến động khoảng cách hai tâm. |
| 82–86 | Walk-forward top-10 với cửa sổ ngắn 7, 14, 30, 60, 120 kỳ. |
| 87–90 | Bootstrap block 10 kỳ cho phần vượt mốc đều của top-10 tại cửa sổ 30, 60, 120, 365. |
| 91–93 | So sánh các cửa sổ walk-forward, độ phân tán kết quả và số cửa sổ vượt mốc tham chiếu. |
| 94–98 | Walk-forward top-5, 10, 15, 20, 25 trên cửa sổ 365 kỳ. |
| 99 | Bootstrap block 30 kỳ cho top-10 cửa sổ 365. |
| 100 | Tổng hợp bằng chứng và quyết định có thay đổi mô hình hay không. |

## Kết quả chính

### 1. Walk-forward top-10

365 kỳ cuối, mỗi dự đoán chỉ sử dụng lịch sử trước ngày tương ứng; đếm trên đủ 26 vị trí, kể cả số trùng:

| Cửa sổ | Lượt/kỳ | Chênh so mốc 2,60 |
|---:|---:|---:|
| 30 | 2,663 | +0,063 |
| 60 | 2,729 | +0,129 |
| 120 | 2,693 | +0,093 |
| 365 | 2,693 | +0,093 |
| 730 | 2,567 | −0,033 |
| 1.825 | 2,627 | +0,027 |

Cửa sổ 60 kỳ tốt nhất trong sáu cửa sổ được thử, nhưng bootstrap block 10 kỳ cho CI 95% [-0,016; +0,271], vẫn chứa 0. Với cửa sổ 365 kỳ, bootstrap block 30 kỳ cho CI 95% [-0,063; +0,288], cũng chứa 0. Đây chưa phải bằng chứng xác nhận lợi thế.

### 2. Gap và chuỗi gan

- Tỷ lệ kỳ kế tiếp theo nhóm gap có mẫu đủ dao động xấp xỉ 22,9–23,5%; không thấy quy luật tăng đều theo số kỳ vắng.
- Nhóm gap 61+ không có quan sát trong chuỗi trạng thái được thống kê, vì vậy không được diễn giải.
- Các nhóm chuỗi hiện diện/vắng dài có cỡ mẫu nhỏ hoặc tỷ lệ không ổn định; không dùng làm trọng số dự đoán.

### 3. Cặp số

- Cặp lịch sử xuất hiện cùng kỳ nhiều nhất: 31–38 (465 kỳ), tiếp theo 52–94 (461) và 03–52 (459).
- Đây là thống kê đồng xuất hiện trên toàn bộ lịch sử, có thiên lệch chọn top sau khi xem dữ liệu; các phép thử top cặp ngắn hạn không được xem là lợi thế xác nhận.

### 4. Hai tâm và hội tụ/phân kỳ

- Fit hai cụm trên 730 kỳ: tâm gần nhất 28,33 và 84,18; khoảng cách tròn 44,15.
- Khoảng cách trung bình 45,317; min 32,63; max 50.
- Có 373 lần khoảng cách thu hẹp, 356 lần mở rộng.
- Tự tương quan lag 1 của Δ khoảng cách là −0,522; lag 2–7 gần 0.
- Đây là đặc tính động học của phép fit hai cụm, chưa chứng minh dự báo được số kỳ sau.

## Kết luận và hành động

- Phát hiện đáng theo dõi: cửa sổ tần suất 60 kỳ có kết quả walk-forward cao nhất trong nhóm được thử.
- Chưa xác nhận lợi thế: các khoảng tin cậy bootstrap đều chứa 0; nhiều phép thử phụ thuộc và có tính thăm dò.
- Không thay đổi trọng số 40/25/20/15, công thức, ngưỡng hoặc số lượng ứng viên.
- Trên web chỉ cập nhật kết quả kiểm định, giới hạn bằng chứng và nhắc rằng điểm xếp hạng không phải xác suất đã hiệu chuẩn.
- Không tuyên bố dự đoán chắc chắn hoặc bảo đảm trúng.

## Giới hạn phương pháp

- Tần suất xếp hạng tính theo số kỳ có xuất hiện ít nhất một lần trong 26 vị trí; walk-forward đếm số lần xuất hiện trên đủ 26 vị trí, kể cả lặp.
- Mốc đều 2,60 cho top-10 là kỳ vọng đơn giản 26 × 10/100.
- Các nhóm gap, streak, weekday, cặp số và hai cụm là thăm dò; không suy ra quan hệ nhân quả.
- Bootstrap block là khoảng bất định thô, chưa thay thế kiểm định đã đăng ký trước và hiệu chỉnh đa kiểm định.
- “100/100 vòng” là hoàn tất 100 phép kiểm tra/diagnostic, không có nghĩa 100 giả thuyết độc lập đều được xác nhận.
