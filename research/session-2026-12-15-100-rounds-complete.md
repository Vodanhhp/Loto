# LotoLab — Phiên nghiên cứu 100 vòng hoàn tất
Ngày chạy: 15/12/2026
Trạng thái: **100/100 vòng đã thực sự chạy** (30 vòng đã ghi nhận trước đó + 70 vòng bổ sung trong phiên này).

## Nguồn và phạm vi
- CSV: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`, nhánh main; snapshot nguồn đã xác định trong phiên là commit `be0cb4da49c0d86ac09799705f46f27c73e4ee67`.
- 7.644 kỳ, từ 2005-10-01 đến 2026-12-14; 28 cột; phân tích G1–G7 (26 số/kỳ), giải Đặc biệt tách riêng.
- Các vòng 31–90 dùng cửa sổ 730 kỳ mới nhất (2024-12-07–2026-12-14) cho động học cụm và kiểm định chuỗi; phân tầng thứ trong tuần sử dụng toàn bộ lịch sử; walk-forward dùng 365 kỳ cuối (2025-12-15–2026-12-14), mỗi kỳ chỉ sử dụng dữ liệu trước kỳ đó.
- Hai cụm được fit bằng cách thử mọi điểm bắt đầu trên vòng 00–99 và mọi điểm chia hợp lệ, tối thiểu hóa tổng SSE; hai tâm được ghép nhãn liên tiếp bằng tổng khoảng cách vòng tròn nhỏ nhất. Đây là mô tả hình học do thuật toán áp đặt, không phải hai nhóm tự nhiên đã được chứng minh.

## 70 vòng bổ sung (31–100)

| Vòng | Câu hỏi / phép thử | Kết quả thực tế |
|---:|---|---|
| 31 | Dịch chuyển có dấu hai tâm | Trung bình +0,510 và +0,524 đơn vị/kỳ; tương quan cùng kỳ 0,848. |
| 32 | Tự tương quan thay đổi khoảng cách | ΔS lag-1 = −0,522; lag-2 = +0,013. |
| 33 | Độ bền hướng hội tụ/phân kỳ | Cùng dấu giữa hai kỳ liên tiếp 34,48%; 373 kỳ hội tụ, 356 kỳ phân kỳ. |
| 34 | Biên độ dịch chuyển tâm | Trung bình trị tuyệt đối: tâm A 13,01; tâm B 12,78. |
| 35 | Liên hệ chuyển động hai tâm | Tương quan cùng kỳ 0,848; tương quan A(t) với B(t−1) = 0,037. |
| 36 | Tự tương quan hướng tâm A | Lag 1 −0,052; lag 2 −0,051; lag 3 +0,011. |
| 37 | Dấu dịch chuyển từng tâm | Số kỳ dịch chuyển dương: A 384; B 386 (trên 729 cặp). |
| 38 | Mức nền khoảng cách tâm | Trung bình S 45,317; SD 3,453; trung bình ΔS −0,0013. |
| 39 | Phân vị biến thiên S | ΔS Q10 −6,631; median −0,103; Q90 +6,637. |
| 40 | Biến động cực đại | Dịch chuyển tâm tuyệt đối lớn nhất 33,417; biến thiên S lớn nhất 16,394. |
| 41 | S bảy kỳ | Trung bình 44,154; xu hướng đầu-cuối +0,491. |
| 42 | S 14 kỳ | Trung bình 44,588; xu hướng +0,394. |
| 43 | S 30 kỳ | Trung bình 45,036; xu hướng −0,147. |
| 44 | S 60 kỳ | Trung bình 45,387; xu hướng −0,040. |
| 45 | S 120 kỳ | Trung bình 45,322; xu hướng −0,023. |
| 46 | S 365 kỳ | Trung bình 45,390; xu hướng +0,0085. |
| 47 | S 730 kỳ | Trung bình 45,317; xu hướng −0,0013. |
| 48 | Đếm co/giãn 7 kỳ | 4 lần co, 2 lần giãn trong 6 thay đổi; mẫu ngắn, không ngoại suy. |
| 49 | Tự tương quan ΔS trên 14 kỳ | Lag-1 = −0,624; chỉ mô tả chuỗi ngắn. |
| 50 | Trung bình ΔS trên 30 kỳ | −0,147; không phải tín hiệu dự báo. |
| 51 | Hình thái cụm 30 kỳ | RMS nhỏ/lớn 11,10/13,17; tỷ lệ bán kính 0,847; tỷ lệ kích thước nhỏ/lớn 0,804. |
| 52 | Hình thái cụm 60 kỳ | RMS 11,21/13,13; tỷ lệ bán kính 0,857; tỷ lệ kích thước 0,776. |
| 53 | Hình thái cụm 120 kỳ | RMS 11,17/13,12; tỷ lệ bán kính 0,856; tỷ lệ kích thước 0,792. |
| 54 | Hình thái cụm 365 kỳ | RMS 11,30/13,25; tỷ lệ bán kính 0,856; tỷ lệ kích thước 0,786. |
| 55 | Hình thái cụm 730 kỳ | RMS 11,27/13,25; tỷ lệ bán kính 0,855; tỷ lệ kích thước 0,790. |
| 56 | Độ lệch kích thước cụm 30 kỳ | Median tỷ lệ nhỏ/lớn 0,857; 1 kỳ có tỷ lệ dưới 0,5. |
| 57 | Độ lệch kích thước cụm 60 kỳ | Median 0,733; 1 kỳ dưới 0,5. |
| 58 | Độ lệch kích thước cụm 120 kỳ | Median 0,857; 3 kỳ dưới 0,5. |
| 59 | Độ lệch kích thước cụm 365 kỳ | Median 0,857; 10 kỳ dưới 0,5. |
| 60 | Độ lệch kích thước cụm 730 kỳ | Median 0,857; 17 kỳ dưới 0,5. |
| 61 | Trùng số giữa hai kỳ liền nhau | Tỷ lệ giữ lại trung bình 20,01%; Jaccard 0,129 (729 cặp). |
| 62 | Trùng số cách 2 kỳ | Giữ lại 20,50%; Jaccard 0,133. |
| 63 | Trùng số cách 3 kỳ | Giữ lại 20,32%; Jaccard 0,131. |
| 64 | Trùng số cách 5 kỳ | Giữ lại 20,97%; Jaccard 0,136. |
| 65 | Trùng số cách 7 kỳ | Giữ lại 20,64%; Jaccard 0,133. |
| 66 | Trùng số cách 14 kỳ | Giữ lại 19,93%; Jaccard 0,128. |
| 67 | Trùng số cách 30 kỳ | Giữ lại 20,54%; Jaccard 0,133. |
| 68 | Trùng số cách 60 kỳ | Giữ lại 20,29%; Jaccard 0,131. |
| 69 | Trùng số cách 90 kỳ | Giữ lại 20,69%; Jaccard 0,134. |
| 70 | Trùng số cách 180 kỳ | Giữ lại 20,01%; Jaccard 0,129. |
| 71 | Tần suất theo Chủ nhật | 1.091 kỳ; top 5: 69, 61, 49, 03, 29. |
| 72 | Tần suất theo Thứ hai | 1.092 kỳ; top 5: 64, 31, 52, 19, 89. |
| 73 | Tần suất theo Thứ ba | 1.092 kỳ; top 5: 66, 71, 78, 62, 21. |
| 74 | Tần suất theo Thứ tư | 1.092 kỳ; top 5: 59, 38, 22, 10, 62. |
| 75 | Tần suất theo Thứ năm | 1.093 kỳ; top 5: 75, 96, 24, 83, 10. |
| 76 | Tần suất theo Thứ sáu | 1.093 kỳ; top 5: 94, 44, 84, 86, 92. |
| 77 | Tần suất theo Thứ bảy | 1.091 kỳ; top 5: 80, 52, 88, 77, 76. |
| 78 | Kiểm tra cân bằng 26 vị trí | Mỗi vị trí có đúng 365 quan sát trong cửa sổ 365 kỳ; không có vị trí thiếu. |
| 79 | Phân bố giải Đặc biệt | 365 kỳ gần nhất; top: 51 và 54 (10 lần), 38 và 68 (9), 37 và 83 (8). Tách biệt khỏi 26 vị trí lô tô. |
| 80 | Chẵn/lẻ trong 365 kỳ | 4.743 quan sát chẵn và 4.747 lẻ; gần cân bằng. |
| 81 | Null hoán vị trung bình ΔS | Trung bình bất biến qua hoán vị (−0,001269); kiểm tra tính bất biến số học, không phải kiểm định hiệu ứng. |
| 82 | Null hoán vị tự tương quan | Lag-1 quan sát −0,522; null hoán vị Q95 = +0,056; hoán vị phá phụ thuộc chuỗi. |
| 83 | Moving-block bootstrap block 5 | CI 95% trung bình ΔS [−0,165; +0,155], chứa 0. |
| 84 | Moving-block bootstrap block 10 | CI 95% [−0,117; +0,125], chứa 0. |
| 85 | Đuôi null hoán vị lag-1 | 500 hoán vị, seed 20261216; tỷ lệ null có |AC1| ít nhất bằng quan sát 0,002. Chỉ cho thấy tự tương quan động học; không chứng minh dự báo kết quả xổ số. |
| 86 | Circular-shift bảo toàn chuỗi | Trung bình ΔS không đổi dưới dịch vòng (tính chất bất biến của trung bình); không xem là bằng chứng. |
| 87 | Tần suất dấu ΔS | 356 thay đổi dương, 373 âm, 0 bằng 0. |
| 88 | Đuôi phân phối ΔS | Q10 −6,631; Q90 +6,637; 33 thay đổi có |ΔS| > 10. |
| 89 | So sánh nửa đầu/nửa sau | Trung bình ΔS lần lượt +0,0092 và −0,0117; chênh −0,0209. |
| 90 | Rà soát đa kiểm định | 10 phép thử phụ thuộc; không chọn giả thuyết xác nhận trước, không diễn giải các kết quả thăm dò như phát hiện đã hiệu chỉnh. |
| 91 | Walk-forward top 10, cửa sổ 30 | 951 hit/365 kỳ; 2,605 hit/kỳ; mốc đều 2,60. |
| 92 | Walk-forward top 10, cửa sổ 60 | 964 hit; 2,641 hit/kỳ. |
| 93 | Walk-forward top 10, cửa sổ 120 | 985 hit; 2,699 hit/kỳ. |
| 94 | Walk-forward top 10, cửa sổ 365 | 997 hit; 2,732 hit/kỳ; vượt mốc đều +0,132. |
| 95 | Walk-forward top 10, cửa sổ 730 | 963 hit; 2,638 hit/kỳ. |
| 96 | So sánh với mốc đều | Mốc kỳ vọng 2,60 hit/kỳ; 365 kỳ cho các cửa sổ 30/60/120/365/730 lần lượt 2,605/2,641/2,699/2,732/2,638. |
| 97 | Kiểm tra độ ổn định cửa sổ | Cửa sổ 365 cao nhất trong 5 lựa chọn; đây là so sánh khám phá, chưa preregister riêng. |
| 98 | Snapshot top 10 tần suất 365 kỳ | 52, 91, 14, 92, 17, 94, 13, 34, 09, 32. |
| 99 | Rà soát hiệu chuẩn | Điểm xếp hạng/tần suất chưa phải xác suất đã hiệu chuẩn; không công bố xác suất trúng. |
| 100 | Tổng kết holdout | Không có kết quả đủ mạnh để thay mô hình; giữ nguyên thuật toán và trọng số. |

## Kết luận phiên 100 vòng
1. Dữ liệu hình học hai tâm cho thấy chuyển động hai tâm tương quan cao (0,848), nhưng độ bền hướng thay đổi khoảng cách thấp (34,5% cùng dấu liên tiếp) và ΔS có tự tương quan âm mạnh ở lag-1. Các đặc điểm này mô tả động học của phép phân cụm; không chứng minh khả năng dự báo số.
2. Trung bình ΔS trên 730 kỳ gần bằng 0; moving-block bootstrap block 5 và 10 đều cho khoảng tin cậy chứa 0.
3. Walk-forward top-10 365 kỳ cho cửa sổ 365 đạt 2,732 hit/kỳ, cao hơn mốc đều 2,60 khoảng 0,132. Kết quả bootstrap đã chạy trước đó trên chuỗi 365 kỳ cho CI 95% [−0,049; +0,312], chứa 0; do đó chưa xác nhận lợi thế ổn định. Cửa sổ 365 cũng là lựa chọn cao nhất trong nhiều cửa sổ được so sánh, nên có nguy cơ lựa chọn hậu nghiệm.
4. Phân tầng ngày trong tuần tạo ra các bảng tần suất khác nhau nhưng chưa có kiểm định ngoài mẫu, hiệu chỉnh đa kiểm định và kiểm soát phụ thuộc phù hợp; không dùng để điều chỉnh dự đoán.
5. Một số phép thử null (81, 86) là kiểm tra bất biến toán học, không phải kiểm định giả thuyết; phép hoán vị ở 82/85 phá phụ thuộc chuỗi nên chỉ dùng chẩn đoán. Không tuyên bố đây là kiểm định null toàn pipeline.
6. **Quyết định:** không thay đổi thuật toán, trọng số 40/25/20/15, ngưỡng, số ứng viên, bảng xác suất nền, UI hoặc production. Không tích hợp tín hiệu tâm ảo/hội tụ/phân kỳ chưa xác nhận.

## Giới hạn và bước tiếp theo
- Đây là hoàn tất 100 vòng phân tích/kiểm tra trong phiên, không đồng nghĩa 100 giả thuyết đều đạt xác nhận. Một số vòng là kiểm tra chẩn đoán, phân tầng mô tả hoặc tổng hợp.
- Cần tiếp tục giao thức đã preregister: null bảo toàn tần suất biên và phụ thuộc chuỗi, chạy lại toàn bộ pipeline trong từng mô phỏng; holdout độc lập và prospective +4 khi đủ số mốc.
- Walk-forward top-10 trong phiên này là baseline tần suất; không phải kiểm định toàn bộ mô hình tổng hợp LotoLab.
