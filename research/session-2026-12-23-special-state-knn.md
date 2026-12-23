# LotoLab — Quy tắc từ giải ĐB kỳ trước, tần suất theo thứ × từng số và kNN trạng thái (23/12/2026)

**Trạng thái:** nghiên cứu khám phá có chia thời gian; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

Ba hướng chưa thử có cho thông tin dự báo kỳ sau không?

1. Quy tắc dân gian moi số từ giải Đặc biệt kỳ trước (số đề, đảo, bóng số).
2. Tần suất từng số theo từng thứ trong tuần (học 2005–2016).
3. Mô hình láng giềng gần nhất: tìm 100 kỳ quá khứ có tập 27 số giống kỳ trước nhất (Jaccard), rồi lấy tần suất xuất hiện ở kỳ ngay sau các kỳ đó.
4. Kiểm tra bổ sung: số kép 00, 11, …, 99 có xuất hiện khác số thường không, và kỳ trước có kép thì kỳ sau có kép nhiều hơn không.

## Phương pháp

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ (ĐB + G1–G7).
- Mã tái chạy: `node research/special-state-knn-2026-12-23.js path/to/xsmb-2-digits.csv` (khoảng 7 giây).
- Chia thời gian cố định: **học** 2005-10-01 → 2016-12-31 (chỉ dùng ước lượng tham số); **kiểm tra** 2017-01-01 → 2022-12-31 (2.145 kỳ); **holdout** 2023-01-01 → 2026-12-22 (1.436 kỳ).
- Mỗi kỳ chỉ dùng dữ liệu trước kỳ mục tiêu; chọn Top 10 số. Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả kỳ mục tiêu. Mốc ngẫu nhiên: 10 × 23,77% = **2,377 số/kỳ**.

## Mô hình

1. `special_rule10`: từ số đề `ab` kỳ trước lấy theo thứ tự ưu tiên cố định: `ab`, `ba`, bóng `m(a)m(b)`, bóng `m(b)m(a)` với `m(x) = (x+5) mod 10`, rồi `a m(b)`, `m(a) b`, `b m(a)`, `m(b) a`, `aa`, `bb`, …, tối đa 10 số khác nhau, thiếu thì bù từ 00 tăng dần.
2. `weekday_number`: xác suất xuất hiện của từng số theo từng thứ, ước lượng trên 2005–2016, làm trơn 200 quan sát tương đương về tỷ lệ nền.
3. `knn_state`: k = 100 láng giềng gần nhất theo Jaccard của tập 27 số, chỉ xét kỳ `j ≤ t−2` để kỳ kế tiếp của láng giềng luôn nằm trước kỳ mục tiêu; điểm = tần suất trúng ở kỳ kế tiếp của láng giềng, làm trơn 100 quan sát tương đương.
4. `fixed_00_09`: đối chứng chọn cố định 00–09.

## Kết quả

| Mô hình | Kiểm tra 2017–2022: trúng/kỳ | Chênh | CI 95% | Holdout 2023–2026: trúng/kỳ | Chênh | CI 95% | z (holdout) | p hai phía |
|---|---:|---:|---|---:|---:|---|---:|---:|
| special_rule10 | 2,423 | +0,046 | [−0,009; +0,101] | 2,371 | −0,006 | [−0,072; +0,059] | −0,18 | 0,85 |
| weekday_number | 2,382 | +0,005 | [−0,049; +0,060] | 2,416 | +0,040 | [−0,027; +0,106] | +1,18 | 0,24 |
| knn_state | 2,385 | +0,009 | [−0,045; +0,062] | 2,370 | −0,007 | [−0,073; +0,060] | −0,20 | 0,84 |
| fixed_00_09 | 2,357 | −0,020 | [−0,073; +0,034] | 2,322 | −0,054 | [−0,122; +0,014] | −1,56 | 0,12 |

- `special_rule10` nhích dương ở giai đoạn kiểm tra nhưng đổi dấu ở holdout: không tái lập, phù hợp chọn lọc ngẫu nhiên.
- `weekday_number` dương nhẹ ở holdout nhưng CI chứa 0 và không có ở giai đoạn kiểm tra.
- `knn_state` gần như trùng mốc ngẫu nhiên ở cả hai giai đoạn, kể cả khi đã làm trơn mạnh.

## Số kép và thứ trong tuần

- Số kép: 18.327 lượt trúng trong 7.652 kỳ (tỷ lệ mỗi số kép 23,95%) so với số thường 164.117 lượt (23,83%); z = 0,25: không khác.
- 7.213/7.652 kỳ có ít nhất một số kép (94,26%). Khi kỳ trước có kép, kỳ sau có kép 6.795/7.212 lần (94,22%) so với mốc 94,26%: không phụ thuộc kỳ trước.
- Số kỳ theo thứ: CN 1.092, T2 1.093, T3 1.094, T4 1.093, T5 1.094, T6 1.094, T7 1.092; χ² = 0,00 (df 6), phù hợp chia đều (nguồn không khuyết ngày quay theo thứ).

## Kết luận

- Cả ba mô hình mới đều không vượt mốc ngẫu nhiên 2,377 số/kỳ một cách ổn định; mọi khoảng 95% đều chứa 0.
- Không có bằng chứng mới đủ chuẩn để thay đổi thuật toán. Giữ nguyên trọng số 40/25/20/15, EGM 15%, giao diện và Supabase.
- Nguồn CSV vẫn dừng ở 2026-12-22; sổ theo dõi tiến cứu hội tụ–phân kỳ giữ 0 bản ghi.

## Tổng hợp các hướng đã thử đến 23/12/2026

Tần suất theo cửa sổ; chọn số ít xuất hiện; tần suất suy giảm; áp lực gan; EGM; mô hình tổng hợp hai tâm cụm + tâm ảo + chu kỳ; hồi quy logistic 16 đặc trưng; ma trận chuyển tiếp giữa hai kỳ; mẫu liền kề, cùng hàng đơn vị, lặp lại; chuyển tiếp theo vị trí giải; hội tụ–phân kỳ (đang theo dõi tiến cứu); trạng thái xuất hiện 2 kỳ liên tiếp; chuyển tiếp theo cặp số cùng kỳ; cấu trúc chữ số hàng chục/hàng đơn vị; quy tắc từ giải ĐB kỳ trước; tần suất từng số theo thứ; láng giềng gần nhất theo trạng thái 27 số; số kép. Chưa hướng nào vượt đối chứng ngẫu nhiên một cách ổn định.
