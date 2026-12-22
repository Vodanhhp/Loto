# LotoLab — Hướng nghiên cứu khác: quan hệ số đi kèm và mẫu liền kề (22/12/2026)

**Trạng thái:** nghiên cứu khám phá có chia thời gian; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

Kỳ trước có để lại thông tin cho kỳ sau không? Cụ thể: số kỳ trước có "kéo theo" số nhất định ở kỳ sau (quan hệ đi kèm), hoặc kỳ sau hay có số kề 1 đơn vị, cùng hàng đơn vị, lặp lại, hay theo cùng vị trí giải?

## Phương pháp

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ (ĐB + G1–G7).
- Mã tái lập: `research/companion-pattern-2026-12-22.js`; chạy `node research/companion-pattern-2026-12-22.js path/to/xsmb-2-digits.csv`.
- Chia thời gian cố định, không xáo trộn:
  - **Học:** 2005-10-01 → 2016-12-31 (chỉ giai đoạn này dùng để ước lượng ma trận chuyển tiếp).
  - **Kiểm tra:** 2017-01-01 → 2022-12-31 (2.190 kỳ).
  - **Holdout:** 2023-01-01 → 2026-12-22 (1.436 kỳ).
- Mỗi ngày, từ các số của kỳ ngay trước, chấm điểm cả 100 số rồi chọn Top 10. Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả của kỳ mục tiêu. Mốc ngẫu nhiên: 10 × 23,77% = 2,377 số/kỳ.

## Các mô hình đã thử

1. `transition_sum`: ma trận P(v xuất hiện kỳ sau | s xuất hiện kỳ trước), có làm trơn yếu về tỷ lệ nền; điểm của v = tổng P(s → v) trên các số s của kỳ trước.
2. `transition_max`: điểm của v = xác suất chuyển tiếp cao nhất từ một số kỳ trước tới v.
3. `position_transition`: ma trận chuyển tiếp riêng cho 26 vị trí giải; điểm của v = tổng P(v ở vị trí j | giá trị vị trí j kỳ trước).
4. `neighbor_pm1`: ưu tiên số kề 1 đơn vị (±1 trên vòng 00–99) với số kỳ trước.
5. `same_last_digit`: ưu tiên số cùng hàng đơn vị với số kỳ trước.
6. `repeat_prev`: ưu tiên đúng số đã xuất hiện kỳ trước.
7. `fixed_00_09`: đối chứng chọn cố định 00–09 (không dùng thông tin kỳ trước).

## Kết quả

| Mô hình | Kiểm tra 2017–2022: trúng/kỳ | Chênh | CI 95% | Holdout 2023–2026: trúng/kỳ | Chênh | CI 95% | Tỷ lệ trúng holdout |
|---|---:|---:|---|---:|---:|---|---:|
| transition_sum | 2,363 | −0,013 | [−0,068; +0,041] | 2,373 | −0,004 | [−0,071; +0,063] | 23,7% |
| transition_max | 2,412 | +0,035 | [−0,020; +0,090] | 2,373 | −0,003 | [−0,071; +0,064] | 23,7% |
| position_transition | 2,373 | −0,003 | [−0,058; +0,052] | 2,313 | −0,063 | [−0,128; +0,001] | 23,1% |
| neighbor_pm1 | 2,348 | −0,029 | [−0,084; +0,027] | 2,336 | −0,041 | [−0,106; +0,024] | 23,4% |
| same_last_digit | 2,361 | −0,015 | [−0,069; +0,038] | 2,330 | −0,047 | [−0,115; +0,022] | 23,3% |
| repeat_prev | 2,380 | +0,003 | [−0,050; +0,057] | 2,334 | −0,042 | [−0,110; +0,025] | 23,3% |
| fixed_00_09 | 2,357 | −0,020 | [−0,073; +0,034] | 2,322 | −0,054 | [−0,122; +0,014] | 23,2% |

## Kết luận

- Không mô hình nào vượt mốc ngẫu nhiên 2,377 số/kỳ ở cả giai đoạn kiểm tra lẫn holdout.
- `transition_max` nhỉnh nhẹ ở giai đoạn kiểm tra (+0,035) nhưng mất ở holdout (−0,003): không tái lập.
- Quan hệ "số đi kèm", số kề, cùng hàng đơn vị, lặp lại và chuyển tiếp theo vị trí giải đều không cho thấy thông tin dự báo. Kết quả phù hợp với kỳ quay độc lập giữa các kỳ.
- Không thay đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay dữ liệu Supabase.

## Tổng hợp các hướng đã thử đến 22/12/2026

Tần suất theo cửa sổ; chọn số ít xuất hiện; tần suất suy giảm; áp lực gan; EGM; mô hình tổng hợp hai tâm cụm + tâm ảo + chu kỳ; hồi quy logistic 16 đặc trưng; ma trận chuyển tiếp giữa hai kỳ; mẫu liền kề, cùng hàng đơn vị, lặp lại; chuyển tiếp theo vị trí giải. Chưa hướng nào vượt đối chứng ngẫu nhiên một cách ổn định.
