# LotoLab — Dự báo bậc hai, cặp số cùng kỳ và cấu trúc chữ số (23/12/2026)

**Trạng thái:** nghiên cứu khám phá có chia thời gian; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

Hai kỳ gần nhất (trạng thái xuất hiện 2 kỳ liên tiếp) và cặp số cùng xuất hiện trong kỳ trước có cho thông tin dự báo kỳ sau không? Ngoài ra, hàng chục và hàng đơn vị của kết quả có phân bố đều và độc lập giữa các kỳ không?

## Phương pháp

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ (ĐB + G1–G7).
- Mã tái lập: `research/second-order-and-digit-2026-12-23.js`; chạy `node research/second-order-and-digit-2026-12-23.js path/to/xsmb-2-digits.csv`.
- Chia thời gian cố định: **học** 2005-10-01 → 2016-12-31 (chỉ giai đoạn này ước lượng tham số); **kiểm tra** 2017-01-01 → 2022-12-31 (2.145 kỳ); **holdout** 2023-01-01 → 2026-12-22 (1.436 kỳ).
- Mỗi kỳ chỉ dùng các kỳ trước kỳ mục tiêu; chọn Top 10 số điểm cao nhất. Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả kỳ mục tiêu. Mốc ngẫu nhiên: 10 × 23,77% = **2,377 số/kỳ**.

## Phần A — Cấu trúc chữ số (toàn bộ 7.652 kỳ)

| Kiểm tra | Quan sát | Kỳ vọng/chữ số | χ² (df 9) | Kết luận |
|---|---:|---:|---:|---|
| Hàng đơn vị, 27 kết quả | 206.604 lượt; thấp 20.454, cao 21.066 | 20.660,4 | 16,84 | Phù hợp phân bố đều (p ≈ 0,05) |
| Hàng chục, 27 kết quả | 206.604 lượt; thấp 20.495, cao 20.846 | 20.660,4 | 5,92 | Phù hợp phân bố đều |
| Đơn vị giải ĐB | 7.652 lượt; thấp 735, cao 797 | 765,2 | 4,52 | Phù hợp phân bố đều |
| Hàng chục giải ĐB | 7.652 lượt; thấp 724, cao 803 | 765,2 | 9,68 | Phù hợp phân bố đều |

- Tự tương quan bậc 1 (kỳ liền kề) của số lượt mỗi chữ số: hàng đơn vị trung bình **+0,0058**, hàng chục **+0,0107**; sai số chuẩn nếu độc lập là 0,0114. Tất cả 20 giá trị theo từng chữ số nằm trong khoảng −0,004 đến +0,026: không có dấu hiệu kỳ trước ảnh hưởng kỳ sau.

## Phần B — Mô hình dự báo

1. `order2_state`: mỗi số thuộc một trong 4 trạng thái ở 2 kỳ gần nhất (xuất hiện cả hai; chỉ kỳ gần nhất; chỉ kỳ trước đó; không xuất hiện). Xác suất trúng kỳ sau theo trạng thái, học trên 2005–2016 (làm trơn yếu 50 quan sát tương đương): 0,2408; 0,2391; 0,2383; 0,2384 — gần như trùng nhau và trùng tỷ lệ nền 0,2377.
2. `pair_transition_sum`: với mỗi cặp số cùng xuất hiện ở kỳ trước, ước lượng P(số v xuất hiện kỳ sau | cặp đó), làm trơn về tỷ lệ nền với 100 quan sát tương đương; điểm của v = trung bình trên các cặp của kỳ trước. Đủ 4.950/4.950 cặp xuất hiện trong giai đoạn học.
3. `pair_transition_max`: điểm của v = xác suất cao nhất từ một cặp của kỳ trước.
4. `fixed_00_09`: đối chứng chọn cố định 00–09.

| Mô hình | Kiểm tra 2017–2022: trúng/kỳ | Chênh | CI 95% | Holdout 2023–2026: trúng/kỳ | Chênh | CI 95% | Tỷ lệ trúng holdout |
|---|---:|---:|---|---:|---:|---|---:|
| order2_state | 2,394 | +0,017 | [−0,038; +0,072] | 2,376 | −0,001 | [−0,066; +0,065] | 23,8% |
| pair_transition_sum | 2,396 | +0,020 | [−0,035; +0,075] | 2,361 | −0,016 | [−0,082; +0,050] | 23,6% |
| pair_transition_max | 2,346 | −0,031 | [−0,086; +0,024] | 2,378 | +0,002 | [−0,065; +0,068] | 23,8% |
| fixed_00_09 | 2,357 | −0,020 | [−0,073; +0,034] | 2,322 | −0,054 | [−0,122; +0,014] | 23,2% |

## Kết luận

- Không mô hình nào vượt mốc ngẫu nhiên 2,377 số/kỳ ở cả giai đoạn kiểm tra lẫn holdout; mọi khoảng 95% đều chứa 0.
- Trạng thái xuất hiện 2 kỳ liên tiếp gần như không liên quan tới xác suất trúng kỳ sau (chênh giữa 4 trạng thái dưới 0,003).
- Chuyển tiếp theo cặp số, dù cộng gộp hay lấy cực đại, không cho lợi thế.
- Chữ số hàng chục/hàng đơn vị phân bố đều và không tương quan giữa các kỳ liền kề.
- Kết quả phù hợp với kỳ quay gần như ngẫu nhiên đều và độc lập giữa các kỳ; giữ nguyên thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện và Supabase.

## Tổng hợp các hướng đã thử đến 23/12/2026

Tần suất theo cửa sổ; chọn số ít xuất hiện; tần suất suy giảm; áp lực gan; EGM; mô hình tổng hợp hai tâm cụm + tâm ảo + chu kỳ; hồi quy logistic 16 đặc trưng; ma trận chuyển tiếp giữa hai kỳ; mẫu liền kề, cùng hàng đơn vị, lặp lại; chuyển tiếp theo vị trí giải; hội tụ–phân kỳ (đang theo dõi tiến cứu); trạng thái xuất hiện 2 kỳ liên tiếp; chuyển tiếp theo cặp số cùng kỳ; cấu trúc chữ số hàng chục/hàng đơn vị. Chưa hướng nào vượt đối chứng ngẫu nhiên một cách ổn định.
