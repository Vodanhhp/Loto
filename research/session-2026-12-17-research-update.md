# LotoLab — Bổ sung kiểm định các vòng 19–38 và 59–68 (17/12/2026)

## Tóm tắt
- Thực thi thêm 30 kiểm tra đã được đánh số trong sổ 100 vòng: 10 cửa sổ phân cụm gộp (19–28), 10 độ trễ chuyển động hai tâm (29–38), và 10 kiểm tra độ bền nhãn cụm (59–68).
- Dữ liệu: 7.646 kỳ hợp lệ, 01/10/2005–16/12/2026; 28 cột; dùng 26 vị trí G1–G7, loại giải Đặc biệt. Nguồn CSV commit `3ba2baa9f070fc6f8da2217ab638b8208c540056`, blob SHA `5073e2e414fd3199158dff865c9dc3c17892d45e`, 683.108 byte.
- Tính toán được thực thi trực tiếp bằng JavaScript trên nội dung CSV đã tải trong phiên. Script cửa sổ/độ trễ được lưu tại `research/cluster-window-crosslag-2026-12-17.js`; script được kiểm tra cú pháp trên dữ liệu thử nhỏ, nhưng không tuyên bố đã chạy Node CLI trên CSV đầy đủ trong phiên này. Các phép tính membership được triển khai trực tiếp theo định nghĩa trong hai script membership hiện có.
- Không cập nhật trọng số, thuật toán hoặc danh sách dự đoán. Chỉ cập nhật trang Nghiên cứu để phản ánh kết quả và giới hạn.

## Vòng 19–28 — Độ nhạy phân cụm theo 10 cửa sổ
Phương pháp: gộp toàn bộ 26 số G1–G7 trong từng cửa sổ, fit hai đoạn liên tiếp trên vòng 00–99 bằng cách tối thiểu hóa SSE; mỗi đoạn có ít nhất hai quan sát. Nhãn hai tâm là tùy ý, vì vậy so sánh độ tách là chỉ số bất biến.

| Cửa sổ kỳ | Tâm 1 | Tâm 2 | Khoảng cách vòng tròn |
|---:|---:|---:|---:|
| 7 | 90,718 | 37,928 | 47,210 |
| 14 | 38,074 | 89,086 | 48,988 |
| 30 | 51,184 | 1,858 | 49,326 |
| 60 | 51,541 | 1,878 | 49,663 |
| 120 | 40,584 | 90,236 | 49,651 |
| 365 | 97,393 | 47,610 | 49,783 |
| 730 | 53,611 | 3,323 | 49,712 |
| 1.825 | 4,475 | 54,576 | 49,899 |
| 3.650 | 3,421 | 53,547 | 49,874 |
| Toàn bộ (7.646) | 25,488 | 75,498 | 49,990 |

Kết luận: hai tâm phụ thuộc rõ vào cửa sổ; độ tách gần 50 trên hầu hết cửa sổ. Điều này phù hợp với tính chất hình học của phép chia hai cung trên vòng tròn và không chứng minh có hai cụm dự báo ổn định.

## Vòng 29–38 — Tương quan chuyển động theo độ trễ
Tính dịch chuyển có dấu của hai tâm ở từng kỳ, ghép nhãn qua kỳ bằng tổng khoảng cách vòng tròn nhỏ nhất, sau đó tính tương quan giữa chuyển động tâm 1 tại kỳ t và tâm 2 tại t+lag.

| Độ trễ (kỳ) | r | Số cặp |
|---:|---:|---:|
| 0 | +0,85740 | 7.645 |
| +1 | +0,03526 | 7.644 |
| +2 | −0,01418 | 7.643 |
| +3 | +0,01260 | 7.642 |
| +4 | −0,00535 | 7.641 |
| +5 | −0,00367 | 7.640 |
| +6 | −0,00508 | 7.639 |
| +7 | +0,00550 | 7.638 |
| +8 | −0,00181 | 7.637 |
| +9 | −0,02774 | 7.636 |
| +10 | −0,01394 | 7.635 |

Kết luận: tương quan mạnh tập trung ở cùng kỳ; các độ trễ +1 đến +10 đều gần 0. Không có bằng chứng một tâm dẫn dắt tâm còn lại để dự báo kỳ tiếp theo. Đây là kiểm tra tương quan mô tả, chưa phải mô hình dự báo.

## Vòng 59–68 — Độ bền nhãn cụm sau khi số chuyển cụm
Định nghĩa quan sát: số phải xuất hiện ở kỳ t và t+1; so sánh nhãn cụm ở t với t+1. Chỉ giữ quan sát nếu số đó cũng xuất hiện tại kỳ đánh giá t+2 hoặc t+3. “Giữ nhãn” nghĩa là nhãn tại kỳ đánh giá giống nhãn sau chuyển ở t+1. Holdout là các quan sát có ngày kỳ t+1 từ 01/01/2017 trở đi.

| Chân trời | Nhóm chuyển: giữ nhãn | Nhóm ổn định: giữ nhãn | Chênh lệch |
|---|---:|---:|---:|
| +2, toàn bộ | 70,56% (n=1.773) | 83,76% (n=7.722) | −13,20 đpt |
| +2, holdout 2017+ | 70,37% (n=847) | 83,88% (n=3.561) | −13,51 đpt |
| +3, toàn bộ | 64,25% (n=1.625) | 72,02% (n=7.730) | −7,77 đpt |
| +3, holdout 2017+ | 64,57% (n=748) | 72,29% (n=3.631) | −7,72 đpt |

Moving-block bootstrap trên riêng giai đoạn holdout, 5.000 lần; khoảng tin cậy 95% cho chênh lệch chuyển trừ ổn định:

| Chân trời | Block 7 | Block 14 | Block 30 | Block 60 |
|---|---:|---:|---:|---:|
| +2 | [−17,38; −9,69] đpt | [−17,33; −9,85] đpt | [−17,28; −9,80] đpt | [−17,34; −9,53] đpt |
| +3 | [−11,99; −3,36] đpt | [−12,20; −3,36] đpt | [−12,35; −3,11] đpt | [−12,75; −2,82] đpt |

Hoán vị nhãn chuyển/ổn định trong từng ngày, 5.000 lần: p Monte Carlo hai phía = 0,00020 ở cả +2 và +3. Kiểm tra ánh xạ nhãn không phát hiện số trùng bị gán đồng thời vào hai cụm trong cùng một kỳ.

**Giới hạn diễn giải:** phân tích chỉ xét các số tái xuất hiện tại kỳ đánh giá; nó đo độ bền của nhãn phân cụm có điều kiện, không phải xác suất một số sẽ xuất hiện. Hoán vị trong ngày không bảo toàn đầy đủ phụ thuộc chuỗi theo từng số. Do đó p-value không phải kiểm định null toàn pipeline và không đủ điều kiện đưa vào bộ dự đoán.

## Phân tích bổ sung theo giao thức hội tụ–phân kỳ
Dùng ngưỡng dS3 đã khóa trên tập trước 2023 (Q25 = −2,9569; Q75 = +2,9494), holdout 2023–2026 có 1.425 kỳ đủ +5:
- Hội tụ: n=370; S ban đầu trung bình 41,53; ΔS(+1)=+3,99; ΔS(+3)=+4,15; ΔS(+5)=+3,75.
- Phân kỳ: n=362; S ban đầu trung bình 47,62; ΔS(+1)=−2,07; ΔS(+3)=−2,23; ΔS(+5)=−2,22.
- Chênh lệch thô ΔS(+1), hội tụ trừ phân kỳ = +6,06; block bootstrap 30 kỳ, 5.000 lần: CI95% [+5,44; +6,70].
- Tuy nhiên S ban đầu khác biệt lớn. Khi phân tầng theo decile S của training, chỉ decile 3–6 có cả hai nhóm; chênh lệch trong bốn strata lần lượt −0,047; +0,406; +0,348; −0,032. Ước lượng gộp có trọng số min(n hội tụ,n phân kỳ) khoảng +0,228 đơn vị.
- Common support yếu và chưa chạy null mô phỏng lại toàn pipeline (IID, bảo toàn tần suất biên, block-resampling vector kỳ). Vì vậy hiệu ứng thô có thể chủ yếu phản ánh hồi quy về trung bình/khác biệt S ban đầu; không xác nhận tín hiệu dự báo.

## Quyết định tích hợp
1. **Không tích hợp vào thuật toán chọn số hoặc xác suất dự đoán.** Không có kết quả nào ở trên chứng minh cải thiện dự báo số trúng.
2. **Có tích hợp vào trang Nghiên cứu** dưới dạng kết quả kiểm định và cảnh báo diễn giải; không thay đổi UI dự đoán chính, trọng số 40/25/20/15, số ứng viên hoặc snapshot dự đoán.
3. Các phần còn lại cần tiếp tục: null bảo toàn vector/block cho membership và hình thái cụm; kiểm soát đa kiểm định; phân tầng G1–G7; prospective +4 theo đúng 500 anchor đã khóa.
4. Tiến độ sổ 100 vòng: trước cập nhật ghi nhận 25/100; lần này bổ sung 30 mục được thực thi (19–38 và 59–68), tạm ghi nhận **55/100**. Đây là tiến độ hành chính của danh mục, không phải 55 giả thuyết độc lập hay 55 phát hiện có ích.

## Tệp tái lập và tham chiếu
- Script cửa sổ/độ trễ: `research/cluster-window-crosslag-2026-12-17.js`.
- Script membership hiện có: `research/cluster-membership-switch.js`, `research/cluster-membership-switch-block-bootstrap.js`.
- Báo cáo kiểm định trước: `research/session-2026-12-17-continuation.md`.
- Nguyên tắc cốt lõi: `MODEL_CORE_PRINCIPLES.md`.
