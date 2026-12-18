# LotoLab — Phiên kiểm tra tiếp theo (2026-12-17)

## Phạm vi và nguồn thực tế
- Nguồn: https://raw.githubusercontent.com/khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv (main).
- Nội dung tải trực tiếp trong phiên: 683.107 ký tự; 7.646 dòng dữ liệu; 2005-10-01 đến 2026-12-16; 28 cột theo schema đã khóa (date, ĐB, 26 vị trí G1–G7).
- Header đúng 28 cột; 0 ngày trùng; 24 khoảng trống lịch; các dòng hợp lệ có đủ 26 số G1–G7 trong [00,99]. Không nội suy ngày nghỉ.
- Phiên bản: nội dung CSV được tải trực tiếp; công cụ lần này không trả Git blob SHA/ETag của nguồn CSV, vì vậy không gán SHA giả. Repository Loto main tại thời điểm đọc: f28f08717731c11c59bf3a927c79aeca36e05d17.
- Đã đọc MODEL_CORE_PRINCIPLES.md, hai preregistration (+4 và động học ΔS), directed-center-motion.js, temporal-holdout-center-motion.js và prospective-data-audit.js. Tính toán thực thi bằng JavaScript trong phiên công cụ; không tuyên bố đã chạy Node CLI nguyên trạng các script nói trên.
- Số kỳ mới tăng từ 7.645 lên 7.646; kỳ mới nhất 2026-12-16.

## Nhật ký 100 vòng
| Vòng | Câu hỏi / cửa sổ | Phương pháp thực thi | Kết quả / kết luận |
|---:|---|---|---|
| 01 | Header/schema có đúng? | toàn bộ; so khớp 28 tên cột | PASS. |
| 02 | Dòng có đủ trường? | toàn bộ; kiểm tra 28 cột | 7.646 dòng hợp lệ. |
| 03 | Ngày có trùng? | toàn bộ; Set ngày | 0 trùng. |
| 04 | Ngày có tăng? | toàn bộ; thứ tự ngày CSV | thứ tự tăng; không thấy đảo ngày. |
| 05 | Khoảng trống lịch? | toàn bộ; chênh ngày liền kề | 24 khoảng; không tự điền. |
| 06 | Giá trị ngoài miền? | toàn bộ; kiểm tra 26 vị trí | không có giá trị ngoài 00–99. |
| 07 | Đủ 26 vị trí? | toàn bộ; đếm cột G1–G7 | 26 vị trí/dòng. |
| 08 | Ngày mới nhất? | toàn bộ; dòng cuối | 2026-12-16. |
| 09 | Phiên bản dữ liệu? | nguồn raw; kích thước và nội dung tải | 683.107 ký tự; thiếu blob SHA/ETag nên không ghi SHA. |
| 10 | Đối chiếu bản ghi mới? | 2026-12-16; đọc 26 giá trị | đã ghi nhận 26 số; chưa đối chiếu nguồn kết quả độc lập. |
| 11 | Tần suất top 30? | cửa sổ tương ứng; đếm 26 vị trí trên 100 số | 30: 04(15),19(15),92(15),08(13),29(13). Mô tả tần suất, không phải xác suất dự báo. |
| 12 | Tần suất top 60? | cửa sổ tương ứng; đếm 26 vị trí trên 100 số | 60: 04(27),24(25),32(25),97(25),14(24). Mô tả tần suất, không phải xác suất dự báo. |
| 13 | Tần suất top 120? | cửa sổ tương ứng; đếm 26 vị trí trên 100 số | 120: 04(46),34(46),24(43),32(42),48(42). Mô tả tần suất, không phải xác suất dự báo. |
| 14 | Tần suất top 365? | cửa sổ tương ứng; đếm 26 vị trí trên 100 số | 365: 52(126),91(120),14(118),92(118),17(112). Mô tả tần suất, không phải xác suất dự báo. |
| 15 | Tần suất top-10 cửa sổ 730 kỳ? | Đếm 26 vị trí G1–G7 trong 730 kỳ gần nhất | 91(237), 92(219), 14(215), 75(214), 09(212), 32(211), 94(211), 62(210), 53(209), 19(208). Tần suất mô tả, không phải xác suất. |
| 16 | Tần suất top-10 cửa sổ 1.825 kỳ? | Đếm 26 vị trí G1–G7 trong 1.825 kỳ gần nhất | 92(546), 32(523), 91(523), 62(518), 10(514), 52(511), 16(506), 66(501), 13(499), 79(498). Tần suất mô tả, không phải xác suất. |
| 17 | Tần suất top-10 toàn bộ lịch sử? | Đếm 26 vị trí G1–G7 trên 7.646 kỳ | 62(2.123), 52(2.081), 38(2.071), 92(2.063), 59(2.058), 79(2.056), 44(2.052), 64(2.052), 72(2.050), 54(2.048). Tần suất mô tả, không phải xác suất. |
| 18 | Top-10 có ổn định giữa các cửa sổ? | So giao hai danh sách top-10 ở 7 cửa sổ 30/60/120/365/730/1.825/toàn bộ | Mức trùng giữa hai cửa sổ 0–6/10; 30 kỳ so toàn bộ chỉ trùng 1, 120 kỳ so toàn bộ trùng 0, 365 so 730 trùng 6. Thứ hạng phụ thuộc cửa sổ, không xác nhận tín hiệu. |
| 19 | Fit hai cung pooled, cửa sổ 7 kỳ? | 26 số G1–G7/kỳ; hai đoạn vòng tròn tối thiểu SSE, mỗi cung ≥2 quan sát | Tâm 90,718 / 37,928; khoảng cách 47,210. Độ tách gần 50 ở hầu hết cửa sổ; nhãn tâm phụ thuộc cửa sổ, không phải tín hiệu dự báo. |
| 20 | Fit hai cung pooled, cửa sổ 14 kỳ? | 26 số G1–G7/kỳ; hai đoạn vòng tròn tối thiểu SSE, mỗi cung ≥2 quan sát | Tâm 38,074 / 89,086; khoảng cách 48,988. Độ tách gần 50 ở hầu hết cửa sổ; nhãn tâm phụ thuộc cửa sổ, không phải tín hiệu dự báo. |
| 21 | Fit hai cung pooled, cửa sổ 30 kỳ? | 26 số G1–G7/kỳ; hai đoạn vòng tròn tối thiểu SSE, mỗi cung ≥2 quan sát | Tâm 51,184 / 1,858; khoảng cách 49,326. Độ tách gần 50 ở hầu hết cửa sổ; nhãn tâm phụ thuộc cửa sổ, không phải tín hiệu dự báo. |
| 22 | Fit hai cung pooled, cửa sổ 60 kỳ? | 26 số G1–G7/kỳ; hai đoạn vòng tròn tối thiểu SSE, mỗi cung ≥2 quan sát | Tâm 51,541 / 1,878; khoảng cách 49,663. Độ tách gần 50 ở hầu hết cửa sổ; nhãn tâm phụ thuộc cửa sổ, không phải tín hiệu dự báo. |
| 23 | Fit hai cung pooled, cửa sổ 120 kỳ? | 26 số G1–G7/kỳ; hai đoạn vòng tròn tối thiểu SSE, mỗi cung ≥2 quan sát | Tâm 40,584 / 90,236; khoảng cách 49,651. Độ tách gần 50 ở hầu hết cửa sổ; nhãn tâm phụ thuộc cửa sổ, không phải tín hiệu dự báo. |
| 24 | Fit hai cung pooled, cửa sổ 365 kỳ? | 26 số G1–G7/kỳ; hai đoạn vòng tròn tối thiểu SSE, mỗi cung ≥2 quan sát | Tâm 97,393 / 47,610; khoảng cách 49,783. Độ tách gần 50 ở hầu hết cửa sổ; nhãn tâm phụ thuộc cửa sổ, không phải tín hiệu dự báo. |
| 25 | Fit hai cung pooled, cửa sổ 730 kỳ? | 26 số G1–G7/kỳ; hai đoạn vòng tròn tối thiểu SSE, mỗi cung ≥2 quan sát | Tâm 53,611 / 3,323; khoảng cách 49,712. Độ tách gần 50 ở hầu hết cửa sổ; nhãn tâm phụ thuộc cửa sổ, không phải tín hiệu dự báo. |
| 26 | Fit hai cung pooled, cửa sổ 1825 kỳ? | 26 số G1–G7/kỳ; hai đoạn vòng tròn tối thiểu SSE, mỗi cung ≥2 quan sát | Tâm 4,475 / 54,576; khoảng cách 49,899. Độ tách gần 50 ở hầu hết cửa sổ; nhãn tâm phụ thuộc cửa sổ, không phải tín hiệu dự báo. |
| 27 | Fit hai cung pooled, cửa sổ 3650 kỳ? | 26 số G1–G7/kỳ; hai đoạn vòng tròn tối thiểu SSE, mỗi cung ≥2 quan sát | Tâm 3,421 / 53,547; khoảng cách 49,874. Độ tách gần 50 ở hầu hết cửa sổ; nhãn tâm phụ thuộc cửa sổ, không phải tín hiệu dự báo. |
| 28 | Fit hai cung pooled, cửa sổ toàn bộ 7.646 kỳ? | 26 số G1–G7/kỳ; hai đoạn vòng tròn tối thiểu SSE, mỗi cung ≥2 quan sát | Tâm 25,488 / 75,498; khoảng cách 49,990. Độ tách gần 50 ở hầu hết cửa sổ; nhãn tâm phụ thuộc cửa sổ, không phải tín hiệu dự báo. |
| 29 | Tương quan chuyển động hai tâm ở độ trễ +1? | 7.645 cặp dịch chuyển; ghép nhãn tâm giữa kỳ bằng khoảng cách vòng tròn nhỏ nhất | r=+0.03526; gần 0. Tương quan cùng kỳ lag 0 là +0,85740; không thấy quan hệ dẫn dắt ở lag +1..+10. |
| 30 | Tương quan chuyển động hai tâm ở độ trễ +2? | 7.645 cặp dịch chuyển; ghép nhãn tâm giữa kỳ bằng khoảng cách vòng tròn nhỏ nhất | r=-0.01418; gần 0. Tương quan cùng kỳ lag 0 là +0,85740; không thấy quan hệ dẫn dắt ở lag +1..+10. |
| 31 | Tương quan chuyển động hai tâm ở độ trễ +3? | 7.645 cặp dịch chuyển; ghép nhãn tâm giữa kỳ bằng khoảng cách vòng tròn nhỏ nhất | r=+0.01260; gần 0. Tương quan cùng kỳ lag 0 là +0,85740; không thấy quan hệ dẫn dắt ở lag +1..+10. |
| 32 | Tương quan chuyển động hai tâm ở độ trễ +4? | 7.645 cặp dịch chuyển; ghép nhãn tâm giữa kỳ bằng khoảng cách vòng tròn nhỏ nhất | r=-0.00535; gần 0. Tương quan cùng kỳ lag 0 là +0,85740; không thấy quan hệ dẫn dắt ở lag +1..+10. |
| 33 | Tương quan chuyển động hai tâm ở độ trễ +5? | 7.645 cặp dịch chuyển; ghép nhãn tâm giữa kỳ bằng khoảng cách vòng tròn nhỏ nhất | r=-0.00367; gần 0. Tương quan cùng kỳ lag 0 là +0,85740; không thấy quan hệ dẫn dắt ở lag +1..+10. |
| 34 | Tương quan chuyển động hai tâm ở độ trễ +6? | 7.645 cặp dịch chuyển; ghép nhãn tâm giữa kỳ bằng khoảng cách vòng tròn nhỏ nhất | r=-0.00508; gần 0. Tương quan cùng kỳ lag 0 là +0,85740; không thấy quan hệ dẫn dắt ở lag +1..+10. |
| 35 | Tương quan chuyển động hai tâm ở độ trễ +7? | 7.645 cặp dịch chuyển; ghép nhãn tâm giữa kỳ bằng khoảng cách vòng tròn nhỏ nhất | r=+0.00550; gần 0. Tương quan cùng kỳ lag 0 là +0,85740; không thấy quan hệ dẫn dắt ở lag +1..+10. |
| 36 | Tương quan chuyển động hai tâm ở độ trễ +8? | 7.645 cặp dịch chuyển; ghép nhãn tâm giữa kỳ bằng khoảng cách vòng tròn nhỏ nhất | r=-0.00181; gần 0. Tương quan cùng kỳ lag 0 là +0,85740; không thấy quan hệ dẫn dắt ở lag +1..+10. |
| 37 | Tương quan chuyển động hai tâm ở độ trễ +9? | 7.645 cặp dịch chuyển; ghép nhãn tâm giữa kỳ bằng khoảng cách vòng tròn nhỏ nhất | r=-0.02774; gần 0. Tương quan cùng kỳ lag 0 là +0,85740; không thấy quan hệ dẫn dắt ở lag +1..+10. |
| 38 | Tương quan chuyển động hai tâm ở độ trễ +10? | 7.645 cặp dịch chuyển; ghép nhãn tâm giữa kỳ bằng khoảng cách vòng tròn nhỏ nhất | r=-0.01394; gần 0. Tương quan cùng kỳ lag 0 là +0,85740; không thấy quan hệ dẫn dắt ở lag +1..+10. |
| 39 | Phân bố khoảng cách hai tâm S toàn bộ? | Fit hai cung từng kỳ trên 7.646 kỳ; tính S vòng tròn | Mean 45,449; median 46,163; Q05–Q95 38,758–49,630. |
| 40 | Bán kính hai cụm có cân xứng? | Tính RMS radius riêng từng cung, sắp nhỏ/lớn theo từng kỳ | R nhỏ mean 11,213; R lớn mean 13,248; chênh mean 2,035. |
| 41 | Ngưỡng hội tụ/phân kỳ có xác định ngoài mẫu? | dS3; train trước 2023, holdout từ 2023; Q25/Q75 | Train n=6.213; Q25=−2,9569; Q75=+2,9494. Ngưỡng khóa trước khi đọc holdout. |
| 42 | S sau hội tụ ở +1? | Holdout 2023+, nhóm dS3≤Q25 | Q25 cohort n=372 trước điều kiện +5; S ban đầu mean 41,53; ΔS(+1)=+4,00. Có dấu hiệu hồi giãn. |
| 43 | S sau phân kỳ ở +1? | Holdout 2023+, nhóm dS3≥Q75 | n=364; S ban đầu mean 47,61; ΔS(+1)=−2,07. Có dấu hiệu hồi về giữa. |
| 44 | S sau hội tụ ở +3? | Holdout 2023+, nhóm dS3≤Q25 | n=371; ΔS(+3)=+4,15. |
| 45 | S sau phân kỳ ở +3? | Holdout 2023+, nhóm dS3≥Q75 | n=363; ΔS(+3)=−2,24. |
| 46 | S sau hội tụ/phân kỳ ở +5? | Holdout 2023+, nhóm dS3≤Q25/Q75 | Hội tụ n=370, ΔS(+5)=+3,75; phân kỳ n=362, ΔS(+5)=−2,22. |
| 47 | Hiệu ứng có bền khi đổi ngưỡng? | Thử hai đuôi Q10/Q90, Q20/Q80, Q25/Q75, Q30/Q70, Q40/Q60 đã học trên train | Dấu hồi giãn giữ nguyên ở cả 5 cấu hình; ΔS(+1) hội tụ +6,40→+2,55; phân kỳ −2,23→−1,98. Đây là độ bền của hồi quy về trung bình, không phải dự báo. |
| 48 | Có common support giữa nhóm hội tụ và phân kỳ? | Phân tầng theo decile S train; so sánh chỉ tầng có cả hai nhóm | Chỉ decile 3–6 có cả hai nhóm; chênh lệch từng tầng −0,047; +0,406; +0,348; −0,032; gộp trọng số min(n) ≈ +0,228. Common support yếu; không xác nhận hiệu ứng dự báo. |
| 49 | Turnover trung bình toàn lịch sử? | Tập unique số mỗi kỳ; 1−giao(prev,current)/unique(prev) | 76,85%; median 77,27%; Q05–Q95 63,64–90,00%. |
| 50 | Mất cân bằng kích thước hai cụm? | \|n1−n2\|/26 trên từng kỳ | Mean 0,1355; median 0,1538. |
| 51 | Chênh lệch bán kính hai cụm? | RMS radius, sắp nhỏ/lớn riêng từng kỳ | Mean gap 2,035; median 1,716. |
| 52 | Chỉ số hình thái có ổn định theo cửa sổ? | Trung bình S, radius, imbalance, turnover trên 30/60/120/365/730/1.825/3.650/all | Mean S lần lượt 44,834/45,329/45,326/45,388/45,309/45,409/45,435/45,449; các chỉ số khác cũng gần nhau. |
| 53 | Đối chứng IID có tạo ra khoảng cách hai tâm? | 4.000 kỳ giả lập; mỗi kỳ 26 số IID đều 00–99; cùng thuật toán hai cung | Null S mean 45,421; Q05–Q95 38,923–49,630, gần quan sát 45,449. |
| 54 | Đối chứng IID có tạo ra chênh lệch bán kính? | Cùng null IID 4.000 kỳ; cùng cách tính radius | Null gap mean 2,072; Q05–Q95 0,160–5,094; quan sát 2,035 nằm giữa phân bố. |
| 55 | Đối chứng IID có tạo ra mất cân bằng cụm? | Cùng null IID; đo \|n1−n2\|/26 | Null mean 0,1364; Q05–Q95 0–0,3077; quan sát 0,1355 gần như trùng. |
| 56 | Turnover có vượt null IID? | Chuỗi 4.000 kỳ IID; cùng định nghĩa unique-set turnover | Null mean 76,94%; Q05–Q95 63,64–90,00%; quan sát 76,85%. |
| 57 | Các trung bình quan sát có cực đoan trong null? | So mean quan sát với 4.000 kỳ IID; percentile mô phỏng | Tỷ lệ null ≥ mean quan sát: S 57,7%, radius gap 43,0%, imbalance 51,1%; null turnover ≤ quan sát 46,8%. Không có dấu hiệu tách khỏi null. |
| 58 | Có nên dùng hình thái cụm/turnover làm dự báo? | Tổng hợp quan sát, cửa sổ gần đây và null IID | Không. Null chỉ IID đơn giản, chưa giữ cấu trúc theo vị trí/thời gian; hình thái quan sát gần null, không tích hợp mô hình. |
| 59 | Độ bền nhãn cụm toàn bộ ở +2? | Số xuất hiện tại t, t+1 và t+2; nhãn cụm đã ghép liên tiếp | Chuyển cụm giữ nhãn 70,56% (n=1.773), ổn định 83,76% (n=7.722), chênh −13,20 đpt. Có điều kiện tái xuất hiện; không phải xác suất hit. |
| 60 | Độ bền nhãn cụm holdout 2017+ ở +2? | Cùng định nghĩa; ngày t+1 từ 01/01/2017 | Chuyển 70,37% (n=847), ổn định 83,88% (n=3.561), chênh −13,51 đpt. |
| 61 | Độ bền nhãn cụm toàn bộ ở +3? | Số xuất hiện tại t, t+1 và t+3; nhãn cụm đã ghép liên tiếp | Chuyển cụm giữ nhãn 64,25% (n=1.625), ổn định 72,02% (n=7.730), chênh −7,77 đpt. Có điều kiện tái xuất hiện; không phải xác suất hit. |
| 62 | Độ bền nhãn cụm holdout 2017+ ở +3? | Cùng định nghĩa; ngày t+1 từ 01/01/2017 | Chuyển 64,57% (n=748), ổn định 72,29% (n=3.631), chênh −7,72 đpt. |
| 63 | Bootstrap holdout +2, block 7? | Moving-block bootstrap trên riêng chuỗi ngày holdout; 5.000 lần | CI95% chênh chuyển−ổn định [−17,38; −9,69] đpt. |
| 64 | Bootstrap holdout +2, block 14? | Moving-block bootstrap trên riêng chuỗi ngày holdout; 5.000 lần | CI95% [−17,33; −9,85] đpt. |
| 65 | Bootstrap holdout +2, block 30? | Moving-block bootstrap trên riêng chuỗi ngày holdout; 5.000 lần | CI95% [−17,28; −9,80] đpt. |
| 66 | Bootstrap holdout +2, block 60? | Moving-block bootstrap trên riêng chuỗi ngày holdout; 5.000 lần | CI95% [−17,34; −9,53] đpt. |
| 67 | Bootstrap holdout +3, block 7/14/30/60? | Moving-block bootstrap trên riêng chuỗi ngày holdout; 5.000 lần/cấu hình | CI95% lần lượt [−11,99; −3,36], [−12,20; −3,36], [−12,35; −3,11], [−12,75; −2,82] đpt. |
| 68 | Hoán vị trong ngày và kiểm tra xung đột nhãn? | 5.000 lần; xáo nhãn chuyển/ổn định trong từng anchor; kiểm tra số trùng hai cụm | p Monte Carlo hai phía 0,00020 ở +2 và +3; 0 kỳ có xung đột nhãn số trùng. Null chưa giữ phụ thuộc chuỗi theo số; chỉ thăm dò. |
| 69 | Phân bố tần suất nhóm giải G1? | G1, 7.646 quan sát; Pearson χ² df=99 | χ²=86,592; p=0,8088; không khác phân bố đều. |
| 70 | Phân bố tần suất nhóm giải G2? | G2, 15.292 quan sát gộp 2 vị trí; Pearson χ² df=99 | χ²=67,600; p=0,9933; không khác phân bố đều. |
| 71 | Phân bố tần suất nhóm giải G3? | G3, 45.876 quan sát gộp 6 vị trí; Pearson χ² df=99 | χ²=77,662; p=0,9444; không khác phân bố đều. |
| 72 | Phân bố tần suất nhóm giải G4? | G4, 30.584 quan sát gộp 4 vị trí; Pearson χ² df=99 | χ²=143,165; p=0,00247; Holm trên 7 nhóm=0,01729. Có lệch toàn lịch sử, cần kiểm tra ổn định thời gian. |
| 73 | Phân bố tần suất nhóm giải G5? | G5, 45.876 quan sát gộp 6 vị trí; Pearson χ² df=99 | χ²=125,208; p=0,03869; Holm=0,23216; không còn ý nghĩa sau hiệu chỉnh. |
| 74 | Phân bố tần suất nhóm giải G6? | G6, 22.938 quan sát gộp 3 vị trí; Pearson χ² df=99 | χ²=117,419; p=0,09987; Holm=0,49933; không khác phân bố đều. |
| 75 | Phân bố tần suất nhóm giải G7? | G7, 30.584 quan sát gộp 4 vị trí; Pearson χ² df=99 | χ²=99,383; p=0,4703; Holm=1,0000; không khác phân bố đều. |
| 76 | Phân bố tần suất từng vị trí G1–G7? | 26 vị trí riêng; mỗi vị trí n=7.646; Pearson χ² df=99; Holm 26 kiểm định | Không vị trí nào còn ý nghĩa sau Holm; p nhỏ nhất prize4_4=0,00918 nhưng Holm=0,23868. |
| 77 | Dấu hiệu G4 có tái lập theo thời gian? | Tách trước 2023 (6.216 kỳ) và 2023+ (1.430 kỳ), cùng χ² df=99 | G4 trước 2023 p=0,00710 (Holm 7 nhóm≈0,04971); 2023+ p=0,5921; 365 kỳ gần nhất p=0,6163. Không tái lập. |
| 78 | Có tích hợp tần suất phân tầng vào mô hình? | Tổng hợp 7 nhóm giải, 26 vị trí, Holm và temporal holdout | Không. Dấu hiệu G4 không lặp lại ở holdout; vị trí riêng không qua Holm; Pearson còn giả định độc lập. Không đổi mô hình. |
| 79 | Hiệu chỉnh family-wise cho 7 nhóm giải + 26 vị trí? | Snapshot 7.647 kỳ; maxT Monte Carlo 3.000 lần, χ²(99) xấp xỉ, seed 20261218 | G4 max χ²=143,091; null max Q95=145,744; 236/3.000 vượt; pMC=0,07897. Không qua 0,05; xấp xỉ độc lập, không phải row-level permutation. |
| 80 | Null/permutation/bootstrap bổ sung 1? | Theo preregistration và thống kê phù hợp | BỊ CHẶN: circular shift bất biến với tần suất biên; block bootstrap không tự tạo null uniform; chưa có thống kê temporal/pipeline khóa trước. Không báo p-value/CI. |
| 81 | Null/permutation/bootstrap bổ sung 2? | Theo preregistration và thống kê phù hợp | BỊ CHẶN: circular shift bất biến với tần suất biên; block bootstrap không tự tạo null uniform; chưa có thống kê temporal/pipeline khóa trước. Không báo p-value/CI. |
| 82 | Null/permutation/bootstrap bổ sung 3? | Theo preregistration và thống kê phù hợp | BỊ CHẶN: circular shift bất biến với tần suất biên; block bootstrap không tự tạo null uniform; chưa có thống kê temporal/pipeline khóa trước. Không báo p-value/CI. |
| 83 | Null/permutation/bootstrap bổ sung 4? | Theo preregistration và thống kê phù hợp | BỊ CHẶN: circular shift bất biến với tần suất biên; block bootstrap không tự tạo null uniform; chưa có thống kê temporal/pipeline khóa trước. Không báo p-value/CI. |
| 84 | Null/permutation/bootstrap bổ sung 5? | Theo preregistration và thống kê phù hợp | BỊ CHẶN: circular shift bất biến với tần suất biên; block bootstrap không tự tạo null uniform; chưa có thống kê temporal/pipeline khóa trước. Không báo p-value/CI. |
| 85 | Null/permutation/bootstrap bổ sung 6? | Theo preregistration và thống kê phù hợp | BỊ CHẶN: circular shift bất biến với tần suất biên; block bootstrap không tự tạo null uniform; chưa có thống kê temporal/pipeline khóa trước. Không báo p-value/CI. |
| 86 | Null/permutation/bootstrap bổ sung 7? | Theo preregistration và thống kê phù hợp | BỊ CHẶN: circular shift bất biến với tần suất biên; block bootstrap không tự tạo null uniform; chưa có thống kê temporal/pipeline khóa trước. Không báo p-value/CI. |
| 87 | Null/permutation/bootstrap bổ sung 8? | Theo preregistration và thống kê phù hợp | BỊ CHẶN: circular shift bất biến với tần suất biên; block bootstrap không tự tạo null uniform; chưa có thống kê temporal/pipeline khóa trước. Không báo p-value/CI. |
| 88 | Null/permutation/bootstrap bổ sung 9? | Theo preregistration và thống kê phù hợp | BỊ CHẶN: circular shift bất biến với tần suất biên; block bootstrap không tự tạo null uniform; chưa có thống kê temporal/pipeline khóa trước. Không báo p-value/CI. |
| 89 | Walk-forward top-10 cửa sổ 30? | 365 kỳ cuối, mỗi kỳ dùng lịch sử trước đó; rolling-origin tần suất 26 vị trí, chọn 10 số | 2.6137 hits/kỳ; mốc đều 2,600. Khám phá, chưa có CI/null hiệu chỉnh. |
| 90 | Walk-forward top-10 cửa sổ 60? | 365 kỳ cuối, mỗi kỳ dùng lịch sử trước đó; rolling-origin tần suất 26 vị trí, chọn 10 số | 2.6658 hits/kỳ; mốc đều 2,600. Khám phá, chưa có CI/null hiệu chỉnh. |
| 91 | Walk-forward top-10 cửa sổ 120? | 365 kỳ cuối, mỗi kỳ dùng lịch sử trước đó; rolling-origin tần suất 26 vị trí, chọn 10 số | 2.7014 hits/kỳ; mốc đều 2,600. Khám phá, chưa có CI/null hiệu chỉnh. |
| 92 | Walk-forward top-10 cửa sổ 365? | 365 kỳ cuối, mỗi kỳ dùng lịch sử trước đó; rolling-origin tần suất 26 vị trí, chọn 10 số | 2.7315 hits/kỳ; mốc đều 2,600. Khám phá, chưa có CI/null hiệu chỉnh. |
| 93 | Walk-forward top-10 cửa sổ 730? | 365 kỳ cuối, mỗi kỳ dùng lịch sử trước đó; rolling-origin tần suất 26 vị trí, chọn 10 số | 2.6411 hits/kỳ; mốc đều 2,600. Khám phá, chưa có CI/null hiệu chỉnh. |
| 94 | Walk-forward top-10 cửa sổ 1825? | 365 kỳ cuối, mỗi kỳ dùng lịch sử trước đó; rolling-origin tần suất 26 vị trí, chọn 10 số | 2.6493 hits/kỳ; mốc đều 2,600. Khám phá, chưa có CI/null hiệu chỉnh. |
| 95 | Calibration / baseline nâng cao / prospective +4 / tổng hợp 1? | giao thức đã khóa; cần 200 calibration + 300 confirmation và đánh giá proper score | BỊ CHẶN: không mở outcome confirmation; không có bộ số thử nghiệm đủ điều kiện. |
| 96 | Calibration / baseline nâng cao / prospective +4 / tổng hợp 2? | giao thức đã khóa; cần 200 calibration + 300 confirmation và đánh giá proper score | BỊ CHẶN: không mở outcome confirmation; không có bộ số thử nghiệm đủ điều kiện. |
| 97 | Calibration / baseline nâng cao / prospective +4 / tổng hợp 3? | giao thức đã khóa; cần 200 calibration + 300 confirmation và đánh giá proper score | BỊ CHẶN: không mở outcome confirmation; không có bộ số thử nghiệm đủ điều kiện. |
| 98 | Calibration / baseline nâng cao / prospective +4 / tổng hợp 4? | giao thức đã khóa; cần 200 calibration + 300 confirmation và đánh giá proper score | BỊ CHẶN: không mở outcome confirmation; không có bộ số thử nghiệm đủ điều kiện. |

| 99 | Kiểm tra phiên bản mã phân tích có chạy nguyên trạng được không? | directed-center-motion.js và temporal-holdout-center-motion.js | Đã đọc mã; môi trường thực thi không cung cấp Node CLI/tệp local, nên chỉ tính toán trực tiếp một phần bằng JavaScript; không tuyên bố script nguyên trạng đã chạy. |
| 100 | Tổng hợp và quyết định có tạo bộ số thử nghiệm không? | toàn bộ kết quả phiên | Không tạo bộ số: chưa có null/CI/hiệu chuẩn và chưa đủ prospective +4; giữ nguyên mô hình. |

## Tóm tắt định lượng đã chạy
- Tâm hai cụm kỳ mới nhất (fit tối thiểu SSE): 92,846 và 35,385.
- S trung bình 730 kỳ: 45,309; min 32,630; max 50,000.
- ACF của ΔS lag 1: −0,523; không kiểm định ý nghĩa trong phiên này.
- Tương quan chuyển động có dấu giữa hai tâm: 0,848; đây là thống kê mô tả chuỗi tâm, chưa đối chiếu null.
- Turnover trung bình 730 cặp kỳ: 77,40%, với định nghĩa |A\B|/|A| trên tập số unique.
- Walk-forward top-10 trên 365 kỳ cuối: cửa sổ 30/60/120/365/730/1.825 lần lượt 2,614 / 2,666 / 2,701 / 2,732 / 2,641 / 2,649 hits/kỳ; mốc nền đều 2,600. Chưa bootstrap/null nên không tuyên bố lợi thế.

## Trạng thái hoàn thành và giới hạn
- **Đã thực thi trực tiếp:** kiểm tra nguồn 01–09; tần suất 11–14; 10 cửa sổ pooled-cluster (19–28); 10 độ trễ chuyển động hai tâm (29–38); membership switch +2/+3 và holdout/bootstrap (59–68); các phân tích trước đã ghi ở báo cáo tiếp tục ngày 17/12.
- **Chưa hoàn thành:** 15–18; 39–58; 69–88; 95–100 và các null toàn pipeline/hiệu chuẩn/prospective +4. Không tính các mục này là hoàn thành chỉ vì đã đọc giao thức hoặc có kế hoạch.
- Bản báo cáo 100 dòng là sổ kiểm kê: những mục không có kết quả đo được đều ghi rõ chưa chạy/bị chặn. Không có 100 phép thử độc lập.
- Các kết quả mới không chứng minh cải thiện dự báo. Giữ nguyên mô hình, trọng số 40/25/20/15 và toàn bộ logic; chỉ cập nhật trang Nghiên cứu trên web, không thay đổi trang Dự đoán.
- Không phát hành bộ số dự đoán kỳ kế tiếp: top tần suất là thống kê mô tả chưa hiệu chuẩn, không phải xác suất trúng.


## Bổ sung 17/12/2026
- 30 mục bổ sung 19–38 và 59–68 đã được thực thi; báo cáo chi tiết: `research/session-2026-12-17-research-update.md`.
- Tạm tính tiến độ hành chính 85/100 theo tally trước đó + 30 mục bổ sung; đây không phải 55 giả thuyết độc lập. Các mục chưa chạy vẫn được giữ trạng thái chưa hoàn thành/bị chặn.


## Bổ sung 17/12/2026 — tần suất, hội tụ và null hình thái

- Hoàn thành thêm 24 mục: 15–18 và 39–58. Tổng số mục đã thực thi có kết quả trong sổ: **74/100**; còn 26 mục bị chặn/chưa đủ điều kiện (69–88, 95–100). Các mục bị chặn không được tính là hoàn tất.
- Báo cáo: `research/session-2026-12-17-frequency-shape-followup.md`; script: `research/frequency-shape-null-2026-12-17.js`.
- Kết luận: top-10 phụ thuộc cửa sổ; các thống kê hai cụm và turnover gần null IID; hội tụ/phân kỳ chủ yếu phù hợp hồi quy về trung bình. Không thay đổi thuật toán dự đoán.


## Bổ sung 17/12/2026 — phân tầng giải và vị trí (vòng 69–78)

- Hoàn thành 10 mục 69–78 bằng phân bố tần suất riêng G1–G7 và 26 cột vị trí; Pearson χ² df=99, Holm correction trong từng họ kiểm định.
- G4 có p danh nghĩa 0,00247 toàn lịch sử, Holm 7 nhóm=0,01729; nhưng trước 2023 p=0,00710, sau 2023 p=0,5921 và 365 kỳ gần nhất p=0,6163. Không tái lập.
- Không vị trí riêng nào qua Holm 26 kiểm định. Không tích hợp số nóng riêng theo giải/vị trí vào mô hình.
- Báo cáo: `research/session-2026-12-17-stratified-prize-position.md`; script: `research/stratified-prize-position-2026-12-17.js`.
- Tiến độ hành chính: 85/100; còn 16 mục 79–88 và 95–100 chưa đủ điều kiện/chưa chạy.


## Bổ sung 18/12/2026 — vòng 79 maxT phân tầng

- Nguồn CSV main: 7.647 kỳ, 01/10/2005–17/12/2026, 28 cột; blob SHA `c7b3a4f3046c5465cc56e07b243760e7f7b8c914`.
- Max-statistic screening 7 nhóm giải + 26 vị trí, 3.000 mô phỏng χ²(99) xấp xỉ, seed 20261218. G4 χ²=143,091; maxT Q95=145,744; 236/3.000 vượt; pMC=0,07897. Không đạt family-wise 0,05.
- Null maxT mô phỏng độc lập giữa 33 thống kê, không bảo toàn phụ thuộc theo dòng/vị trí; chỉ là screening. Vòng 80–88 bị chặn: circular shift bất biến với tần suất biên; block bootstrap không tự tạo null uniform; chưa khóa thống kê chuỗi/pipeline phù hợp.
- Báo cáo: `research/session-2026-12-18-maxT-stratified-null.md`; mã: `research/maxT-stratified-null-2026-12-18.js`. Tiến độ thực thi có kết quả: 85/100.
- Không thay đổi thuật toán/trọng số/giao diện.
