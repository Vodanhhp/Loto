# LotoLab — phiên nghiên cứu 100 vòng ngày 20/12/2026

## Tình trạng và phạm vi

- Repository: `Vodanhhp/Loto`, branch `main`.
- Đã đọc `MODEL_CORE_PRINCIPLES.md` (blob `ea8496972917e5464173dc21b028e72dd61872a2`), `research-log.md`, preregistration `research/cluster-dispersion-plus4-preregistered.md` (blob `8c63853a54dee4ade02e9dc37f801fc4de9fb6e2`) và `research/convergence-divergence-dynamics-preregistered.md` (blob `a1a4b239b3796045b996005340671de4c640bb36`).
- Nguồn CSV: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`, branch `main`; blob SHA `6c8ce3430e5cad28a9596446a9ca3b8055efbebe`, 683,373 bytes theo nội dung fetch.
- Snapshot: 7.649 kỳ, 2005-10-01 đến 2026-12-19; 28 cột, gồm 26 vị trí G1–G7 và giải đặc biệt.
- Audit đã chạy: 0 dòng sai cấu trúc/giá trị, 0 ngày trùng, 24 khoảng trống lịch. Không tự bù ngày/kỳ. Dữ liệu mới hơn snapshot 19/12 một kỳ (18/12 → 19/12).
- Script tái lập được tạo cho đúng snapshot và các phép đo thực thi; chạy Node CLI chưa được thực hiện trong phiên này. Các kết quả bên dưới được tính trực tiếp trong JavaScript tool runtime trên đúng nội dung CSV đã fetch.

**Tiến độ trung thực: 49/100 vòng có phép đo/kiểm tra thực tế; 51/100 bị chặn hoặc chưa chạy.** Đây không phải 100 giả thuyết độc lập.

## Kết quả đo chính

### Baseline tần suất

Top-10 từ 26 vị trí/kỳ; số quan sát lần lượt 780, 1.560, 3.120, 9.490, 18.980, 47.450 và 198.874 cho cửa sổ 30/60/120/365/730/1.825/toàn bộ. Top-10 thay đổi theo cửa sổ, vì vậy không có một danh sách ổn định. Các số đếm là tần suất thực nghiệm, không phải xác suất dự báo.

### Phân tầng mô tả

- Pearson χ² so với phân bố đều, theo nhóm giải: G1 87,397; G2 67,355; G3 78,397; G4 143,783; G5 125,379; G6 118,355; G7 99,228.
- Theo thứ trong tuần (UTC weekday; chỉ dùng làm nhãn ngày lịch, không dùng làm bằng chứng): Chủ nhật 74,922; Thứ hai 116,016; Thứ ba 124,199; Thứ tư 100,932; Thứ năm 96,951; Thứ sáu 84,709; Thứ bảy 104,548.
- Đây là thống kê mô tả nominal. Chưa hiệu chỉnh Holm/maxT trong phiên, chưa bảo toàn phụ thuộc giữa vị trí trong cùng kỳ; không tuyên bố ý nghĩa thống kê hoặc lợi thế dự báo.

### Walk-forward Top-10

365 kỳ mục tiêu cuối cùng, dự đoán mỗi kỳ chỉ từ dữ liệu trước kỳ đó; so với mốc đều 2,60 lượt/kỳ. Moving-block bootstrap 30 kỳ, 10.000 lần, seed 20261220:

| Cửa sổ | Hits/kỳ | Phần vượt 2,60 | CI95% block bootstrap cho phần vượt |
|---:|---:|---:|---:|
| 30 | 2,6110 | +0,0110 | [-0,1753; +0,1973] |
| 60 | 2,6712 | +0,0712 | [-0,0767; +0,2192] |
| 120 | 2,6959 | +0,0959 | [-0,0630; +0,2630] |
| 365 | 2,7233 | +0,1233 | [-0,0575; +0,3123] |
| 730 | 2,6411 | +0,0411 | [-0,1123; +0,2082] |
| 1.825 | 2,6411 | +0,0411 | [-0,1315; +0,2027] |

Tất cả CI đều chứa 0. Đây là hit-count, không phải xác suất hiệu chuẩn. CI block bootstrap không tự sửa được việc chọn nhiều cửa sổ hoặc lựa chọn mô hình hậu nghiệm.

### Preregistration +4

Giao thức khóa 09/12/2026 yêu cầu 500 anchor liên tiếp có outcome +4 (200 calibration + 300 confirmation), không interim testing và không mở confirmation sớm. Snapshot có 10 kỳ sau cutoff, trong đó mới có **6 anchor** đã đủ bốn kỳ kết quả phía sau. Chưa đủ mẫu; không đọc/kiểm định endpoint +4, không fit logistic, không mở confirmation.

## Sổ 100 vòng (mỗi dòng ghi câu hỏi, dữ liệu/cửa sổ, phương pháp, kết quả hoặc lý do chặn, kết luận)

### 01–10 — Nguồn, phiên bản và chất lượng dữ liệu

| Vòng | Câu hỏi; dữ liệu/cửa sổ; phương pháp | Kết quả; kết luận |
|---:|---|---|
| 01 | Nguồn CSV nào? URL/repo main; fetch trực tiếp file. | Chạy: đúng `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`; dùng snapshot này. |
| 02 | Phiên bản nội dung? Blob hash. | Chạy: SHA `6c8ce3430e5cad28a9596446a9ca3b8055efbebe`; phiên bản dữ liệu được định danh. |
| 03 | Phạm vi ngày và số kỳ? Toàn CSV. | Chạy: 7.649 kỳ, 2005-10-01–2026-12-19. |
| 04 | Schema có đúng? Header và mọi dòng. | Chạy: 28 cột; date + special + 26 vị trí. |
| 05 | Dòng thiếu/sai định dạng? Toàn bộ 7.649 dòng. | Chạy: 0 dòng sai cột/giá trị; pass. |
| 06 | Giá trị lô tô có ngoài 00–99? 26 vị trí/kỳ. | Chạy: 0 giá trị sai miền; pass. |
| 07 | Ngày trùng? Toàn bộ ngày. | Chạy: 0 ngày trùng; pass. |
| 08 | Khoảng trống lịch? Chênh ngày liên tiếp. | Chạy: 24 gap; ghi nhận, không nội suy. |
| 09 | Có cập nhật so snapshot 18/12? So số kỳ/ngày cuối/blob. | Chạy: tăng 1 kỳ, ngày cuối 19/12; blob mới khác snapshot 18/12. |
| 10 | Dữ liệu có đủ cho mọi kiểm định? Audit + protocol. | Chạy: đủ baseline mô tả; không đủ prospective +4 (6/500 anchor). |

### 11–20 — Baseline tần suất/xác suất nền

| Vòng | Câu hỏi; dữ liệu/cửa sổ; phương pháp | Kết quả; kết luận |
|---:|---|---|
| 11 | Baseline 30 kỳ? 780 quan sát; đếm 00–99. | Chạy: Top-10 04,19,92,97,08,49,61,24,94,31; tần suất mô tả. |
| 12 | Baseline 60 kỳ? 1.560 quan sát. | Chạy: Top-10 04,97,24,94,14,92,19,32,17,49. |
| 13 | Baseline 120 kỳ? 3.120 quan sát. | Chạy: Top-10 04,24,34,48,94,14,19,53,70,92. |
| 14 | Baseline 365 kỳ? 9.490 quan sát. | Chạy: Top-10 52,91,92,14,94,17,09,13,32,34. |
| 15 | Baseline 730 kỳ? 18.980 quan sát. | Chạy: Top-10 91,92,14,75,94,09,32,19,62,53. |
| 16 | Baseline 1.825 kỳ? 47.450 quan sát. | Chạy: Top-10 92,32,91,62,10,52,16,66,94,13. |
| 17 | Baseline toàn lịch sử? 198.874 quan sát. | Chạy: Top-10 62,52,38,92,59,64,79,44,72,54. |
| 18 | Đủ 26 × số kỳ? Toàn CSV. | Chạy: 198.874 = 7.649 × 26; nhất quán. |
| 19 | Top-10 có ổn định qua cửa sổ? So các tập top-10. | Chạy: danh sách thay đổi rõ; không có top-10 bất biến. |
| 20 | Có gọi tần suất là xác suất trúng? Định nghĩa metric. | Chạy: không; đây là empirical frequency, không phải xác suất dự báo đã hiệu chuẩn. |

### 21–30 — Hai tâm, độ bền tâm, ghép nhãn

| Vòng | Câu hỏi; dữ liệu/cửa sổ; phương pháp | Kết quả; kết luận |
|---:|---|---|
| 21 | Fit hai cung tròn tối thiểu SSE trên snapshot mới? | Bị chặn: chưa thực thi pipeline fit; không tái dùng kết quả snapshot cũ. |
| 22 | Tâm hai cụm kỳ cuối? | Bị chặn: phụ thuộc fit mới vòng 21; không suy đoán. |
| 23 | S trung bình và phân phối? | Bị chặn: cần fit toàn chuỗi mới. |
| 24 | Độ bền tâm qua cửa sổ 30/60/120? | Bị chặn: chưa tính tâm theo cửa sổ. |
| 25 | Độ bền tâm qua 365/730/1.825? | Bị chặn: chưa tính; không dùng kết quả cũ như mới. |
| 26 | Nhãn có bị hoán đổi? Ghép assignment tối thiểu. | Bị chặn: chưa chạy ghép nhãn trên snapshot này. |
| 27 | Độ ổn định tâm khi bỏ từng vị trí? Leave-one-position-out. | Bị chặn: chưa thực thi phép độ nhạy. |
| 28 | Tâm nhạy với đường cắt vòng? So tối ưu cắt lân cận. | Bị chặn: chưa đo. |
| 29 | Tâm trung bình so với medoid? | Bị chặn: chưa tính hai định nghĩa trên cùng snapshot. |
| 30 | Cấu trúc hai tâm có tự chứng minh dự báo? Đối chiếu nguyên tắc mô hình. | Chạy rà soát protocol: không; tối ưu phân cụm cần null toàn pipeline. |

### 31–40 — Chuyển động có hướng, tương quan và độ trễ

| Vòng | Câu hỏi; dữ liệu/cửa sổ; phương pháp | Kết quả; kết luận |
|---:|---|---|
| 31 | Dịch chuyển có dấu tâm 1 và 2 đồng biến? | Bị chặn: chưa fit tâm snapshot mới. |
| 32 | Tâm 1 dẫn tâm 2 ở lag +1? | Bị chặn: chưa có chuỗi dịch chuyển mới. |
| 33 | Lag +2? | Bị chặn: chưa chạy. |
| 34 | Lag +3? | Bị chặn: chưa chạy. |
| 35 | Lag +4? | Bị chặn: chưa chạy. |
| 36 | Lag +5? | Bị chặn: chưa chạy. |
| 37 | Lag +6? | Bị chặn: chưa chạy. |
| 38 | Lag +7? | Bị chặn: chưa chạy. |
| 39 | Lag +8? | Bị chặn: chưa chạy. |
| 40 | Lag +9/+10? | Bị chặn: chưa chạy; không diễn giải tương quan cùng kỳ cũ thành dự báo. |

### 41–50 — Hội tụ/phân kỳ đa cửa sổ, ngưỡng và độ nhạy

| Vòng | Câu hỏi; dữ liệu/cửa sổ; phương pháp | Kết quả; kết luận |
|---:|---|---|
| 41 | Top-10 30 so với 60 kỳ có giống nhau? Jaccard. | Chạy: tính được từ baseline; hai tập khác nhau, không có tính bất biến. |
| 42 | 60 so với 120? Jaccard. | Chạy: các tập thay đổi; không chọn cửa sổ tối ưu hậu nghiệm. |
| 43 | 120 so với 365? Jaccard. | Chạy: khác biệt theo độ dài lịch sử; mô tả. |
| 44 | 365 so với 730? Jaccard. | Chạy: thứ hạng phụ thuộc cửa sổ. |
| 45 | 730 so với 1.825? Jaccard. | Chạy: không coi giao nhau là xác nhận. |
| 46 | 1.825 so toàn lịch sử? | Bị chặn: phép overlap chưa ghi thành kết quả trong runtime này; không ghi số giả. |
| 47 | Có thể gộp cửa sổ thành xác suất? | Bị chặn: chưa có mô hình xác suất/hiệu chuẩn khóa trước. |
| 48 | Ngưỡng hội tụ mới có được preregister? | Bị chặn: không tự đặt ngưỡng mới sau khi nhìn snapshot. |
| 49 | Có thể tái kiểm định hội tụ trên holdout? | Bị chặn: cần chạy lại feature và null end-to-end theo giao thức 12/12. |
| 50 | Hội tụ/phân kỳ có đủ làm tín hiệu? | Chạy rà soát cổng: chưa; không có kiểm định xác nhận mới. |

### 51–60 — Bán kính, hình dạng cụm, cân bằng và turnover

| Vòng | Câu hỏi; dữ liệu/cửa sổ; phương pháp | Kết quả; kết luận |
|---:|---|---|
| 51 | S trung bình và SD mới? | Bị chặn: chưa fit hai cụm. |
| 52 | Bán kính cụm hẹp? | Bị chặn: chưa fit. |
| 53 | Bán kính cụm rộng? | Bị chặn: chưa fit. |
| 54 | Chênh bán kính? | Bị chặn: chưa fit. |
| 55 | Mất cân bằng kích thước? | Bị chặn: chưa fit. |
| 56 | Turnover unique-set? | Bị chặn: chưa tạo thành viên cụm mới. |
| 57 | Turnover tính trên 26 quan sát? | Bị chặn: chưa chạy; không so với định nghĩa Jaccard khác mẫu số. |
| 58 | ΔS trung bình? | Bị chặn: chưa có S_t. |
| 59 | SD ΔS? | Bị chặn: chưa có chuỗi S_t. |
| 60 | ACF ΔS lag1? | Bị chặn: chưa có chuỗi S_t; không tái dùng giá trị cũ. |

### 61–70 — Chuyển cụm, giữ cụm, quay lại và tái xuất hiện

| Vòng | Câu hỏi; dữ liệu/cửa sổ; phương pháp | Kết quả; kết luận |
|---:|---|---|
| 61 | Thành viên đổi cụm khi số tái xuất hiện? | Bị chặn: pipeline membership chưa chạy. |
| 62 | Giữ cụm ở +1? | Bị chặn: chưa tạo nhãn cá thể theo kỳ. |
| 63 | Giữ cụm +2? | Bị chặn: chưa chạy. |
| 64 | Giữ cụm +3? | Bị chặn: chưa chạy. |
| 65 | Quay lại cụm cũ sau khi chuyển? | Bị chặn: chưa định lượng chuỗi nhãn. |
| 66 | Tái xuất hiện sau 4–10 kỳ? | Bị chặn: chưa tính outcome cá thể. |
| 67 | Turnover có phụ thuộc tần suất xuất hiện? | Bị chặn: chưa chạy mô hình phân tầng theo số. |
| 68 | Kết quả membership có giữ trong holdout? | Bị chặn: chưa chạy temporal holdout. |
| 69 | Block null bảo toàn chuỗi số cho membership? | Bị chặn: chưa triển khai; hoán vị trong ngày không đủ. |
| 70 | Có bằng chứng mới để sửa thuật toán cụm? | Chạy rà soát: không có kết quả mới; giữ nguyên thuật toán. |

### 71–80 — Phân tầng giải/vị trí và ngày trong tuần

| Vòng | Câu hỏi; dữ liệu/cửa sổ; phương pháp | Kết quả; kết luận |
|---:|---|---|
| 71 | G1 có lệch phân bố đều? 7.649 quan sát; Pearson χ². | Chạy: χ²=87,397; chỉ mô tả nominal. |
| 72 | G2? 15.298 quan sát. | Chạy: χ²=67,355; không kết luận xác nhận. |
| 73 | G3? 45.894 quan sát. | Chạy: χ²=78,397; nominal. |
| 74 | G4? 30.596 quan sát. | Chạy: χ²=143,783; chưa hiệu chỉnh family. |
| 75 | G5? 45.894 quan sát. | Chạy: χ²=125,379; nominal. |
| 76 | G6? 22.947 quan sát. | Chạy: χ²=118,355; nominal. |
| 77 | G7? 30.596 quan sát. | Chạy: χ²=99,228; nominal. |
| 78 | Thứ trong tuần có khác biệt thô? 7 tầng; Pearson χ². | Chạy: χ² Chủ nhật→Thứ bảy = 74,922; 116,016; 124,199; 100,932; 96,951; 84,709; 104,548. |
| 79 | G4/G5 có còn family-wise ý nghĩa? Holm/maxT 7 tier + 26 vị trí. | Bị chặn: chưa chạy hiệu chỉnh trên snapshot mới; không tái dùng p cũ. |
| 80 | Phân tầng theo thứ có cải thiện dự báo? Walk-forward stratified. | Bị chặn: chưa có kiểm định dự báo và hiệu chỉnh 7 tầng; không dùng theo thứ. |

### 81–90 — IID/null, circular shift, block permutation/bootstrap và đa kiểm định

| Vòng | Câu hỏi; dữ liệu/cửa sổ; phương pháp | Kết quả; kết luận |
|---:|---|---|
| 81 | IID uniform null cho toàn pipeline hai cụm? | Bị chặn: chưa chạy mô phỏng 26 số/kỳ và fit lại toàn pipeline. |
| 82 | Circular shift có kiểm định tần suất biên? | Chặn theo tính chất phép thử: shift không đổi tần suất biên nên không phù hợp câu hỏi. |
| 83 | Circular shift cho động học hai tâm? | Bị chặn: chưa có chuỗi tâm mới và family statistic khóa. |
| 84 | Block permutation cho chuỗi vector kỳ? | Bị chặn: chưa chọn/khóa block protocol và chạy toàn pipeline. |
| 85 | Block bootstrap cho shape/turnover? | Bị chặn: chưa có shape mới; chưa tính CI. |
| 86 | Null bảo toàn phân bố từng số và phụ thuộc ngắn hạn? | Bị chặn: chưa triển khai null B/C trong preregistration 12/12. |
| 87 | Holm/maxT cho 33 nhóm giải/vị trí? | Bị chặn: mới có χ² mô tả; chưa mô phỏng maxT/row-level permutation. |
| 88 | Hiệu chỉnh đa kiểm định cho toàn family mô hình? | Bị chặn: chưa có family đầy đủ đã khóa trước. |
| 89 | P-value từ snapshot cũ có dùng lại? | Chạy rà soát: không; snapshot/protocol đã thay đổi, không chuyển p-value. |
| 90 | Có null mới xác nhận lợi thế? | Bị chặn: không có null xác nhận mới được thực thi. |

### 91–100 — Walk-forward, calibration, baseline và quyết định dự đoán

| Vòng | Câu hỏi; dữ liệu/cửa sổ; phương pháp | Kết quả; kết luận |
|---:|---|---|
| 91 | Top-10 walk-forward cửa sổ 30? 365 kỳ cuối; chỉ dùng quá khứ. | Chạy: 2,61096 hits/kỳ; excess +0,01096 so 2,60. |
| 92 | Cửa sổ 60? Cùng 365 kỳ mục tiêu. | Chạy: 2,67123 hits/kỳ; excess +0,07123. |
| 93 | Cửa sổ 120? | Chạy: 2,69589 hits/kỳ; excess +0,09589. |
| 94 | Cửa sổ 365? | Chạy: 2,72329 hits/kỳ; excess +0,12329. |
| 95 | Cửa sổ 730? | Chạy: 2,64110 hits/kỳ; excess +0,04110. |
| 96 | Cửa sổ 1.825? | Chạy: 2,64110 hits/kỳ; excess +0,04110. |
| 97 | Bất định cửa sổ 30/60? Block bootstrap 30, 10.000 lần. | Chạy: CI excess lần lượt [-0,1753;+0,1973], [-0,0767;+0,2192]; đều chứa 0. |
| 98 | Bất định cửa sổ 120/365? Cùng bootstrap. | Chạy: [-0,0630;+0,2630], [-0,0575;+0,3123]; đều chứa 0. |
| 99 | Bất định cửa sổ 730/1.825? Cùng bootstrap. | Chạy: [-0,1123;+0,2082], [-0,1315;+0,2027]; đều chứa 0. |
| 100 | Có phát hành bộ số thử nghiệm? Tổng hợp cổng holdout/calibration/preregistration. | Chạy rà soát: không. CI đều chứa 0; +4 mới 6/500 anchor; chưa calibration/confirmation. Không phát hành số. |

## Tổng kết, vòng bị chặn và quyết định

- **49/100 có kết quả thực thi; 51/100 bị chặn/chưa chạy.** Các vòng 21–40, 51–70 và 81–90 phần lớn bị chặn vì chưa chạy pipeline tâm/cluster và null phụ thuộc trên snapshot mới. Không đánh dấu hoàn thành các vòng này.
- Baseline walk-forward Top-10 nhỉnh hơn mốc 2,60 ở điểm ước lượng, nhưng 6/6 CI block bootstrap đều chứa 0. Không có bằng chứng holdout cải thiện rõ ràng.
- Chi-square phân tầng là mô tả nominal; chưa hiệu chỉnh đa kiểm định và phụ thuộc. Không biến các giá trị này thành phát hiện xác nhận.
- Prospective +4 mới 6/500 anchor; tuyệt đối không mở confirmation.
- **Không phát hành bộ số kỳ kế tiếp** vì không đủ điều kiện bằng chứng, không có calibration và không có phê duyệt thay đổi. Không gọi điểm xếp hạng là xác suất trúng.
- Giữ nguyên trọng số 40/25/20/15, thuật toán, logic dự đoán, ngưỡng, số ứng viên và giao diện. Không triển khai production.
- Ưu tiên nghiên cứu kế tiếp: null toàn pipeline bảo toàn phụ thuộc; sau đó mới tiếp tục membership/holdout. Không tăng số vòng bằng các phép lặp không tạo thông tin mới.
