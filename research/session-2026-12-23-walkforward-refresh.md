# LotoLab — tái kiểm tra 100 vòng và walk-forward (23/12/2026)

## Phạm vi và nguyên tắc
- Repository: `Vodanhhp/Loto`, branch `main`.
- Tuân thủ `MODEL_CORE_PRINCIPLES.md`; không sửa thuật toán, trọng số, UI, Supabase hoặc production.
- Nguồn tải trực tiếp: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`.
- Git blob SHA-1: `8caacec51022ba26fdfc48f9cdb28f25b734df41`; 683.638 bytes; 7.652 kỳ; 2005-10-01 đến 2026-12-22; 28 cột (date, special, 26 vị trí G1–G7).
- Audit: 0 dòng sai schema/miền giá trị; 0 ngày trùng; 24 khoảng trống lịch, tổng 101 ngày lịch không có bản ghi. Không nội suy.
- CSV chưa có kỳ 2026-12-23. Không ghép dữ liệu web vào nguồn chuẩn.
- Phép đo Top-10 dùng tập số khác nhau trong 27 kết quả (ĐB + 26 vị trí G1–G7). Mốc preregistered: 2,3766 số khác nhau/kỳ. Điểm Top-10 không phải xác suất hiệu chuẩn.

## Kết quả thực thi trong phiên
Trong 100 vòng, phiên này chạy lại độc lập 33 vòng (01–20, 41–46, 91–97). Các kết quả khác trong master ledger được giữ là kết quả phiên trước, không tuyên bố đã chạy lại trong phiên này. Các vòng 24–25, 27–30, 47–50, 80, 98–100 vẫn bị chặn; vòng 62 không áp dụng theo định nghĩa tautology.

### 01–10 — nguồn, phiên bản, ngày, tính đầy đủ
| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 01 | Đúng nguồn CSV? | Đã tải trực tiếp đúng repository và đường dẫn nêu trên. |
| 02 | Định danh phiên bản? | Git blob SHA-1 `8caacec51022ba26fdfc48f9cdb28f25b734df41`; 683.638 bytes. |
| 03 | Bao nhiêu kỳ? | 7.652 dòng dữ liệu. |
| 04 | Ngày đầu/cuối? | 2005-10-01 đến 2026-12-22. |
| 05 | Schema? | 28 cột: ngày, ĐB, 26 vị trí G1–G7. |
| 06 | Dòng lỗi/giá trị ngoài miền? | 0; mọi giá trị số là số nguyên 00–99. |
| 07 | Ngày trùng? | 0. |
| 08 | Khoảng trống lịch? | 24 khoảng. |
| 09 | Tổng ngày lịch thiếu giữa bản ghi? | 101; không suy diễn thành kỳ quay bị mất. |
| 10 | Freshness? | CSV chưa có 23/12/2026; không tự bổ sung. |

### 11–20 — baseline tần suất / nhiều cửa sổ
Tần suất đếm số **khác nhau trong 27 kết quả mỗi kỳ**, không đếm số lần lặp cùng một số trong một kỳ.
| Vòng | Câu hỏi / cửa sổ | Top-10 và kết luận |
|---:|---|---|
| 11 | Top-10, 30 kỳ? | 04(14), 19(12), 32(12), 23(11), 24(11), 42(11), 61(11), 97(11), 71(10), 85(10). |
| 12 | Top-10, 60 kỳ? | 04(25), 24(23), 32(23), 14(20), 23(20), 92(20), 97(20), 01(19), 52(19), 48(18). |
| 13 | Top-10, 120 kỳ? | 04(41), 48(40), 24(38), 34(38), 70(37), 14(36), 37(36), 52(36), 75(36), 32(35). |
| 14 | Top-10, 365 kỳ? | 52(110), 91(108), 14(103), 83(100), 94(100), 17(99), 48(98), 95(98), 69(97), 92(97). |
| 15 | Top-10, 730 kỳ? | 91(209), 92(199), 14(197), 09(194), 68(194), 95(193), 62(191), 13(190), 60(190), 24(189). |
| 16 | Top-10, 1.825 kỳ? | 92(487), 91(473), 13(469), 52(467), 32(465), 79(465), 95(461), 43(458), 62(456), 64(456). |
| 17 | Top-10 toàn lịch sử? | 38(1.913), 62(1.900), 52(1.896), 36(1.881), 66(1.878), 64(1.877), 54(1.876), 95(1.874), 76(1.873), 70(1.871). |
| 18 | Số lượt quan sát? | 7.652 × 27 = 206.604 vị trí kết quả thô; thống kê tần suất dùng số duy nhất/kỳ. |
| 19 | Độ ổn định Top-10 giữa 30 và 60 kỳ? | Giao 5/10; Jaccard 0,3333. |
| 20 | Tần suất có phải xác suất trúng? | Không. Đây là tần suất nền thực nghiệm/điểm xếp hạng, chưa hiệu chuẩn. |

### 41–46 — hội tụ/phân kỳ đa cửa sổ (đối chiếu tập Top-10)
| Vòng | Cửa sổ | Giao Top-10 / Jaccard | Kết luận |
|---:|---|---:|---|
| 41 | 30–60 | 5 / 0,3333 | Danh sách thay đổi đáng kể. |
| 42 | 60–120 | 6 / 0,4286 | Ổn định một phần. |
| 43 | 120–365 | 3 / 0,1765 | Độ nhạy cửa sổ cao. |
| 44 | 365–730 | 4 / 0,2500 | Không ổn định mạnh. |
| 45 | 730–1.825 | 5 / 0,3333 | Ổn định một phần. |
| 46 | 1.825–toàn lịch sử | 4 / 0,2500 | Danh sách dài hạn khác đáng kể. |

### 91–97 — walk-forward theo thời gian
- Giai đoạn đánh giá: 2024-03-20 đến 2026-12-22, 1.000 kỳ.
- Ở mỗi kỳ mục tiêu, chỉ dùng dữ liệu trước kỳ đó để lập Top-10.
- Outcome: số khác nhau trong Top-10 xuất hiện trong 27 kết quả ĐB + G1–G7.
- Mức nền khóa trước: 2,3766 số/kỳ.
- Khoảng tin cậy: circular moving-block bootstrap, khối 30 kỳ, 10.000 lần, seed 20261223. Đây là CI khám phá cho phần chênh; chưa hiệu chỉnh family-wise cho toàn bộ lịch sử lựa chọn mô hình.

| Vòng | Cửa sổ | Trúng/kỳ | Chênh nền | CI95% phần chênh |
|---:|---:|---:|---:|---:|
| 91 | 30 | 2,469 | +0,0924 | [+0,0164; +0,1704] |
| 92 | 60 | 2,413 | +0,0364 | [−0,0496; +0,1204] |
| 93 | 120 | 2,449 | +0,0724 | [−0,0136; +0,1634] |
| 94 | 365 | 2,407 | +0,0304 | [−0,0596; +0,1174] |
| 95 | 730 | 2,355 | −0,0216 | [−0,0996; +0,0574] |
| 96 | 1.825 | 2,314 | −0,0626 | [−0,1346; +0,0104] |
| 97 | Toàn lịch sử | 2,327 | −0,0496 | [−0,1376; +0,0424] |

Diễn giải: cửa sổ 30 có CI khám phá dương trong đoạn 1.000 kỳ này; các cửa sổ 60–toàn lịch sử đều có CI chứa 0. Vì đã so sánh nhiều cửa sổ và đoạn đánh giá này không phải holdout mới độc lập sau khi chọn cấu hình, không coi đây là xác nhận lợi thế. Không thay đổi trọng số/logic.

### 21–40, 51–79, 81–90
Các kết quả đã có trong master ledger và các báo cáo nghiên cứu trước được giữ nguyên làm hồ sơ lịch sử; không tuyên bố đã tái chạy chúng trong phiên này. Không bổ sung p-value mới cho các vòng này.

## Theo dõi tiến cứu đã khóa
- Prospective +4: 9 anchor đủ target +4, từ 10/12→14/12 đến 18/12→22/12; calibration 9/200, confirmation 0/300 theo sổ hiện có. Không mở outcome.
- Sổ hội tụ ΔS3≥+3: 0 bản ghi.
- Sổ lag-10: 0 bản ghi.
- Không có dự đoán mới được phát hành. Chưa đủ điều kiện để tạo bộ số thử nghiệm mới theo các giao thức khóa trước.

## Kết luận và trạng thái 100 vòng
- Trong phiên này: 33 vòng được chạy lại (01–20, 41–46, 91–97); 52 vòng còn lại có kết quả lịch sử được giữ nguyên nhưng không chạy lại; 14 vòng bị chặn; 1 vòng không áp dụng.
- Tổng trạng thái master ledger: 85 đã chạy/đánh giá lịch sử, 14 bị chặn, 1 không áp dụng. Không tăng tally chỉ vì chạy lại một phần.
- Tín hiệu Top-10 cửa sổ 30 là phát hiện khám phá cần xác nhận prospectively; chưa đủ bằng chứng để thay đổi mô hình.
- Giữ nguyên trọng số 40/25/20/15 và EGM shadow 15%; không sửa thuật toán, UI, Supabase hoặc production.

## Tái lập
- Script: `research/session-2026-12-23-walkforward-refresh.js`.
- Chạy: `node research/session-2026-12-23-walkforward-refresh.js path/to/xsmb-2-digits.csv`.
- Script kiểm tra schema/ngày/miền giá trị, tính Git blob SHA-1, lập Top-10 theo cửa sổ, chạy walk-forward và circular moving-block bootstrap. Script không truy cập mạng, không sửa dữ liệu và không thay đổi mô hình.
