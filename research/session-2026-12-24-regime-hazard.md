# LotoLab — Đường nguy cơ theo độ gan và trạng thái kỳ trước dự báo kỳ sau (24/12/2026)

**Trạng thái:** nghiên cứu mới, có chia thời gian; cả hai hướng đều null. Không thay đổi mô hình, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.

## Dữ liệu và cách làm

- Nguồn: `data/xsmb-2-digits.csv` (bản đã sửa 24/12/2026) — **7.656 kỳ**, 2005-10-01 → 2026-12-23, 27 kết quả/kỳ (ĐB + G1–G7).
- Mã: `node research/regime-hazard-2026-12-24.js data/xsmb-2-digits.csv research/session-2026-12-24-regime-hazard.json` (vài giây).
- Chia thời gian cố định: **học** đến 2016-12-31 (4.074 kỳ); **kiểm tra** 2017-01-01 → 2022-12-31 (2.145 kỳ); **holdout** 2023-01-01 → 2026-12-23 (1.437 kỳ). Chỉ dùng dữ liệu trước kỳ mục tiêu.
- Mốc ngẫu nhiên mỗi số trong 27 kết quả: `P27 = 1 − 0,99^27 = 0,237657` (23,7657%). Top 10 số: 2,3766 số trúng/kỳ.

## Cập nhật sổ tiến cứu (khóa trước) với kỳ mới 2026-12-23

CSV đã sửa có thêm kỳ 2026-12-23 (sau mốc khóa 2026-12-22), nên hai sổ tiến cứu có bản ghi đầu tiên. 4 kỳ sửa nằm ở 2006–2011, không ảnh hưởng các kỳ này.

| Sổ | Kỳ nguồn | Kỳ mục tiêu | Trạng thái / tập 10 số | Trúng | Mốc |
|---|---|---|---:|---:|
| Hội tụ–phân kỳ (`convergence-prospective-ledger.json`) | 2026-12-22 (ΔS3 = +1, S = 48) | 2026-12-23 | trạng thái `mid` (không tính vào nhóm phân kỳ) | 2 (35, 38) | 2,3766 |
| Lag 10 (`lag10-prospective-ledger.json`) | 2026-12-13 | 2026-12-23 | 08, 86, 70, 63, 94, 31, 74, 52, 49, 03 | 2 (08, 52) | 2,3766 |

- Sổ hội tụ–phân kỳ: 1 bản ghi, 0 kỳ phân kỳ (chưa có tóm tắt). Sổ lag 10: 1/300 kỳ, chênh −0,377 so với mốc, chưa có CI (mẫu 1). Chưa có kết luận nào; cần đủ 300 kỳ theo quy tắc đã khóa.
- Lệnh cập nhật: `node research/convergence-prospective-tracker.js data/xsmb-2-digits.csv research/convergence-prospective-ledger.json` và `node research/lag10-prospective-tracker.js data/xsmb-2-digits.csv research/lag10-prospective-ledger.json`.

## Hướng A — Đường nguy cơ theo độ gan (gap)

Định nghĩa: gap của số v tại kỳ t = số kỳ kể từ lần cuối v xuất hiện trong 27 kết quả (gap 1 = xuất hiện kỳ liền trước). Phân tích bắt đầu từ 2005-10-18 (khi cả 100 số đã từng xuất hiện): **7.639 kỳ**, 100 số mỗi kỳ. Chia 9 nhóm gap: 1; 2–3; 4–7; 8–15; 16–30; 31–60; 61–120; 121–240; 241+.

### Tỷ lệ trúng theo nhóm gap so với mốc 23,7657%

| Nhóm gap | Kiểm tra: n | Kiểm tra: tỷ lệ (chênh) | p | Holdout: n | Holdout: tỷ lệ (chênh) | p |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 51.124 | 24,08% (+0,32 đ%) | 0,092 | 34.192 | 23,72% (−0,05 đ%) | 0,83 |
| 2–3 | 68.300 | 23,90% (+0,14) | 0,40 | 46.014 | 23,83% (+0,06) | 0,76 |
| 4–7 | 62.875 | 23,62% (−0,15) | 0,38 | 42.179 | 23,66% (−0,11) | 0,60 |
| 8–15 | 28.480 | 23,69% (−0,07) | 0,78 | 18.904 | 24,13% (+0,36) | 0,24 |
| 16–30 | 3.657 | 23,74% (−0,03) | 0,97 | 2.379 | 24,42% (+0,66) | 0,45 |
| 31–60 | 64 | 25,00% (+1,23) | 0,82 | 32 | 21,88% (−1,89) | 0,80 |
| 61–120 | 0 | — | — | 0 | — | — |
| 121–240 | 0 | — | — | 0 | — | — |
| 241+ | 0 | — | — | 0 | — | — |

- Kiểm định đồng nhất 9 nhóm: học χ² = 3,81 (p = 0,87); kiểm tra χ² = 4,44 (p = 0,82); holdout χ² = 2,41 (p = 0,97); toàn bộ χ² = 4,58 (p = 0,80). Không có khác biệt nào theo độ gan.
- Nhóm 61+ không có quan sát nào trong dữ liệu (kỳ vọng rất nhỏ vì xác suất vắng 61 kỳ liên tiếp gần bằng 0). Nhóm 31–60 có rất ít quan sát (64 kỳ kiểm tra, 32 kỳ holdout).
- 20 so sánh ngoài mẫu (2 giai đoạn × 9 nhóm + 2 đồng nhất): p nhỏ nhất 0,092 (nhóm 1, kiểm tra); Bonferroni = 1,00.

### Mô hình `hazard_top10` (xếp hạng nhóm gap theo tỷ lệ trúng ở giai đoạn học)

- Thứ tự nhóm gap theo tỷ lệ trúng giai đoạn học: 31–60, 1, 16–30, 4–7, 8–15, 2–3, 61–120, 121–240, 241+. Ở giai đoạn học nhóm 31–60 chỉ có 96 quan sát (26 trúng, 27,08%, do nhiễu); nhóm 1 là 23,95%; nhóm 16–30 là 23,91%.
- Mô hình chọn 10 số có nhóm gap xếp hạng cao nhất (hoà theo số nhỏ trước), đo số trúng trong 27 kết quả kỳ t so với mốc 2,3766:

| Giai đoạn | Số kỳ | Chênh so với mốc (số/kỳ) | CI 95% | p hai phía |
|---|---:|---:|---|---:|
| Học (trong mẫu) | 4.057 | +0,031 | [−0,009; +0,071] | 0,13 |
| Kiểm tra | 2.145 | +0,004 | [−0,049; +0,058] | 0,87 |
| Holdout | 1.437 | −0,039 | [−0,106; +0,028] | 0,26 |

- Ngay trong mẫu học mô hình chỉ nhỉnh hơn mốc nhờ nhóm 31–60 có tỷ lệ cao do may mắn; ngoài mẫu về 0 rồi âm nhẹ ở holdout. Không có lợi thế dự báo.

## Hướng B — Trạng thái kỳ trước dự báo kỳ sau

Sáu đặc trưng của kỳ t−1: số khác nhau (`distinct_prev`), số lặp lại từ kỳ t−2 (`repeats_prev`), cặp số kề nhau 0–99 (`adjacent_pairs_prev`), số lượng số lẻ trong 27 kết quả (`odd_count_prev`), tổng 27 số mod 10 (`sum_mod10_prev`), số lượng số kép trong 27 kết quả (`doubles_count_prev`). Tách nhóm theo trung vị giai đoạn học (high = lớn hơn trung vị). Đo hai đầu ra ở kỳ t: số khác nhau trong 27 kết quả, và số trúng của `hot10_30` (10 số xuất hiện nhiều nhất 30 kỳ trước, hoà theo số nhỏ).

### Tham chiếu `hot10_30` trên toàn mẫu (không tách nhóm)

| Giai đoạn | Số kỳ | Chênh so với mốc 2,3766 | CI 95% | p hai phía |
|---|---:|---:|---|---:|
| Học | 4.044 | +0,035 | [−0,005; +0,075] | 0,084 |
| Kiểm tra | 2.145 | +0,038 | [−0,018; +0,094] | 0,19 |
| Holdout | 1.437 | +0,061 | [−0,004; +0,126] | 0,065 |

- Lặp lại kết quả nghiên cứu 24/12 trước (cửa sổ thích nghi): dương nhẹ cả ba giai đoạn nhưng CI chứa 0 và p nhỏ nhất 0,065; chưa đủ chuẩn để thay đổi mô hình.

### Chênh lệch high − low theo đặc trưng (kiểm tra / holdout)

| Đặc trưng (trung vị học) | Số khác nhau kỳ t: kiểm tra (p) | Số khác nhau kỳ t: holdout (p) | `hot10_30`: kiểm tra (p) | `hot10_30`: holdout (p) |
|---|---|---|---|---|
| `distinct_prev` (24) | −0,034 (0,62) | −0,144 (0,091) | +0,089 (0,14) | +0,024 (0,73) |
| `repeats_prev` (6) | −0,015 (0,83) | −0,130 (0,13) | +0,047 (0,44) | −0,016 (0,83) |
| `adjacent_pairs_prev` (5) | +0,025 (0,70) | +0,064 (0,42) | +0,026 (0,65) | −0,008 (0,90) |
| `odd_count_prev` (13) | −0,064 (0,33) | +0,022 (0,78) | −0,043 (0,45) | −0,024 (0,72) |
| `sum_mod10_prev` (4) | −0,025 (0,71) | −0,116 (0,15) | −0,076 (0,18) | +0,054 (0,42) |
| `doubles_count_prev` (3) | +0,129 (0,071) | +0,080 (0,37) | +0,083 (0,18) | +0,016 (0,82) |

- 36 phép thử (6 đặc trưng × 2 đầu ra × 3 giai đoạn): p nhỏ nhất 0,071 (`doubles_count_prev` với số khác nhau kỳ sau, giai đoạn kiểm tra), không lặp lại ở holdout (p = 0,37). Bonferroni 36 so sánh = 1,00.
- Không đặc trưng nào của kỳ trước dự báo được độ tập trung hay độ trúng kỳ sau.

## Kết luận

- Độ gan (số kỳ vắng mặt) không thay đổi xác suất xuất hiện; mô hình xếp hạng theo nhóm gap mất tín hiệu ngoài mẫu.
- Trạng thái kỳ trước (số khác nhau, lặp, cặp kề, chẵn lẻ, tổng, số kép) không dự báo kỳ sau; `hot10_30` vẫn là tín hiệu yếu chưa có ý nghĩa thống kê (holdout p = 0,065).
- Không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase. Hai sổ tiến cứu đã có bản ghi đầu tiên cho kỳ 2026-12-23 (2 số trúng mỗi sổ; sổ lag 10 mới 1/300 kỳ).
- Mã và bằng chứng: `research/regime-hazard-2026-12-24.js`; `research/session-2026-12-24-regime-hazard.json`; sổ cập nhật: `research/convergence-prospective-ledger.json`, `research/lag10-prospective-ledger.json`.
