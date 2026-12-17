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
| 15 | Tần suất top 730? | cửa sổ tương ứng; đếm 26 vị trí trên 100 số | 730: chưa trích top trong phiên; chỉ baseline S/cụm. Bị chặn: chưa thực thi phép tính riêng. |
| 16 | Tần suất top 1825? | cửa sổ tương ứng; đếm 26 vị trí trên 100 số | 1.825: chưa tính. Bị chặn: chưa thực thi phép tính riêng. |
| 17 | Tần suất top toàn bộ? | cửa sổ tương ứng; đếm 26 vị trí trên 100 số | toàn bộ: chưa tính. Bị chặn: chưa thực thi phép tính riêng. |
| 18 | Tần suất top ổn định top-10? | cửa sổ tương ứng; đếm 26 vị trí trên 100 số | độ ổn định top-10 qua cửa sổ: chưa tính. Bị chặn: chưa thực thi phép tính riêng. |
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
| 39 | Hội tụ/phân kỳ / ngưỡng 1? | S 730 kỳ; S là khoảng cách tâm | mean 45,309; min 32,630; max 50,000; ACF ΔS lag1 −0,523. Các ngưỡng, matching S và outcome tương lai chưa chạy. |
| 40 | Hội tụ/phân kỳ / ngưỡng 2? | S 730 kỳ; S là khoảng cách tâm | mean 45,309; min 32,630; max 50,000; ACF ΔS lag1 −0,523. Các ngưỡng, matching S và outcome tương lai chưa chạy. |
| 41 | Hội tụ/phân kỳ / ngưỡng 3? | S 730 kỳ; S là khoảng cách tâm | mean 45,309; min 32,630; max 50,000; ACF ΔS lag1 −0,523. Các ngưỡng, matching S và outcome tương lai chưa chạy. |
| 42 | Hội tụ/phân kỳ / ngưỡng 4? | S 730 kỳ; S là khoảng cách tâm | mean 45,309; min 32,630; max 50,000; ACF ΔS lag1 −0,523. Các ngưỡng, matching S và outcome tương lai chưa chạy. |
| 43 | Hội tụ/phân kỳ / ngưỡng 5? | S 730 kỳ; S là khoảng cách tâm | mean 45,309; min 32,630; max 50,000; ACF ΔS lag1 −0,523. Các ngưỡng, matching S và outcome tương lai chưa chạy. |
| 44 | Hội tụ/phân kỳ / ngưỡng 6? | S 730 kỳ; S là khoảng cách tâm | mean 45,309; min 32,630; max 50,000; ACF ΔS lag1 −0,523. Các ngưỡng, matching S và outcome tương lai chưa chạy. |
| 45 | Hội tụ/phân kỳ / ngưỡng 7? | S 730 kỳ; S là khoảng cách tâm | mean 45,309; min 32,630; max 50,000; ACF ΔS lag1 −0,523. Các ngưỡng, matching S và outcome tương lai chưa chạy. |
| 46 | Hội tụ/phân kỳ / ngưỡng 8? | S 730 kỳ; S là khoảng cách tâm | mean 45,309; min 32,630; max 50,000; ACF ΔS lag1 −0,523. Các ngưỡng, matching S và outcome tương lai chưa chạy. |
| 47 | Hội tụ/phân kỳ / ngưỡng 9? | S 730 kỳ; S là khoảng cách tâm | mean 45,309; min 32,630; max 50,000; ACF ΔS lag1 −0,523. Các ngưỡng, matching S và outcome tương lai chưa chạy. |
| 48 | Hội tụ/phân kỳ / ngưỡng 10? | S 730 kỳ; S là khoảng cách tâm | mean 45,309; min 32,630; max 50,000; ACF ΔS lag1 −0,523. Các ngưỡng, matching S và outcome tương lai chưa chạy. |
| 49 | Bán kính/hình dạng/cân bằng/turnover 1? | 730 kỳ; turnover tập số giữa kỳ | turnover trung bình 77,40% theo mẫu số là số unique kỳ trước. Bán kính, cân bằng và phân rã turnover chưa chạy. |
| 50 | Bán kính/hình dạng/cân bằng/turnover 2? | 730 kỳ; turnover tập số giữa kỳ | turnover trung bình 77,40% theo mẫu số là số unique kỳ trước. Bán kính, cân bằng và phân rã turnover chưa chạy. |
| 51 | Bán kính/hình dạng/cân bằng/turnover 3? | 730 kỳ; turnover tập số giữa kỳ | turnover trung bình 77,40% theo mẫu số là số unique kỳ trước. Bán kính, cân bằng và phân rã turnover chưa chạy. |
| 52 | Bán kính/hình dạng/cân bằng/turnover 4? | 730 kỳ; turnover tập số giữa kỳ | turnover trung bình 77,40% theo mẫu số là số unique kỳ trước. Bán kính, cân bằng và phân rã turnover chưa chạy. |
| 53 | Bán kính/hình dạng/cân bằng/turnover 5? | 730 kỳ; turnover tập số giữa kỳ | turnover trung bình 77,40% theo mẫu số là số unique kỳ trước. Bán kính, cân bằng và phân rã turnover chưa chạy. |
| 54 | Bán kính/hình dạng/cân bằng/turnover 6? | 730 kỳ; turnover tập số giữa kỳ | turnover trung bình 77,40% theo mẫu số là số unique kỳ trước. Bán kính, cân bằng và phân rã turnover chưa chạy. |
| 55 | Bán kính/hình dạng/cân bằng/turnover 7? | 730 kỳ; turnover tập số giữa kỳ | turnover trung bình 77,40% theo mẫu số là số unique kỳ trước. Bán kính, cân bằng và phân rã turnover chưa chạy. |
| 56 | Bán kính/hình dạng/cân bằng/turnover 8? | 730 kỳ; turnover tập số giữa kỳ | turnover trung bình 77,40% theo mẫu số là số unique kỳ trước. Bán kính, cân bằng và phân rã turnover chưa chạy. |
| 57 | Bán kính/hình dạng/cân bằng/turnover 9? | 730 kỳ; turnover tập số giữa kỳ | turnover trung bình 77,40% theo mẫu số là số unique kỳ trước. Bán kính, cân bằng và phân rã turnover chưa chạy. |
| 58 | Bán kính/hình dạng/cân bằng/turnover 10? | 730 kỳ; turnover tập số giữa kỳ | turnover trung bình 77,40% theo mẫu số là số unique kỳ trước. Bán kính, cân bằng và phân rã turnover chưa chạy. |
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
| 69 | Phân tầng giải/vị trí/thứ 1? | nhiều cửa sổ; cần đếm và kiểm soát đa kiểm định | BỊ CHẶN: chưa chạy bảng phân tầng có cỡ mẫu/kiểm định; không chọn top theo phân tầng. |
| 70 | Phân tầng giải/vị trí/thứ 2? | nhiều cửa sổ; cần đếm và kiểm soát đa kiểm định | BỊ CHẶN: chưa chạy bảng phân tầng có cỡ mẫu/kiểm định; không chọn top theo phân tầng. |
| 71 | Phân tầng giải/vị trí/thứ 3? | nhiều cửa sổ; cần đếm và kiểm soát đa kiểm định | BỊ CHẶN: chưa chạy bảng phân tầng có cỡ mẫu/kiểm định; không chọn top theo phân tầng. |
| 72 | Phân tầng giải/vị trí/thứ 4? | nhiều cửa sổ; cần đếm và kiểm soát đa kiểm định | BỊ CHẶN: chưa chạy bảng phân tầng có cỡ mẫu/kiểm định; không chọn top theo phân tầng. |
| 73 | Phân tầng giải/vị trí/thứ 5? | nhiều cửa sổ; cần đếm và kiểm soát đa kiểm định | BỊ CHẶN: chưa chạy bảng phân tầng có cỡ mẫu/kiểm định; không chọn top theo phân tầng. |
| 74 | Phân tầng giải/vị trí/thứ 6? | nhiều cửa sổ; cần đếm và kiểm soát đa kiểm định | BỊ CHẶN: chưa chạy bảng phân tầng có cỡ mẫu/kiểm định; không chọn top theo phân tầng. |
| 75 | Phân tầng giải/vị trí/thứ 7? | nhiều cửa sổ; cần đếm và kiểm soát đa kiểm định | BỊ CHẶN: chưa chạy bảng phân tầng có cỡ mẫu/kiểm định; không chọn top theo phân tầng. |
| 76 | Phân tầng giải/vị trí/thứ 8? | nhiều cửa sổ; cần đếm và kiểm soát đa kiểm định | BỊ CHẶN: chưa chạy bảng phân tầng có cỡ mẫu/kiểm định; không chọn top theo phân tầng. |
| 77 | Phân tầng giải/vị trí/thứ 9? | nhiều cửa sổ; cần đếm và kiểm soát đa kiểm định | BỊ CHẶN: chưa chạy bảng phân tầng có cỡ mẫu/kiểm định; không chọn top theo phân tầng. |
| 78 | Phân tầng giải/vị trí/thứ 10? | nhiều cửa sổ; cần đếm và kiểm soát đa kiểm định | BỊ CHẶN: chưa chạy bảng phân tầng có cỡ mẫu/kiểm định; không chọn top theo phân tầng. |
| 79 | Null/permutation/bootstrap/hiệu chỉnh 1? | theo preregistration; cần mô phỏng lại toàn pipeline | BỊ CHẶN: chưa thực thi IID, circular shift, block permutation/bootstrap và Holm; không có p-value/CI mới. |
| 80 | Null/permutation/bootstrap/hiệu chỉnh 2? | theo preregistration; cần mô phỏng lại toàn pipeline | BỊ CHẶN: chưa thực thi IID, circular shift, block permutation/bootstrap và Holm; không có p-value/CI mới. |
| 81 | Null/permutation/bootstrap/hiệu chỉnh 3? | theo preregistration; cần mô phỏng lại toàn pipeline | BỊ CHẶN: chưa thực thi IID, circular shift, block permutation/bootstrap và Holm; không có p-value/CI mới. |
| 82 | Null/permutation/bootstrap/hiệu chỉnh 4? | theo preregistration; cần mô phỏng lại toàn pipeline | BỊ CHẶN: chưa thực thi IID, circular shift, block permutation/bootstrap và Holm; không có p-value/CI mới. |
| 83 | Null/permutation/bootstrap/hiệu chỉnh 5? | theo preregistration; cần mô phỏng lại toàn pipeline | BỊ CHẶN: chưa thực thi IID, circular shift, block permutation/bootstrap và Holm; không có p-value/CI mới. |
| 84 | Null/permutation/bootstrap/hiệu chỉnh 6? | theo preregistration; cần mô phỏng lại toàn pipeline | BỊ CHẶN: chưa thực thi IID, circular shift, block permutation/bootstrap và Holm; không có p-value/CI mới. |
| 85 | Null/permutation/bootstrap/hiệu chỉnh 7? | theo preregistration; cần mô phỏng lại toàn pipeline | BỊ CHẶN: chưa thực thi IID, circular shift, block permutation/bootstrap và Holm; không có p-value/CI mới. |
| 86 | Null/permutation/bootstrap/hiệu chỉnh 8? | theo preregistration; cần mô phỏng lại toàn pipeline | BỊ CHẶN: chưa thực thi IID, circular shift, block permutation/bootstrap và Holm; không có p-value/CI mới. |
| 87 | Null/permutation/bootstrap/hiệu chỉnh 9? | theo preregistration; cần mô phỏng lại toàn pipeline | BỊ CHẶN: chưa thực thi IID, circular shift, block permutation/bootstrap và Holm; không có p-value/CI mới. |
| 88 | Null/permutation/bootstrap/hiệu chỉnh 10? | theo preregistration; cần mô phỏng lại toàn pipeline | BỊ CHẶN: chưa thực thi IID, circular shift, block permutation/bootstrap và Holm; không có p-value/CI mới. |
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
- Tạm tính tiến độ hành chính 55/100 theo tally trước đó + 30 mục bổ sung; đây không phải 55 giả thuyết độc lập. Các mục chưa chạy vẫn được giữ trạng thái chưa hoàn thành/bị chặn.
