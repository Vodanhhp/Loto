# LotoLab — nghiên cứu 100 vòng ngày 21/12/2026

## Tình trạng thực thi

- Repository: `Vodanhhp/Loto`, branch `main`.
- Nguyên tắc: `MODEL_CORE_PRINCIPLES.md`; không thay đổi trọng số/logic, không sửa UI, không triển khai production.
- Nguồn CSV được fetch trực tiếp từ `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`.
- Snapshot đọc được: **7.650 kỳ**, 2005-10-01 đến **2026-12-20**, 28 cột (date, special, 26 vị trí G1–G7), 683.459 ký tự UTF-8.
- Audit: 0 dòng sai định dạng/giá trị, 0 ngày trùng, 24 khoảng trống lịch, tổng 101 ngày lịch bị khuyết; không nội suy.
- **47/100 vòng có phép đo/kiểm tra thực tế; 53/100 vòng bị chặn/chưa chạy.** Không tính vòng chỉ lập kế hoạch là hoàn thành.
- Script tái lập: `research/session-2026-12-21-100-rounds.js`. Chạy: `node research/session-2026-12-21-100-rounds.js /path/to/xsmb-2-digits.csv`.

## Kết quả chính

### Baseline Top-10 trên 365 kỳ walk-forward cuối

Cửa sổ huấn luyện chỉ lấy các kỳ đứng trước kỳ mục tiêu. Mỗi kỳ đếm số lần các ứng viên Top-10 xuất hiện trong 26 vị trí; baseline đều là 2,60 lượt/kỳ.

| Cửa sổ | Hits/kỳ | Chênh so 2,60 | CI95% circular moving-block bootstrap (30 kỳ) |
|---:|---:|---:|---:|
| 30 | 2,655 | +0,055 | [-0,037; +0,146] |
| 60 | 2,663 | +0,063 | [-0,050; +0,176] |
| 120 | 2,637 | +0,037 | [-0,078; +0,152] |
| 365 | 2,637 | +0,037 | [-0,063; +0,140] |
| 730 | 2,609 | +0,009 | [-0,087; +0,106] |
| 1.825 | 2,576 | -0,024 | [-0,101; +0,055] |
| EGM (60/20/20) | 2,687 | +0,087 | [-0,015; +0,192] |

Mỗi CI đều chứa 0 khi xét phần vượt baseline. Đây là số lượt trúng Top-10/kỳ, **không phải xác suất trúng đã hiệu chuẩn**. Các cấu hình/cửa sổ được so sánh nhiều nên không dùng kết quả này để khẳng định ưu thế; chưa chạy null family-wise end-to-end.

### EGM và lỗi trong script backtest cũ

- EGM hiện hành: 60% EWM (bán rã 45 kỳ, cửa sổ 365 kỳ) + 20% nhịp 10 kỳ + 20% áp lực gan.
- **Phát hiện lỗi trong `research/ewm-gap-backtest.js`:** `scoreAll(history)` đặt `m = min(365, history.length)` nhưng lặp `history[i]` từ đầu mảng. Trong backtest lịch sử, khi `history` dài hơn 365 kỳ, nó dùng 365 kỳ cũ nhất thay vì 365 kỳ gần nhất. Đây không khớp với logic EGM trong giao diện, vốn nhận `draws` theo thứ tự mới→cũ và dùng 365 kỳ gần nhất.
- Phiên này tính lại walk-forward theo đúng cửa sổ 365 kỳ gần nhất, chỉ dùng dữ liệu trước kỳ mục tiêu: **2,687 hits/kỳ trên 1.000 kỳ**, 2024-03-18–2026-12-20. CI block bootstrap 30 kỳ cho phần vượt 2,60: **[-0,015; +0,192]**, vẫn chứa 0.
- Vì vậy kết quả EGM 2,38 trong backtest cũ không thể dùng làm kiểm định hợp lệ của logic hiện hành; script cũ có lỗi chọn cửa sổ. Kết quả tính lại là khám phá, chưa xác nhận. Không thay đổi EGM 15% hoặc các trọng số gốc.
- Top-10 EGM hiện tại theo đúng công thức và dữ liệu đến 20/12: **53, 31, 99, 61, 97, 12, 26, 68, 52, 70**. Đây là **danh sách xếp hạng thử nghiệm EGM**, không phải bộ số chính thức của mô hình tổng hợp và không phải xác suất. Đã truy vấn bảng `public.lotolab_daily_predictions` trong Supabase project `dwugmvuzmsclqxqlsldz`: chưa có bản ghi `prediction_date=2026-12-21`. Vì vậy chưa có dự đoán ngày này để ghi đè. Theo mã hiện hành, khi mở trang Dự đoán, ứng dụng sẽ tính và lưu bộ tổng hợp mới nếu vẫn chưa có bản ghi hôm nay; chưa tự tạo bản ghi thủ công vì chưa chạy lại đầy đủ pipeline hai tâm và không muốn thay thế logic bằng riêng EGM.

### Tính ổn định cửa sổ

Giao Top-10 giữa các cửa sổ liên tiếp (30/60, 60/120, 120/365, 365/730, 730/1.825, 1.825/toàn lịch sử) lần lượt là **5, 4, 3, 5, 4, 3** số; Jaccard **0,3333; 0,2500; 0,1765; 0,3333; 0,2500; 0,1765**. Top-10 thay đổi đáng kể theo cửa sổ.

## Sổ 100 vòng

Quy ước: “ĐÃ CHẠY” chỉ khi có phép kiểm tra/đo thực tế trong phiên này. “BỊ CHẶN” không phải kết quả âm tính.

### 01–10 — nguồn, phiên bản, ngày, tính đầy đủ

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 01 | Nguồn CSV trực tiếp? | **ĐÃ CHẠY:** đúng kho `khiemdoan/vietnam-lottery-xsmb-analysis`, file `data/xsmb-2-digits.csv`. |
| 02 | Dung lượng snapshot? | **ĐÃ CHẠY:** 683.459 ký tự; định danh bằng URL + kích thước nội dung; API không trả metadata blob SHA trong phản hồi này. |
| 03 | Có bao nhiêu kỳ? | **ĐÃ CHẠY:** 7.650 dòng dữ liệu hợp lệ. |
| 04 | Ngày đầu/cuối? | **ĐÃ CHẠY:** 2005-10-01 đến 2026-12-20. |
| 05 | Schema? | **ĐÃ CHẠY:** 28 cột, gồm ngày, ĐB và 26 vị trí G1–G7. |
| 06 | Giá trị sai miền/thiếu? | **ĐÃ CHẠY:** 0 dòng lỗi; 26 số mỗi kỳ đều là số nguyên 00–99. |
| 07 | Ngày trùng? | **ĐÃ CHẠY:** 0 ngày trùng. |
| 08 | Có khoảng trống lịch? | **ĐÃ CHẠY:** 24 khoảng trống; không tự bù. |
| 09 | Tổng ngày lịch bị khuyết? | **ĐÃ CHẠY:** 101 ngày giữa các bản ghi; không suy diễn là kỳ quay bị thiếu. |
| 10 | Đủ dữ liệu cho toàn bộ protocol? | **ĐÃ CHẠY:** đủ baseline và walk-forward; không đủ điều kiện để coi toàn bộ 100 vòng đã chạy vì thiếu pipeline/null/holdout chuyên biệt. |

### 11–20 — baseline tần suất

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 11 | Top-10 cửa sổ 30? | **ĐÃ CHẠY:** 04(14), 19(12), 61(12), 92(12), 32(11), 97(11), 08(10), 24(10), 31(10), 42(10). |
| 12 | Top-10 cửa sổ 60? | **ĐÃ CHẠY:** 04(23), 24(23), 32(21), 97(21), 14(20), 92(20), 01(18), 17(18), 48(18), 94(18). |
| 13 | Top-10 cửa sổ 120? | **ĐÃ CHẠY:** 04(40), 48(40), 24(39), 34(37), 70(36), 14(35), 75(35), 52(33), 53(33), 62(33). |
| 14 | Top-10 cửa sổ 365? | **ĐÃ CHẠY:** 52(107), 91(105), 14(100), 92(98), 94(98), 48(97), 17(96), 95(96), 73(95), 13(94). |
| 15 | Top-10 cửa sổ 730? | **ĐÃ CHẠY:** 91(207), 14(190), 92(190), 09(189), 95(188), 75(187), 13(186), 24(184), 62(184), 63(183). |
| 16 | Top-10 cửa sổ 1.825? | **ĐÃ CHẠY:** 92(475), 91(465), 13(451), 52(451), 10(448), 32(446), 95(446), 43(445), 66(445), 90(444). |
| 17 | Top-10 toàn lịch sử? | **ĐÃ CHẠY:** 38(1849), 62(1845), 52(1832), 72(1823), 76(1819), 95(1819), 93(1816), 64(1813), 75(1813), 92(1812). |
| 18 | Số quan sát 26 × kỳ? | **ĐÃ CHẠY:** 7.650 × 26 = 198.900 lượt vị trí; số lượt vị trí không đồng nghĩa số số duy nhất/kỳ. |
| 19 | Top-10 có ổn định 30→60? | **ĐÃ CHẠY:** giao 5/10, Jaccard 0,3333; biến động đáng kể. |
| 20 | Có thể gọi tần suất là xác suất trúng? | **ĐÃ CHẠY:** không; chỉ là tần suất thực nghiệm/điểm xếp hạng. |

### 21–30 — hai tâm, độ bền tâm, ghép nhãn

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 21 | Fit hai cung tròn SSE trên snapshot mới? | **BỊ CHẶN:** chưa chạy toàn bộ pipeline fit; không dùng tâm từ snapshot cũ. |
| 22 | Tâm kỳ cuối? | **BỊ CHẶN:** phụ thuộc vòng 21. |
| 23 | Phân phối khoảng cách tâm toàn chuỗi? | **BỊ CHẶN:** chưa fit chuỗi mới. |
| 24 | Độ bền tâm cửa sổ 30/60/120? | **BỊ CHẶN:** chưa chạy fit theo cửa sổ. |
| 25 | Độ bền tâm 365/730/1.825? | **BỊ CHẶN:** chưa chạy. |
| 26 | Ghép nhãn bằng assignment tối thiểu? | **BỊ CHẶN:** chưa chạy chuỗi fit mới. |
| 27 | Leave-one-position-out? | **BỊ CHẶN:** chưa đo độ nhạy. |
| 28 | Nhạy với đường cắt vòng? | **BỊ CHẶN:** chưa đo. |
| 29 | Circular mean so với medoid? | **BỊ CHẶN:** chưa chạy so sánh đồng bộ. |
| 30 | Hai tâm tự chứng minh lợi thế dự báo? | **BỊ CHẶN:** không có null toàn pipeline mới để đánh giá. |

### 31–40 — chuyển động, tương quan, độ trễ

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 31 | Tương quan chuyển động cùng kỳ? | **BỊ CHẶN:** cần chuỗi tâm mới. |
| 32 | Lag +1 tâm A→B? | **BỊ CHẶN:** chưa có chuỗi dịch chuyển mới. |
| 33 | Lag +2? | **BỊ CHẶN:** chưa chạy. |
| 34 | Lag +3? | **BỊ CHẶN:** chưa chạy. |
| 35 | Lag +4? | **BỊ CHẶN:** chưa chạy. |
| 36 | Lag +5? | **BỊ CHẶN:** chưa chạy. |
| 37 | Lag +6? | **BỊ CHẶN:** chưa chạy. |
| 38 | Lag +7? | **BỊ CHẶN:** chưa chạy. |
| 39 | Lag +8? | **BỊ CHẶN:** chưa chạy. |
| 40 | Lag +9/+10? | **BỊ CHẶN:** chưa chạy; không tái sử dụng tương quan cũ. |

### 41–50 — đa cửa sổ, hội tụ/phân kỳ, ngưỡng

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 41 | Top-10 30 so với 60? | **ĐÃ CHẠY:** giao 5; Jaccard 0,3333. |
| 42 | 60 so với 120? | **ĐÃ CHẠY:** giao 4; Jaccard 0,2500. |
| 43 | 120 so với 365? | **ĐÃ CHẠY:** giao 3; Jaccard 0,1765. |
| 44 | 365 so với 730? | **ĐÃ CHẠY:** giao 5; Jaccard 0,3333. |
| 45 | 730 so với 1.825? | **ĐÃ CHẠY:** giao 4; Jaccard 0,2500. |
| 46 | 1.825 so với toàn lịch sử? | **ĐÃ CHẠY:** giao 3; Jaccard 0,1765. |
| 47 | Gộp cửa sổ thành xác suất? | **BỊ CHẶN:** chưa có calibration. |
| 48 | Thử ngưỡng hội tụ mới? | **BỊ CHẶN:** không thay ngưỡng sau khi xem dữ liệu. |
| 49 | Tái kiểm định hội tụ theo preregistration? | **BỊ CHẶN:** chưa chạy feature/null end-to-end. |
| 50 | Hội tụ/phân kỳ có đủ làm tín hiệu? | **BỊ CHẶN:** chưa có kiểm định xác nhận mới. |

### 51–60 — bán kính, hình dạng cụm, cân bằng, turnover

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 51 | Khoảng cách tâm S trung bình? | **BỊ CHẶN:** chưa fit hai cụm. |
| 52 | Bán kính cụm hẹp? | **BỊ CHẶN:** chưa fit. |
| 53 | Bán kính cụm rộng? | **BỊ CHẶN:** chưa fit. |
| 54 | Chênh bán kính? | **BỊ CHẶN:** chưa fit. |
| 55 | Mất cân bằng thành viên? | **BỊ CHẶN:** chưa fit. |
| 56 | Turnover unique-set? | **BỊ CHẶN:** chưa tạo membership mới. |
| 57 | Turnover theo 26 quan sát? | **BỊ CHẶN:** chưa chạy đúng định nghĩa. |
| 58 | ΔS trung bình? | **BỊ CHẶN:** chưa có S_t mới. |
| 59 | SD ΔS? | **BỊ CHẶN:** chưa có chuỗi S_t mới. |
| 60 | ACF ΔS lag1? | **BỊ CHẶN:** chưa có chuỗi S_t mới. |

### 61–70 — chuyển cụm, giữ cụm, quay lại, tái xuất hiện

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 61 | Membership đổi cụm? | **BỊ CHẶN:** chưa chạy pipeline membership. |
| 62 | Giữ cụm +1? | **BỊ CHẶN:** chưa tạo nhãn theo kỳ. |
| 63 | Giữ cụm +2? | **BỊ CHẶN:** chưa chạy. |
| 64 | Giữ cụm +3? | **BỊ CHẶN:** chưa chạy. |
| 65 | Quay lại cụm cũ? | **BỊ CHẶN:** chưa định lượng chuỗi nhãn. |
| 66 | Tái xuất hiện +4…+10? | **BỊ CHẶN:** chưa tính outcome. |
| 67 | Membership có phụ thuộc tần suất? | **BỊ CHẶN:** chưa chạy mô hình phân tầng. |
| 68 | Membership holdout? | **BỊ CHẶN:** chưa chạy temporal holdout. |
| 69 | Block null cho membership? | **BỊ CHẶN:** chưa triển khai null bảo toàn chuỗi. |
| 70 | Có căn cứ sửa thuật toán cụm? | **BỊ CHẶN:** chưa có phép thử mới; giữ nguyên. |

### 71–80 — phân tầng giải/vị trí/ngày trong tuần

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 71 | Top-10 Chủ nhật? | **ĐÃ CHẠY:** 1.092 kỳ; 29,69,61,57,88,03,95,49,64,13. |
| 72 | Top-10 Thứ hai? | **ĐÃ CHẠY:** 1.092 kỳ; 19,64,31,52,88,72,34,59,63,89. |
| 73 | Top-10 Thứ ba? | **ĐÃ CHẠY:** 1.093 kỳ; 66,71,26,78,55,95,36,62,73,75. |
| 74 | Top-10 Thứ tư? | **ĐÃ CHẠY:** 1.093 kỳ; 38,59,10,30,22,53,79,76,97,05. |
| 75 | Top-10 Thứ năm? | **ĐÃ CHẠY:** 1.094 kỳ; 75,96,84,24,73,72,94,43,63,35. |
| 76 | Top-10 Thứ sáu? | **ĐÃ CHẠY:** 1.094 kỳ; 94,84,95,86,93,11,38,48,68,70. |
| 77 | Top-10 Thứ bảy? | **ĐÃ CHẠY:** 1.092 kỳ; 52,80,24,75,76,14,88,77,23,45. |
| 78 | Chi-square theo thứ? | **BỊ CHẶN:** chưa chạy phép kiểm định trong phiên này. |
| 79 | Holm/maxT theo giải/vị trí? | **BỊ CHẶN:** chưa chạy trên snapshot mới. |
| 80 | Phân tầng có cải thiện walk-forward? | **BỊ CHẶN:** chưa khóa và chạy mô hình phân tầng. |

### 81–90 — null, permutation/bootstrap, đa kiểm định

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 81 | CI baseline 30 kỳ? | **ĐÃ CHẠY:** block bootstrap 10.000 lần, block 30; CI excess [-0,037; +0,146], chứa 0. |
| 82 | CI baseline 60 kỳ? | **ĐÃ CHẠY:** [-0,050; +0,176], chứa 0. |
| 83 | CI baseline 120 kỳ? | **ĐÃ CHẠY:** [-0,078; +0,152], chứa 0. |
| 84 | CI baseline 365 kỳ? | **ĐÃ CHẠY:** [-0,063; +0,140], chứa 0. |
| 85 | CI baseline 730 kỳ? | **ĐÃ CHẠY:** [-0,087; +0,106], chứa 0. |
| 86 | CI baseline 1.825 kỳ? | **ĐÃ CHẠY:** [-0,101; +0,055], chứa 0. |
| 87 | CI EGM? | **ĐÃ CHẠY:** [-0,015; +0,192], chứa 0. |
| 88 | Circular-shift null toàn pipeline? | **BỊ CHẶN:** chưa chạy. |
| 89 | Block permutation bảo toàn vector kỳ? | **BỊ CHẶN:** chưa chạy. |
| 90 | Holm/maxT family-wide? | **BỊ CHẶN:** chưa chạy; không suy ra từ các CI riêng lẻ. |

### 91–100 — walk-forward, calibration, quyết định dự đoán

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 91 | Walk-forward Top-10 cửa sổ 30? | **ĐÃ CHẠY:** 1.000 kỳ, 2,655 hits/kỳ; CI excess [-0,037; +0,146]. |
| 92 | Cửa sổ 60? | **ĐÃ CHẠY:** 2,663; CI [-0,050; +0,176]. |
| 93 | Cửa sổ 120? | **ĐÃ CHẠY:** 2,637; CI [-0,078; +0,152]. |
| 94 | Cửa sổ 365? | **ĐÃ CHẠY:** 2,637; CI [-0,063; +0,140]. |
| 95 | Cửa sổ 730? | **ĐÃ CHẠY:** 2,609; CI [-0,087; +0,106]. |
| 96 | Cửa sổ 1.825? | **ĐÃ CHẠY:** 2,576; CI [-0,101; +0,055]. |
| 97 | EGM đúng cửa sổ gần nhất? | **ĐÃ CHẠY:** 2,687 hits/kỳ; CI excess [-0,015; +0,192], chứa 0. |
| 98 | Calibration Brier/log-loss? | **BỊ CHẶN:** chưa có xác suất dự báo khóa trước và mẫu prospective phù hợp. |
| 99 | So sánh xác nhận ngoài mẫu sau hiệu chỉnh đa kiểm định? | **BỊ CHẶN:** null family-wide và calibration chưa hoàn tất. |
| 100 | Có đủ bằng chứng thay đổi dự đoán chính thức? | **BỊ CHẶN:** không; không thay đổi mô hình/trọng số/ứng viên chính thức. |

## Quyết định dự đoán

- EGM Top-10 mới: **53 · 31 · 99 · 61 · 97 · 12 · 26 · 68 · 52 · 70** — chỉ là danh sách xếp hạng nghiên cứu.
- Walk-forward 1.000 kỳ EGM đạt 2,687 lượt/kỳ so với baseline 2,60, nhưng CI block-bootstrap vẫn chứa 0; chưa đủ bằng chứng để tăng trọng số hoặc gọi là lợi thế.
- Phát hiện lỗi script backtest cũ làm sai cửa sổ EGM; cần dùng script phiên này cho các kiểm tra tiếp theo.
- **Không cập nhật bộ số chính thức đã khóa trên Supabase** vì không đọc/ghi xác minh được bản ghi dự đoán ngày hiện tại. Không sửa thuật toán, không thay trọng số 40/25/20/15 hoặc shadow 15%, không sửa UI/production.

Kết luận: có một danh sách EGM thử nghiệm mới và một lỗi trong script backtest cũ đã được xác định. Chưa có bằng chứng holdout đủ mạnh để thay đổi dự đoán chính thức.
