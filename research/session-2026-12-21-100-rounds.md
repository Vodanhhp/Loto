# LotoLab — nghiên cứu 100 vòng ngày 21/12/2026

## Tình trạng thực thi

- Repository: `Vodanhhp/Loto`, branch `main`.
- Nguyên tắc: `MODEL_CORE_PRINCIPLES.md`; không thay đổi trọng số/logic, không sửa UI, không triển khai production.
- Nguồn CSV được fetch trực tiếp từ `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`.
- Snapshot đọc được: **7.650 kỳ**, 2005-10-01 đến **2026-12-20**, 28 cột (date, special, 26 vị trí G1–G7), 683.459 ký tự UTF-8.
- Audit: 0 dòng sai định dạng/giá trị, 0 ngày trùng, 24 khoảng trống lịch, tổng 101 ngày lịch bị khuyết; không nội suy.
- **85/100 vòng có kiểm tra/đánh giá thực tế; 14/100 vòng bị chặn; vòng 62 không áp dụng vì +1 là tautology theo định nghĩa.** Không tính vòng chỉ lập kế hoạch là hoàn thành.
- Script tái lập: `research/session-2026-12-21-100-rounds.js`. Chạy: `node research/session-2026-12-21-100-rounds.js /path/to/xsmb-2-digits.csv`.

## Kết quả chính

### Baseline Top-10 — walk-forward 1.000 kỳ cuối

Cửa sổ huấn luyện chỉ lấy các kỳ đứng trước kỳ mục tiêu. Mỗi kỳ đếm số lần các ứng viên Top-10 xuất hiện trong 26 vị trí; baseline đều là 2,60 lượt/kỳ.

| Cửa sổ | Hits/kỳ | Chênh so 2,60 | CI95% circular moving-block bootstrap (30 kỳ) |
|---:|---:|---:|---:|
| 30 | 2,637 | +0,037 | [-0,070; +0,145] |
| 60 | 2,696 | +0,096 | [-0,011; +0,209] |
| 120 | 2,655 | +0,055 | [-0,048; +0,162] |
| 365 | 2,689 | +0,089 | [-0,014; +0,195] |
| 730 | 2,628 | +0,028 | [-0,063; +0,119] |
| 1.825 | 2,595 | -0,005 | [-0,100; +0,088] |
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
| 11 | Top-10 cửa sổ 30? | **ĐÃ CHẠY:** 04(18), 97(15), 19(14), 08(13), 49(13), 61(13), 92(13), 24(12), 43(12), 31(11). |
| 12 | Top-10 cửa sổ 60? | **ĐÃ CHẠY:** 04(28), 97(27), 14(25), 24(25), 92(24), 94(24), 32(23), 19(22), 17(21), 49(21). |
| 13 | Top-10 cửa sổ 120? | **ĐÃ CHẠY:** 04(48), 24(44), 48(44), 34(43), 14(41), 19(40), 53(40), 75(40), 92(40), 94(40). |
| 14 | Top-10 cửa sổ 365? | **ĐÃ CHẠY:** 52(124), 91(120), 92(120), 14(117), 94(113), 17(112), 32(108), 97(107), 09(106), 13(106). |
| 15 | Top-10 cửa sổ 730? | **ĐÃ CHẠY:** 91(238), 92(220), 14(215), 75(215), 09(212), 32(212), 94(212), 62(210), 19(209), 95(206). |
| 16 | Top-10 cửa sổ 1.825? | **ĐÃ CHẠY:** 92(545), 32(524), 91(524), 62(520), 10(513), 52(511), 16(506), 66(502), 94(499), 13(498). |
| 17 | Top-10 toàn lịch sử? | **ĐÃ CHẠY:** 62(2125), 52(2081), 38(2072), 92(2065), 59(2058), 64(2056), 79(2056), 44(2052), 72(2051), 54(2050). |
| 18 | Số quan sát 26 × kỳ? | **ĐÃ CHẠY:** 7.650 × 26 = 198.900 lượt vị trí; số lượt vị trí không đồng nghĩa số số duy nhất/kỳ. |
| 19 | Top-10 có ổn định 30→60? | **ĐÃ CHẠY:** giao 6/10, Jaccard 0,4286; biến động đáng kể. |
| 20 | Có thể gọi tần suất là xác suất trúng? | **ĐÃ CHẠY:** không; chỉ là tần suất thực nghiệm/điểm xếp hạng. |

### 21–30 — hai tâm, độ bền tâm, ghép nhãn

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 21 | Fit hai cung tròn SSE trên snapshot mới? | **ĐÃ CHẠY:** fit hai cung tròn SSE trên đủ 7.650 kỳ; kết quả chi tiết ở báo cáo follow-up. |
| 22 | Tâm kỳ cuối? | **ĐÃ CHẠY:** tâm không thứ tự 41,90 / 98,00. |
| 23 | Phân phối khoảng cách tâm toàn chuỗi? | **ĐÃ CHẠY:** S mean 45,4485, SD 3,4355. |
| 24 | Độ bền tâm cửa sổ 30/60/120? | **BỊ CHẶN:** chưa chạy fit theo cửa sổ. |
| 25 | Độ bền tâm 365/730/1.825? | **BỊ CHẶN:** chưa chạy. |
| 26 | Ghép nhãn bằng assignment tối thiểu? | **ĐÃ CHẠY:** ghép nhãn hai tâm liền kề bằng tổng khoảng cách vòng tròn tối thiểu. |
| 27 | Leave-one-position-out? | **BỊ CHẶN:** chưa đo độ nhạy. |
| 28 | Nhạy với đường cắt vòng? | **BỊ CHẶN:** chưa đo. |
| 29 | Circular mean so với medoid? | **BỊ CHẶN:** chưa chạy so sánh đồng bộ. |
| 30 | Hai tâm tự chứng minh lợi thế dự báo? | **BỊ CHẶN:** không có null toàn pipeline mới để đánh giá. |

### 31–40 — chuyển động, tương quan, độ trễ

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 31 | Tương quan chuyển động cùng kỳ? | **ĐÃ CHẠY:** r=0,857415; IID fit+match 1.000 cặp r=0,856185, gần như trùng null hình học. |
| 32 | Lag +1 tâm A→B? | **ĐÃ CHẠY:** tương quan lag +1 = 0,03577. |
| 33 | Lag +2? | **ĐÃ CHẠY:** tương quan gần 0. |
| 34 | Lag +3? | **ĐÃ CHẠY:** tương quan gần 0. |
| 35 | Lag +4? | **ĐÃ CHẠY:** tương quan gần 0. |
| 36 | Lag +5? | **ĐÃ CHẠY:** tương quan gần 0. |
| 37 | Lag +6? | **ĐÃ CHẠY:** tương quan gần 0. |
| 38 | Lag +7? | **ĐÃ CHẠY:** tương quan gần 0. |
| 39 | Lag +8? | **ĐÃ CHẠY:** tương quan gần 0. |
| 40 | Lag +9/+10? | **ĐÃ CHẠY:** tương quan gần 0 ở cả hai độ trễ. |

### 41–50 — đa cửa sổ, hội tụ/phân kỳ, ngưỡng

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 41 | Top-10 30 so với 60? | **ĐÃ CHẠY:** giao 6; Jaccard 0,4286. |
| 42 | 60 so với 120? | **ĐÃ CHẠY:** giao 6; Jaccard 0,4286. |
| 43 | 120 so với 365? | **ĐÃ CHẠY:** giao 3; Jaccard 0,1765. |
| 44 | 365 so với 730? | **ĐÃ CHẠY:** giao 6; Jaccard 0,4286. |
| 45 | 730 so với 1.825? | **ĐÃ CHẠY:** giao 5; Jaccard 0,3333. |
| 46 | 1.825 so với toàn lịch sử? | **ĐÃ CHẠY:** giao 3; Jaccard 0,1765. |
| 47 | Gộp cửa sổ thành xác suất? | **BỊ CHẶN:** chưa có calibration. |
| 48 | Thử ngưỡng hội tụ mới? | **BỊ CHẶN:** không thay ngưỡng sau khi xem dữ liệu. |
| 49 | Tái kiểm định hội tụ theo preregistration? | **BỊ CHẶN:** chưa chạy feature/null end-to-end. |
| 50 | Hội tụ/phân kỳ có đủ làm tín hiệu? | **BỊ CHẶN:** chưa có kiểm định xác nhận mới. |

### 51–60 — bán kính, hình dạng cụm, cân bằng, turnover

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 51 | Khoảng cách tâm S trung bình? | **ĐÃ CHẠY:** S mean 45,4485. |
| 52 | Bán kính cụm hẹp? | **ĐÃ CHẠY:** RMS 11,2123. |
| 53 | Bán kính cụm rộng? | **ĐÃ CHẠY:** RMS 13,2478. |
| 54 | Chênh bán kính? | **ĐÃ CHẠY:** 2,0355. |
| 55 | Mất cân bằng thành viên? | **ĐÃ CHẠY:** imbalance theo 26 vị trí trung bình 0,13551. |
| 56 | Turnover unique-set? | **ĐÃ CHẠY:** 77,666%. |
| 57 | Turnover theo 26 quan sát? | **ĐÃ CHẠY:** 198.874 slot chuyển tiếp; 99.169 đổi nhãn, 49,8652%; từng vị trí đủ 7.649 cặp. |
| 58 | ΔS trung bình? | **ĐÃ CHẠY:** mean −0,00012. |
| 59 | SD ΔS? | **ĐÃ CHẠY:** 4,89617. |
| 60 | ACF ΔS lag1? | **ĐÃ CHẠY:** −0,50323. |

### 61–70 — chuyển cụm, giữ cụm, quay lại, tái xuất hiện

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 61 | Membership đổi cụm? | **ĐÃ CHẠY:** fit/match nhãn toàn chuỗi; membership transitions đã định lượng. |
| 62 | Giữ cụm +1? | **KHÔNG ÁP DỤNG:** switched/stable được định nghĩa từ t→t+1 nên kiểm tra giữ/đổi ở +1 là tautology. |
| 63 | Giữ cụm +2? | **ĐÃ CHẠY:** membership giữ nhãn +2; kết quả trong báo cáo hai tâm. |
| 64 | Giữ cụm +3? | **ĐÃ CHẠY:** membership giữ nhãn +3; kết quả trong báo cáo hai tâm. |
| 65 | Quay lại cụm cũ? | **ĐÃ CHẠY:** quay lại nhãn cũ tại +2…+10 đã mô tả và kiểm định null. |
| 66 | Tái xuất hiện +4…+10? | **ĐÃ CHẠY:** membership tái xuất hiện +4…+10 đã định lượng; không diễn giải là hit probability. |
| 67 | Membership có phụ thuộc tần suất? | **ĐÃ CHẠY:** holdout 2023+, decile tần suất 365 kỳ khóa từ training; chênh switched-return/stable-stay điều chỉnh decile +2…+10, block bootstrap và Holm; không phải hit probability. |
| 68 | Membership holdout? | **ĐÃ CHẠY:** holdout 2017-01-01–2026-12-20, 3.579 kỳ. |
| 69 | Block null cho membership? | **ĐÃ CHẠY:** circular-shift null 1.000 lần; không vượt null. |
| 70 | Có căn cứ sửa thuật toán cụm? | **ĐÃ ĐÁNH GIÁ:** tổng hợp kết quả holdout/null không có bằng chứng dự báo vượt đối chứng; quyết định giữ nguyên thuật toán, không phải kiểm định thống kê riêng. |

### 71–80 — phân tầng giải/vị trí/ngày trong tuần

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 71 | Top-10 Chủ nhật? | **ĐÃ CHẠY:** 1.092 kỳ; 69,49,61,03,29,88,20,57,95,43. |
| 72 | Top-10 Thứ hai? | **ĐÃ CHẠY:** 1.092 kỳ; 64,31,52,19,89,72,16,32,59,88. |
| 73 | Top-10 Thứ ba? | **ĐÃ CHẠY:** 1.093 kỳ; 66,71,78,62,21,36,55,75,73,26. |
| 74 | Top-10 Thứ tư? | **ĐÃ CHẠY:** 1.093 kỳ; 59,38,22,10,62,79,30,97,53,41. |
| 75 | Top-10 Thứ năm? | **ĐÃ CHẠY:** 1.094 kỳ; 75,96,24,83,10,84,94,35,54,72. |
| 76 | Top-10 Thứ sáu? | **ĐÃ CHẠY:** 1.094 kỳ; 94,44,84,86,92,48,31,54,63,68. |
| 77 | Top-10 Thứ bảy? | **ĐÃ CHẠY:** 1.092 kỳ; 80,52,88,77,76,24,10,14,48,00. |
| 78 | Chi-square theo thứ? | **ĐÃ CHẠY:** thứ Ba p danh nghĩa 0,04414; Holm bảy thứ ≈0,309, không còn ý nghĩa. |
| 79 | Holm/maxT theo giải/vị trí? | **ĐÃ CHẠY:** Holm family 33; không vị trí/nhóm giải nào còn qua hiệu chỉnh. |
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
| 88 | Circular-shift null toàn pipeline? | **ĐÃ CHẠY:** circular shift membership 1.000 lần; null không bác bỏ quan sát. Lưu ý không phải mô phỏng lại toàn bộ fit từ dữ liệu thô. |
| 89 | Block permutation bảo toàn vector kỳ? | **ĐÃ CHẠY:** block 30 ngày, 500 hoán vị vector membership/presence; Holm p đều 1,000. |
| 90 | Holm/maxT family-wide? | **ĐÃ CHẠY:** Holm cho 6 chân trời membership và family 33 phân tầng; không phát hiện tín hiệu qua hiệu chỉnh. |

### 91–100 — walk-forward, calibration, quyết định dự đoán

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 91 | Walk-forward Top-10 cửa sổ 30? | **ĐÃ CHẠY:** 1.000 kỳ, 2,637 hits/kỳ; CI excess [-0,070; +0,145]. |
| 92 | Cửa sổ 60? | **ĐÃ CHẠY:** 2,696; CI [-0,011; +0,209]. |
| 93 | Cửa sổ 120? | **ĐÃ CHẠY:** 2,655; CI [-0,048; +0,162]. |
| 94 | Cửa sổ 365? | **ĐÃ CHẠY:** 2,689; CI [-0,014; +0,195]. |
| 95 | Cửa sổ 730? | **ĐÃ CHẠY:** 2,628; CI [-0,063; +0,119]. |
| 96 | Cửa sổ 1.825? | **ĐÃ CHẠY:** 2,595; CI [-0,100; +0,088]. |
| 97 | EGM đúng cửa sổ gần nhất? | **ĐÃ CHẠY:** 2,687 hits/kỳ; CI excess [-0,015; +0,192], chứa 0. |
| 98 | Calibration Brier/log-loss? | **BỊ CHẶN:** chưa có xác suất dự báo khóa trước và mẫu prospective phù hợp. |
| 99 | So sánh xác nhận ngoài mẫu sau hiệu chỉnh đa kiểm định? | **BỊ CHẶN:** null family-wide và calibration chưa hoàn tất. |
| 100 | Có đủ bằng chứng thay đổi dự đoán chính thức? | **BỊ CHẶN:** không; không thay đổi mô hình/trọng số/ứng viên chính thức. |

## Quyết định dự đoán

- EGM Top-10 mới: **53 · 31 · 99 · 61 · 97 · 12 · 26 · 68 · 52 · 70** — chỉ là danh sách xếp hạng nghiên cứu.
- Walk-forward 1.000 kỳ EGM đạt 2,687 lượt/kỳ so với baseline 2,60, nhưng CI block-bootstrap vẫn chứa 0; chưa đủ bằng chứng để tăng trọng số hoặc gọi là lợi thế.
- Phát hiện lỗi script backtest cũ làm sai cửa sổ EGM; cần dùng script phiên này cho các kiểm tra tiếp theo.
- **Chưa tạo bản ghi dự đoán thủ công trên Supabase**: truy vấn `public.lotolab_daily_predictions` cho ngày 2026-12-21 trả về 0 dòng. Khi mở trang Dự đoán, mã hiện hành sẽ tự tính và lưu bộ tổng hợp nếu chưa có bản ghi hôm nay; không thay thế pipeline đó bằng riêng EGM. Không sửa thuật toán, không thay trọng số 40/25/20/15 hoặc shadow 15%, không sửa UI/production.

Kết luận: có một danh sách EGM thử nghiệm mới và một lỗi trong script backtest cũ đã được xác định. Chưa có bằng chứng holdout đủ mạnh để thay đổi dự đoán chính thức.


## Follow-up 21/12 — bổ sung vòng 57, 67 và đánh giá vòng 70

Chi tiết và mã tái lập: `research/session-2026-12-21-turnover-frequency-adjustment.md` và `.js`. Kết quả: turnover theo vị trí 49,8652% trên 198.874 slot; membership persistence đã điều chỉnh decile tần suất 365 kỳ trong holdout 2023+, không chuyển thành xác suất trúng. Vòng 70 là review quyết định, không phải kiểm định độc lập.

**Tally sau đối chiếu:** 85/100 đã kiểm tra hoặc đánh giá; 14 bị chặn (24–25, 27–30, 47–50, 80, 98–100); vòng 62 không áp dụng vì tautology +1. Nguồn snapshot xác minh SHA `dc60231bb2013286a0758001ce34fe5d59ffcfcb`, 683.459 byte. Giữ nguyên mô hình và production.


## Cập nhật nguồn 22/12/2026 (không tăng tally)

Nguồn CSV hiện có 7.651 kỳ đến 2026-12-21; 28 cột; 683.548 ký tự UTF-8; audit mới: 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống và 101 ngày lịch khuyết. Vòng 10 được refresh về snapshot nguồn; không chạy lại các phép thử lịch sử nên tally vẫn 85/100 đã chạy/đánh giá, 14 bị chặn, vòng 62 không áp dụng. Protocol prospective +4 có 8/500 anchor đủ target (calibration 8/200, confirmation 0/300); chưa mở outcome.

Chi tiết và mã: `research/session-2026-12-22-source-and-prospective-progress.md` và `.js`.


## Phiên tái kiểm tra 23/12/2026 — delta so với master ledger

- 33/100 vòng được chạy lại thực tế trong phiên: 01–20, 41–46, 91–97. Kết quả đầy đủ, câu hỏi, cửa sổ, phương pháp và kết luận nằm trong `research/session-2026-12-23-walkforward-refresh.md`.
- 52 vòng khác giữ kết quả lịch sử từ phiên trước; không tuyên bố đã tái chạy trong phiên này.
- 14 vòng tiếp tục bị chặn: 24–25, 27–30, 47–50, 80, 98–100. Vòng 62 không áp dụng (tautology theo định nghĩa).
- Tally tổng lịch sử giữ nguyên: 85 đã chạy/đánh giá, 14 bị chặn, 1 không áp dụng. Không cộng trùng các lần chạy lại.


## Refresh phiên 25/12/2026 — delta, không cộng trùng tally

- Thực thi lại 33 vòng: 01–20, 41–46, 91–97 trên `data/xsmb-2-digits.csv` của chính repo main (7.656 kỳ đến 23/12; blob `eb70378bb1f1c294a270cc354d2e9f58f481732e`). Chi tiết và số đo trong `research/session-2026-12-25-source-baseline-walkforward.md`.
- Các vòng còn lại không chạy lại trong phiên; 21–40 (ngoài 41–46), 47–50, 51–90, 98–100 tiếp tục giữ trạng thái lịch sử/bị chặn theo ledger. Không tạo kết quả mới cho các nhóm này.
- Master tally giữ nguyên 85 đánh giá, 14 bị chặn, 1 không áp dụng. Không tăng tally vì refresh các phép đo đã có.


## Delta phiên 26/12/2026

- Tái chạy thực tế 27 vòng: 01–20 và 91–97. Báo cáo đầy đủ tại research/session-2026-12-26-refresh.md; script tại research/session-2026-12-26-refresh.js.
- CSV main mới nhất tại snapshot: 7.658 kỳ đến 25/12/2026; blob 07ebb1d2c168e8bbff667151cbb310fc388ef428. Audit 0 lỗi, 0 ngày trùng, 22 gap intervals, 98 ngày lịch thiếu.
- Kết quả 26/12 được đối chiếu từ hai nguồn ngoài, chỉ dùng prospective scoring, không chèn vào CSV chuẩn. Top-10 30 kỳ chạm 1/10 (số 93) trong kỳ đó; một kỳ không đủ kết luận.
- Các vòng không được chạy lại vẫn giữ trạng thái lịch sử hoặc blocked; không cộng trùng. Master tally giữ 85 đánh giá, 14 blocked, vòng 62 không áp dụng.


## Refresh phiên 28/12/2026 — delta, không cộng trùng tally

- 26 vòng chạy thực tế trong phiên: 01–08, 10–20, 91–97. Vòng 09 và 21–90, 98–100 không chạy trong phiên; trạng thái chi tiết tại `research/session-2026-12-28-refresh.md`.
- CSV main: 7.658 kỳ đến 2026-12-25, blob `07ebb1d2c168e8bbff667151cbb310fc388ef428`. Top-10 30 kỳ chấm 4/10 trên kết quả 28/12; chỉ một kỳ, không suy luận lợi thế.
- Master tally giữ nguyên 85 đánh giá, 14 blocked, vòng 62 N/A. Không cộng trùng và không đổi mô hình.


## Refresh phiên 29/12/2026 — delta, không cộng trùng tally

- Phiên này thực thi lại audit 01–08, 10; baseline frequency 11–16; walk-forward 91–96 và đối chiếu mức tham chiếu 97. Các kết quả chi tiết trong `research/session-2026-12-29-refresh.md`.
- CSV main 7.658 kỳ đến 2026-12-25; 0 dòng lỗi, 0 ngày trùng, 22 gap intervals/98 ngày thiếu. Top-10 30 kỳ: 04, 32, 08, 93, 97, 19, 42, 01, 61, 71.
- Walk-forward 1.000 kỳ, 26 slot G1-G7, reference 2,60 hits/draw: 30=2,656; 60=2,669; 120=2,636; 365=2,634; 730=2,606; 1.825=2,580. Chưa chạy bootstrap/null/correction trong phiên.
- Kết quả 29/12: ba nguồn công khai thống nhất; baseline Top-10 30 kỳ chạm 2/10 (19,93) trong G1-G7. Một kỳ không đủ kết luận; không cập nhật CSV canonical.
- Master tally giữ nguyên 85 đánh giá, 14 blocked, vòng 62 N/A; không cộng trùng. Trọng số/logic/UI/production giữ nguyên.
