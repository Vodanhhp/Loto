# LotoLab — Kiểm định tiếp nối holdout và walk-forward (2026-12-18)

## Snapshot dữ liệu
- Nguồn: `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`.
- Git blob SHA: `c7b3a4f3046c5465cc56e07b243760e7f7b8c914`.
- 683.195 ký tự; 7.647 kỳ; 2005-10-01 đến 2026-12-17; 28 cột.
- Kiểm tra thực thi: 7.647 dòng; 0 dòng lỗi; 0 ngày trùng; 26 vị trí G1–G7 mỗi kỳ nằm trong [00,99]. Không dùng giải Đặc biệt trong 26 vị trí.

## Kiểm định 1 — Temporal holdout chuyển động hai tâm
**Giao thức:** tái thực thi đúng logic trong `research/temporal-holdout-center-motion.js`: hai cung vòng tròn liên tiếp tối thiểu SSE (mỗi cung ≥2 quan sát), ghép nhãn hai tâm bằng tổng khoảng cách vòng tròn nhỏ nhất; dùng dịch chuyển có dấu từ t→t+1 để dự phóng thêm một bước tới t+2; bán kính 5; so với tâm đứng yên tại t+1 và kỳ vọng đều theo đúng độ phủ. Holdout mục tiêu từ 2017-01-01. Bootstrap cặp theo block vòng tròn độ dài 30, 10.000 lần, seed 20261206.

| Chỉ số | Kết quả |
|---|---:|
| Số kỳ mục tiêu holdout | 3.576 |
| Dự phóng tâm chuyển động | 5,1504 hit/kỳ |
| Tâm đứng yên | 5,2385 hit/kỳ |
| Kỳ vọng đều theo độ phủ | 5,2071 hit/kỳ |
| Chênh lệch dự phóng − đứng yên | −0,0881 hit/kỳ |
| CI 95% block bootstrap | [−0,1896; +0,0112] |
| Ngày dự phóng tốt hơn / kém hơn / hòa | 1.462 / 1.562 / 552 |

**Kết luận:** dịch chuyển tâm không vượt tâm đứng yên; khoảng tin cậy chứa 0. Trung bình dự phóng cũng thấp hơn mốc đều theo độ phủ. Không có bằng chứng lợi thế dự báo. Đây là holdout hồi cứu; ý tưởng phân tích đã được khám phá trước khi khóa cách chia, nên không phải thử nghiệm prospective hoàn toàn độc lập.

## Kiểm định 2 — Walk-forward top-10, 365 kỳ cuối
Mỗi ngày dùng riêng lịch sử trước ngày đó; đếm số lần top-10 xuất hiện trong 26 vị trí. Mốc đều là 2,60 hit/kỳ. CI 95% bằng bootstrap cặp theo block vòng tròn 30 ngày, 10.000 lần; seed cố định theo từng cửa sổ.

| Cửa sổ lịch sử | Hit/kỳ | Chênh so với 2,60 | CI 95% block bootstrap |
|---:|---:|---:|---:|
| 30 | 2,6082 | +0,0082 | [−0,1781; +0,1973] |
| 60 | 2,6630 | +0,0630 | [−0,0795; +0,2027] |
| 120 | 2,6986 | +0,0986 | [−0,0603; +0,2658] |
| 365 | 2,7233 | +0,1233 | [−0,0603; +0,3068] |
| 730 | 2,6411 | +0,0411 | [−0,1151; +0,2000] |
| 1.825 | 2,6466 | +0,0466 | [−0,1178; +0,2055] |

**Kết luận:** các cửa sổ đều có CI chứa 0; không xác nhận lợi thế top-10. Đây là hit-count/ranking, không phải xác suất đã hiệu chuẩn. Bootstrap không tự loại bỏ thiên lệch do lựa chọn nhiều cửa sổ và nhiều mô hình.

## Kiểm tra khả năng tiếp tục nghiên cứu prospective +4
- Mốc đóng băng đã ghi trong audit: sau 2026-12-09.
- Dữ liệu sau mốc hiện có 8 kỳ (10–17/12); chỉ có 4 mốc đủ bốn kỳ tương lai liên tiếp (10–13/12).
- Giao thức yêu cầu 200 kỳ calibration và 300 kỳ confirmation; hiện chưa đủ điều kiện. Không mở outcome confirmation và không tạo bộ số thử nghiệm.

## Tiến độ và quyết định
- Tiến độ tally trước phiên: 85/100 mục có kết quả thực thi.
- Bổ sung một phép kiểm định holdout thực thi được trong phiên này; tally có kết quả: **86/100**. Các mục chưa đủ điều kiện vẫn giữ trạng thái bị chặn/chưa chạy, không tính là hoàn thành.
- Không thay đổi thuật toán, trọng số 40/25/20/15, ngưỡng hay giao diện Dự đoán.
- Không phát hành bộ số dự đoán mới: chưa có lợi thế holdout đáng tin cậy, CI đều chứa 0 và prospective +4 chưa đủ mẫu.
- Đây là cập nhật tài liệu nghiên cứu trên nhánh `main`; không thay đổi giao diện live và không triển khai production.

## Mã tái lập
- `research/temporal-holdout-walkforward-followup-2026-12-18.js`
- Chạy: `node research/temporal-holdout-walkforward-followup-2026-12-18.js path/to/xsmb-2-digits.csv`
- Script khóa số dòng/schema của snapshot 7.647 kỳ để tránh vô tình chạy trên một phiên bản dữ liệu khác.
