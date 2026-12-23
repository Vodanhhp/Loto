# LotoLab — Cây tăng cường độ dốc, chuyển tiếp từ giải ĐB và trạng thái "nháy" (23/12/2026)

**Trạng thái:** nghiên cứu khám phá có chia thời gian; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

Ba hướng chưa thử có cho thông tin dự báo kỳ sau không?

1. Mô hình phi tuyến (cây quyết định tăng cường độ dốc, gradient boosting) trên 15 đặc trưng quá khứ — khác với hồi quy logistic đã thử trước đây.
2. Quan hệ thực nghiệm từ giải Đặc biệt kỳ trước sang 27 số kỳ sau ("bạc nhớ" học từ dữ liệu, không dùng quy tắc tự đặt).
3. Trạng thái "nháy": số xuất hiện 2 lần trở lên trong kỳ trước có khác số xuất hiện 0 hoặc 1 lần không.

## Phương pháp

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ (ĐB + G1–G7).
- Mã tái chạy: `node research/nonlinear-special-2026-12-23.js path/to/xsmb-2-digits.csv` (khoảng 18 giây).
- Chia thời gian cố định: **học** 2005-10-01 → 2016-12-31 (3.706 kỳ dùng để học); **kiểm tra** 2017-01-01 → 2022-12-31 (2.145 kỳ); **chốt** 2023-01-01 → 2026-12-22 (1.436 kỳ). Không dùng giai đoạn kiểm tra hoặc chốt để chọn tham số.
- Mỗi kỳ chỉ dùng dữ liệu trước kỳ mục tiêu; chọn Top 10 số. Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả kỳ mục tiêu. Mốc ngẫu nhiên: 10 × 23,77% = **2,377 số/kỳ**. CI 95% theo phân phối chuẩn; z và p hai phía.

## Mô hình

1. `gbm_trees`: cây tăng cường độ dốc cho xác suất từng số xuất hiện. 15 đặc trưng quá khứ: tần suất 10/30/90/365 kỳ, độ gan, tần suất suy giảm bán rã 45 kỳ, có xuất hiện kỳ trước, 6 chỉ báo thứ, bình phương độ gan, bình phương tần suất suy giảm. Tham số cố định trước: 60 cây, độ sâu 2, học suất 0,1, tối thiểu 500 dòng mỗi lá, L2 = 1; chia 16 mức theo phân vị giai đoạn học. Học trên 370.600 dòng (3.706 kỳ × 100 số).
2. `special_transition`: xác suất số `v` xuất hiện ở kỳ sau với điều kiện giải ĐB kỳ trước bằng `s`, ước lượng trên 2005–2016 (mỗi `s` có 25–59 kỳ), làm trơn 50 quan sát tương đương về tỷ lệ nền.
3. `multiplicity`: tỷ lệ trúng kỳ sau theo số lần xuất hiện ở kỳ trước (0 / 1 / ≥ 2 lần), ước lượng trên 2005–2016, làm trơn 200 quan sát tương đương. Tỷ lệ học được: 0 lần 23,84%; 1 lần 23,91%; ≥ 2 lần 24,24% (mốc 23,77%).
4. `fixed_00_09`: đối chứng chọn cố định 00–09.

## Kết quả

| Mô hình | Kiểm tra 2017–2022: trúng/kỳ | Chênh | CI 95% | Chốt 2023–2026: trúng/kỳ | Chênh | CI 95% | z (chốt) | p hai phía |
|---|---:|---:|---|---:|---:|---|---:|---:|
| gbm_trees | 2,371 | −0,006 | [−0,061; +0,050] | 2,339 | −0,037 | [−0,103; +0,028] | −1,12 | 0,26 |
| special_transition | 2,388 | +0,012 | [−0,043; +0,067] | 2,330 | −0,047 | [−0,115; +0,022] | −1,33 | 0,19 |
| multiplicity | 2,408 | +0,032 | [−0,022; +0,085] | 2,376 | −0,001 | [−0,067; +0,066] | −0,02 | 0,99 |
| fixed_00_09 | 2,357 | −0,020 | [−0,073; +0,034] | 2,322 | −0,054 | [−0,122; +0,014] | −1,56 | 0,12 |

- `gbm_trees`: Brier ở giai đoạn chốt 0,181362 so với hằng số 0,181649 (nhỉnh hơn 0,000287); ở kiểm tra 0,181531 cũng nhỉnh hơn. Tuy vậy Top 10 lại thấp hơn mốc ngẫu nhiên ở cả hai giai đoạn: mô hình chỉ làm mịn xác suất quanh mức nền, không xếp hạng được số nào tốt hơn số khác.
- `special_transition`: nhích dương ở kiểm tra nhưng đổi dấu ở chốt: không tái lập.
- `multiplicity`: gần như trùng mốc ngẫu nhiên ở cả hai giai đoạn; chênh tỷ lệ học giữa 0 lần và ≥ 2 lần chỉ 0,40 điểm phần trăm, trong sai số.
- Mọi khoảng 95% ở giai đoạn chốt đều chứa 0; không mô hình nào vượt ngẫu nhiên ổn định.

## Kết luận

- Không có bằng chứng mới đủ chuẩn để thay đổi dự đoán. Giữ nguyên thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện và Supabase.
- Kết quả tiếp tục phù hợp với giả thuyết kỳ quay XSMB gần như ngẫu nhiên đều và độc lập giữa các kỳ.
- Nguồn CSV vẫn dừng ở 2026-12-22; sổ theo dõi tiến cứu hội tụ–phân kỳ giữ 0 bản ghi.

## Tổng hợp các hướng đã thử đến 23/12/2026

Tần suất theo cửa sổ; chọn số ít xuất hiện; tần suất suy giảm; áp lực gan; EGM; mô hình tổng hợp hai tâm cụm + tâm ảo + chu kỳ; hồi quy logistic 16 đặc trưng; cây tăng cường độ dốc 15 đặc trưng; ma trận chuyển tiếp giữa hai kỳ; mẫu liền kề, cùng hàng đơn vị, lặp lại; chuyển tiếp theo vị trí giải; hội tụ–phân kỳ (đang theo dõi tiến cứu); trạng thái xuất hiện 2 kỳ liên tiếp; chuyển tiếp theo cặp số cùng kỳ; cấu trúc chữ số hàng chục/hàng đơn vị; quy tắc từ giải ĐB kỳ trước; tần suất từng số theo thứ; láng giềng gần nhất theo trạng thái 27 số; số kép; chuyển tiếp thực nghiệm từ giải ĐB; trạng thái "nháy". Chưa hướng nào vượt đối chứng ngẫu nhiên một cách ổn định.
