# Phiên 25/12/2026 — Khoảng trống lịch (kỳ sau nghỉ/Tết) và tính mùa theo tháng dương lịch (đều null)

## Dữ liệu

- `data/xsmb-2-digits.csv`: bổ sung 2 kỳ mới từ API xosovnm (đủ 27 ô, giữ LF): 2026-12-24 (ĐB 56, khớp toàn bộ 27 kết quả đã công bố từ hai nguồn độc lập hôm 24/12) và 2026-12-25 (ĐB 16). Tổng **7.658 kỳ**, 2005-10-01 → 2026-12-25, SHA-256 `19e4754c2f1f554ff91b0754765019b5021359e13e45534cdc4031f86807d816`.
- Chia thời gian: học 2005–2016 (4.074 kỳ), kiểm tra 2017–2022 (2.145 kỳ), holdout 2023–2026 (1.439 kỳ).
- Mốc ngẫu nhiên mỗi số: P27 = 1 − 0,99^27 = 23,7657%; Top 10 = 2,3766 số/kỳ; số khác nhau kỳ vọng mỗi kỳ = 23,7657.
- Mã: `research/calendar-season-2026-12-25.js`; kết quả đầy đủ: `research/session-2026-12-25-calendar-season.json`; mã bổ sung CSV: `research/append-latest-from-xosovnm-2026-12-25.js`.

## Hướng A — Khoảng trống lịch giữa hai kỳ

Định nghĩa: `gap` = số ngày lịch từ kỳ trước đến kỳ mục tiêu. Nhóm: 1 ngày (bình thường), 2 ngày, 3–4 ngày, từ 5 ngày trở lên (nghỉ Tết/COVID). Trong 7.656 kỳ phân tích: gap 1 ngày chiếm gần hết (học 4.061; kiểm tra 2.138; holdout 1.435), gap 2 ngày không có kỳ nào, gap 3–4 chỉ có 4 kỳ (đều ở giai đoạn học), gap ≥ 5 có 18 kỳ (học 7, kiểm tra 7, holdout 4).

| Giai đoạn | Nhóm gap | Số kỳ | Tỷ lệ số kỳ trước lặp lại | Chênh so mốc | p | Số khác nhau TB | Top-10 lặp từ kỳ trước (chênh) | p |
|---|---|---|---|---|---|---|---|---|
| Học | 1 | 4.061 | 23,96% | +0,19 đpt | 0,156 | 23,863 | +0,008 | 0,709 |
| Học | 3–4 | 4 | 21,51% | −2,26 đpt | 0,609 | 23,500 | −0,127 | 0,882 |
| Học | 5+ | 7 | 23,08% | −0,69 đpt | 0,833 | 24,571 | +0,195 | 0,512 |
| Kiểm tra | 1 | 2.138 | 24,09% | +0,32 đpt | 0,087 | 23,832 | +0,041 | 0,157 |
| Kiểm tra | 5+ | 7 | 22,47% | −1,29 đpt | 0,685 | 23,714 | −0,519 | 0,258 |
| Holdout | 1 | 1.435 | 23,73% | −0,04 đpt | 0,866 | 23,801 | +0,079 | 0,018 |
| Holdout | 5+ | 4 | 20,43% | −3,34 đpt | 0,450 | 23,750 | +0,123 | 0,848 |

- Đồng nhất tỷ lệ lặp giữa các nhóm gap (χ², df 3): học 2,32 (p 0,509); kiểm tra 3,09 (p 0,378); holdout 0,60 (p 0,897); toàn bộ 4,29 (p 0,232).
- So sánh trực tiếp Top-10 lặp từ kỳ trước, gap ≥ 3 so với gap = 1: kiểm tra −0,560 (CI95% [−1,462; +0,342], p 0,224; n = 7 so với 2.138); holdout +0,044 (CI95% [−1,223; +1,311], p 0,945; n = 4 so với 1.435).
- Top-10 lặp từ kỳ trước ở nhóm gap 1 holdout dương nhẹ (+0,079; p 0,018) nhưng đây là hiệu ứng nhỏ trong 19 phép thử và không đặc trưng cho nhóm gap; nhóm gap dài chỉ có 18 kỳ nên khoảng tin cậy rất rộng.

Kết luận hướng A: không thấy kỳ sau nghỉ dài khác kỳ thường về lặp số, số khác nhau hay Top-10 lặp. Cỡ mẫu nhóm nghỉ dài quá nhỏ để phát hiện khác biệt nhỏ.

## Hướng B — Tính mùa theo tháng dương lịch

- Độc lập tháng × số (bảng 12 × 100, 27 lượt/kỳ): toàn bộ χ² = 1.076,9 (df 1.089; p 0,597); học 1.060,5 (p 0,726); kiểm tra 1.161,5 (p 0,063); holdout 1.116,9 (p 0,272). Tần suất số không phụ thuộc tháng ngoài mức ngẫu nhiên.
- Độ ổn định hồ sơ tháng × số (phần dư so với kỳ vọng, 1.200 ô): tương quan học–kiểm tra −0,060; học–holdout +0,006; kiểm tra–holdout +0,041. Mẫu hình tháng không lặp lại giữa các giai đoạn.
- Mô hình `month_top10`: tại mỗi kỳ, chọn 10 số có nhiều lượt nhất trong các kỳ cùng tháng của các năm trước (chỉ dữ liệu trước kỳ mục tiêu; bỏ 726 kỳ đầu chưa đủ 2 năm). Chênh so mốc 2,3766: học +0,020 (CI95% [−0,024; +0,064]; p 0,374; 3.348 kỳ); kiểm tra −0,025 (CI95% [−0,081; +0,031]; p 0,390; 2.145 kỳ); holdout +0,030 (CI95% [−0,038; +0,098]; p 0,391; 1.439 kỳ). Khoảng tin cậy đều chứa 0.
- Kiểm tra phụ ngày trong tháng (1–10, 11–20, 21–31) qua số khác nhau trung bình: 23,840; 23,849; 23,840. Cả ba nhóm đều nhỉnh hơn mốc 23,766 khoảng +0,07–0,08 (p 0,013; 0,0046; 0,012), giống mức nhỉnh chung đã biết của toàn dữ liệu (+0,077); giữa ba nhóm gần như trùng nhau nên không phải hiệu ứng ngày trong tháng.

## Đối chứng và đa kiểm định

- 19 phép thử ngoài mẫu được đếm trong họ này (hướng A và B). p nhỏ nhất 0,0046 (số khác nhau nhóm ngày 11–20); Bonferroni 0,087 — và đó là mức nền chung của số khác nhau, không phải khác biệt giữa các nhóm. Các phép thử còn lại p ≥ 0,018.
- Không có ô nào có CI95% nằm hoàn toàn trên 0 ở cả kiểm tra và holdout.

## Sổ tiến cứu (khóa trước) sau khi bổ sung CSV

- Hội tụ–phân kỳ (`research/convergence-prospective-ledger.json`): 3 bản ghi (23/12 `mid`, 24/12 `div`, 25/12 `div`). Kỳ 25/12: nguồn 24/12 có ΔS3 = +3, S = 45, tâm [0, 55], Top-10 [00, 55, 01, 54, 56, 99, 02, 53, 57, 98], trúng 2 số [56, 98]. Nhóm phân kỳ hiện 2 kỳ, trung bình 3,0 số/kỳ, chênh +0,623 so với mốc 2,3766, CI95% [−1,337; +2,583]; tiến độ 2/300. Chưa kết luận.
- Lag-10 (`research/lag10-prospective-ledger.json`): 3 bản ghi (23/12, 24/12, 25/12). Kỳ 25/12: nguồn 15/12, Top-10 [41, 82, 19, 23, 04, 60, 85, 45, 75, 71], trúng 2 số [85, 71]. Trung bình 2,333 số/kỳ, chênh −0,043 so với mốc, CI95% [−0,697; +0,610]; tiến độ 3/300. Chưa kết luận.

## Kết luận

- Cả hai hướng đều không cho tín hiệu dự báo vượt ngẫu nhiên ổn định.
- Không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Dữ liệu dự án đã có thêm 2 kỳ 24/12 và 25/12/2026; cần đẩy CSV lên nhánh `main` để trang web tải được kỳ mới.
