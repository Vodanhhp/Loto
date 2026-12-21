# LotoLab — turnover theo vị trí và điều chỉnh tần suất membership (21/12/2026)

## Snapshot và cách làm

- CSV nguồn: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`; blob SHA `dc60231bb2013286a0758001ce34fe5d59ffcfcb`; 7.650 kỳ, 2005-10-01–2026-12-20, 28 cột.
- Fit hai đoạn cung tròn tối thiểu SSE mỗi kỳ; ghép nhãn giữa kỳ bằng tổng khoảng cách vòng tròn tối thiểu.
- Mã tái lập: `research/session-2026-12-21-turnover-frequency-adjustment.js`.

## Vòng 57 — turnover theo đủ 26 vị trí

Định nghĩa: theo dõi vị trí giải cố định từ kỳ t sang t+1; so nhãn cụm của giá trị ở cùng vị trí. Đếm đủ 26 ô/kỳ, không deduplicate khi cùng số xuất hiện ở nhiều vị trí.

- 7.649 chuyển tiếp ngày × 26 = **198.874 quan sát vị trí**.
- Có **99.169** quan sát đổi nhãn, turnover **49,8652%**.
- Tất cả 26 vị trí có đủ 7.649 cặp, không thiếu membership.
- Tỷ lệ từng vị trí nằm trong khoảng **48,0455%–51,0001%**. Không có vị trí nào tách biệt rõ về mặt mô tả; không tiến hành tuyên bố kiểm định vị trí độc lập vì các vị trí cùng ngày phụ thuộc và đây không phải mục tiêu dự báo.

## Vòng 67 — membership có còn liên hệ với tần suất nền?

- Holdout bắt đầu 2023-01-01: **1.434 kỳ**.
- Predictor event: số xuất hiện ở cả t và t+1; **7.484 events**.
- Tần suất mỗi số tính bằng 365 kỳ trước anchor; ngưỡng 10 decile đóng băng từ training trước 2023, không dùng holdout để chọn ngưỡng.
- Outcome tại +h là số ở nhãn cụm cũ (nếu switched) hoặc nhãn cụm mới (nếu stable). So sánh switched-return với stable-stay, sau đó chuẩn hóa trong từng decile bằng trọng số min(n_switched,n_stable), gộp các decile có common support.
- Block bootstrap circular 30 kỳ, 5.000 lần, seed 20261225; Holm trên sáu chân trời. Bootstrap tails chỉ là kiểm tra độ ổn định mô tả, không phải randomization p-value.

| h | Switched N | Quay nhãn cũ | Stable N | Giữ nhãn mới | Chênh sau điều chỉnh decile | CI95% block bootstrap | Holm tail |
|---:|---:|---:|---:|---:|---:|---:|---:|
| +2 | 1.405 | 7,12% | 6.079 | 19,64% | −12,55 đpt | [−14,42; −10,66] | 0,0024 |
| +3 | 1.405 | 7,54% | 6.079 | 16,40% | −8,92 đpt | [−10,61; −7,22] | 0,0024 |
| +4 | 1.405 | 9,40% | 6.079 | 14,26% | −4,87 đpt | [−6,64; −3,08] | 0,0024 |
| +5 | 1.405 | 10,11% | 6.079 | 12,75% | −2,66 đpt | [−4,41; −0,94] | 0,0072 |
| +7 | 1.405 | 10,18% | 6.079 | 12,19% | −2,07 đpt | [−3,89; −0,23] | 0,0520 |
| +10 | 1.405 | 9,68% | 6.079 | 11,24% | −1,59 đpt | [−3,47; +0,30] | 0,0960 |

Các trạng thái stable giữ nhãn cao hơn switched quay lại nhãn cũ; khác biệt giảm dần theo chân trời. Điều chỉnh decile tần suất hầu như không làm đổi độ lớn. Đây là sự bền của nhãn phân cụm được định nghĩa bằng chính chuỗi số; **không phải xác suất số trúng kỳ tương lai**, không chứng minh giá trị dự báo, và có thể chịu ảnh hưởng cơ học từ phép fit/ghép nhãn. Không đưa vào thuật toán.

## Quyết định và tiến độ

- Vòng 57 và 67 chuyển sang **đã chạy**.
- Vòng 70 được đánh giá bằng tổng hợp bằng chứng: không có căn cứ sửa thuật toán; đây là quyết định kiểm soát thay đổi, không phải một phép thử thống kê.
- Tally: **85/100 vòng có kiểm tra/đánh giá thực tế; 14/100 bị chặn; vòng 62 không áp dụng** vì +1 là tautology theo định nghĩa switched/stable.
- Còn bị chặn: 24–25, 27–30, 47–50, 80, 98–100.
- Không thay đổi mô hình, trọng số 40/25/20/15, EGM shadow 15%, UI, production hay dữ liệu Supabase.

