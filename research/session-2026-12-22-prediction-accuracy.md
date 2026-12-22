# LotoLab — Độ chính xác thực tế của bộ số dự đoán đã khóa (22/12/2026)

**Trạng thái:** đo mô tả trên dữ liệu đã xảy ra; không thay đổi thuật toán, trọng số hay logic dự đoán.

## Nguồn và phương pháp

- CSV: `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ hợp lệ, 2005-10-01 đến 2026-12-22; mỗi kỳ 27 kết quả hai số cuối (ĐB + 26 vị trí G1–G7).
- Bộ dự đoán: bảng `lotolab_daily_predictions` (Supabase), chỉ đọc. Mỗi bản ghi có `prediction_date` (YYYY-MM-DD) và `payload.ranked` (danh sách số đã khóa).
- Đối chiếu: bộ số dự đoán ngày D được so với 27 kết quả của kỳ quay ngày D. Một số tính là trúng nếu xuất hiện ít nhất một lần trong 27 kết quả; một số trúng nhiều lần vẫn tính một lần.
- Mốc ngẫu nhiên: mỗi số có xác suất xuất hiện ít nhất một lần trong 27 kết quả là `1 - 0,99^27 = 0,237657` (23,8%). Với bộ k số, kỳ vọng trúng ngẫu nhiên là `k × 0,237657`.
- Mã tái lập: `research/prediction-accuracy-2026-12-22.js`; chạy `node research/prediction-accuracy-2026-12-22.js path/to/xsmb-2-digits.csv`.

## Kết quả 1 — Bộ số dự đoán chính đã khóa

- 17 bộ dự đoán đã có kỳ quay tương ứng để đối chiếu: 2026-12-05 → 2026-12-22. Không có bộ nào bị bỏ vì thiếu kết quả.
- Số bộ số trung bình: **14,41 số/kỳ**.
- Số trúng trung bình (số khác nhau trong bộ dự đoán xuất hiện trong 27 kết quả): **2,94 số/kỳ**.
- Kỳ vọng ngẫu nhiên tương ứng: **3,43 số/kỳ**. Chênh lệch **−0,48 số/kỳ**; CI 95% xấp xỉ **−1,46 → +0,49** (chứa 0).
- Tỷ lệ số dự đoán trúng: **20,4%** (mốc ngẫu nhiên 23,8%).
- Số kỳ có ít nhất 1 số trúng: **16/17 = 94%**.

| Ngày | Dự đoán | Trúng | Các số trúng |
|---|---:|---:|---|
| 2026-12-05 | 15 | 0 | — |
| 2026-12-06 | 15 | 2 | 82, 31 |
| 2026-12-07 | 15 | 4 | 04, 48, 49, 08 |
| 2026-12-08 | 13 | 2 | 04, 07 |
| 2026-12-09 | 13 | 2 | 55, 16 |
| 2026-12-10 | 14 | 2 | 61, 58 |
| 2026-12-11 | 14 | 7 | 57, 49, 19, 53, 48, 65, 62 |
| 2026-12-12 | 14 | 2 | 19, 24 |
| 2026-12-14 | 14 | 3 | 95, 97, 46 |
| 2026-12-15 | 14 | 4 | 57, 55, 19, 04 |
| 2026-12-16 | 15 | 1 | 11 |
| 2026-12-17 | 15 | 3 | 08, 48, 54 |
| 2026-12-18 | 14 | 1 | 97 |
| 2026-12-19 | 16 | 3 | 24, 27, 23 |
| 2026-12-20 | 16 | 8 | 04, 49, 01, 97, 42, 95, 48, 05 |
| 2026-12-21 | 14 | 4 | 29, 24, 08, 35 |
| 2026-12-22 | 14 | 2 | 21, 23 |

Diễn giải: mẫu rất ngắn (17 kỳ), dao động lớn (0 đến 8 số trúng/kỳ). Kết quả trung bình thấp hơn kỳ vọng ngẫu nhiên nhưng khoảng tin cậy chứa 0, nên chưa thể kết luận tốt hơn hay kém hơn ngẫu nhiên.

## Kết quả 2 — Walk-forward Top 10 số xác suất tham khảo

Mỗi ngày chọn Top 10 theo tần suất của đúng cửa sổ quy định, chỉ dùng các kỳ trước kỳ mục tiêu; đánh giá trên 1.000 kỳ gần nhất (2024-03-20 → 2026-12-22). Outcome giống mục 1 (27 kết quả, số khác nhau).

| Cửa sổ | Số trúng/kỳ | Tỷ lệ trúng | Mốc ngẫu nhiên | Chênh lệch | CI 95% chênh lệch |
|---|---:|---:|---:|---:|---:|
| Toàn bộ lịch sử | 2,327 | 23,3% | 2,377 | −0,050 | [−0,131; +0,032] |
| 365 kỳ | 2,407 | 24,1% | 2,377 | +0,030 | [−0,046; +0,107] |
| 30 kỳ | 2,469 | 24,7% | 2,377 | +0,092 | [+0,016; +0,169] |

Cửa sổ 30 kỳ có chênh lệch dương nhẹ trong giai đoạn này (+0,09 số/kỳ, tương đương +0,9 điểm phần trăm tỷ lệ trúng). Đây là kết quả so sánh nhiều cửa sổ, hiệu ứng nhỏ và không được dùng để đổi thuật toán; cần xác nhận tiến cứu mới trước khi diễn giải là lợi thế.

## Thay đổi giao diện

- Thêm thẻ **“Độ chính xác dự đoán”** trong mục Dự đoán (`index.html`):
  - Hiển thị 4 chỉ số cho các bộ số dự đoán đã khóa: trúng trung bình mỗi kỳ, tỷ lệ số dự đoán trúng, tỷ lệ kỳ có ít nhất 1 số trúng, chênh lệch so mốc ngẫu nhiên kèm khoảng 95%.
  - Bảng 10 kỳ đối chiếu gần nhất: ngày, số lượng dự đoán, số trúng, các số trúng.
  - Tự tính khách hàng (phía trình duyệt) từ dữ liệu kỳ và bảng dự đoán đã khóa; không ghi đè dữ liệu, không đổi mô hình.
  - Kèm một dòng đối chiếu walk-forward Top 10 tần suất cửa sổ 365 kỳ trên 1.000 kỳ gần nhất.
  - Ghi rõ đây là thống kê lịch sử mẫu ngắn, không phải bảo đảm cho kỳ sau và không phải xác suất đã hiệu chuẩn.
- Không thay đổi thuật toán, trọng số 40/25/20/15, EGM 15%, danh sách số hôm nay hay dữ liệu Supabase.
