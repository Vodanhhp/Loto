# LotoLab — Bổ sung tần suất, hội tụ–phân kỳ và đối chứng hình thái (17/12/2026)

## Tóm tắt
- Hoàn thành thêm 24 mục trong sổ 100 vòng: 15–18 và 39–58.
- Snapshot dữ liệu: 7.646 kỳ, 01/10/2005–16/12/2026; 26 vị trí G1–G7/kỳ; loại giải Đặc biệt. CSV blob SHA `5073e2e414fd3199158d8ff865c9dc3c17892d45e`.
- Đã chạy trực tiếp JavaScript trên CSV vừa đọc từ GitHub. Đối chứng hình thái gồm 4.000 kỳ giả lập IID, mỗi kỳ 26 số độc lập đều 00–99, seed 20261217.
- Kết quả mới củng cố kết luận thận trọng: tần suất top thay đổi theo cửa sổ; hình thái hai cụm và turnover quan sát được gần như trùng với null IID; biến động S hội tụ/phân kỳ có dạng hồi quy về trung bình.
- Không thay đổi thuật toán, trọng số, danh sách dự đoán hoặc giao diện dự đoán. Chỉ bổ sung hồ sơ nghiên cứu.

## Vòng 15–18 — Tần suất và độ ổn định top-10

### Top-10 theo cửa sổ
| Cửa sổ | Top-10 số (số lần xuất hiện trên 26 vị trí/kỳ) |
|---:|---|
| 730 | 91(237), 92(219), 14(215), 75(214), 09(212), 32(211), 94(211), 62(210), 53(209), 19(208) |
| 1.825 | 92(546), 32(523), 91(523), 62(518), 10(514), 52(511), 16(506), 66(501), 13(499), 79(498) |
| Toàn bộ 7.646 | 62(2.123), 52(2.081), 38(2.071), 92(2.063), 59(2.058), 79(2.056), 44(2.052), 64(2.052), 72(2.050), 54(2.048) |

Top-10 của các cửa sổ không ổn định: số phần tử trùng giữa hai danh sách top-10 dao động 0–6/10. Ví dụ 30 kỳ gần nhất so với toàn bộ lịch sử chỉ trùng 1 số; 120 kỳ so với toàn bộ không trùng số nào; 365 với 730 kỳ trùng 6 số. Đây là bằng chứng mô tả rằng thứ hạng phụ thuộc mạnh vào cửa sổ, không phải lợi thế dự báo. Các số lần xuất hiện không phải xác suất.

## Vòng 39–48 — Hội tụ–phân kỳ và độ nhạy ngưỡng

Dùng (S_t) là khoảng cách vòng tròn giữa hai tâm cụm; (dS3=S_t-S_{t-3}). Ngưỡng được tính trên giai đoạn trước 2023, sau đó giữ cố định khi đánh giá 2023 trở đi.

### Kiểm tra ngưỡng Q25/Q75
- Training: 6.213 mốc; Q25 = −2,9569; Q75 = +2,9494.
- Holdout: nhóm hội tụ có S ban đầu trung bình 41,53; nhóm phân kỳ 47,61.
- Hội tụ: thay đổi S trung bình +4,00 ở +1; +4,15 ở +3; +3,75 ở +5.
- Phân kỳ: thay đổi S trung bình −2,07 ở +1; −2,24 ở +3; −2,22 ở +5.
- Chênh lệch thô +1 là khoảng +6,06 đơn vị; block bootstrap 30 kỳ, 5.000 lần, CI95% [+5,44; +6,70].
- Tuy nhiên, chênh lệch S ban đầu giữa hai nhóm rất lớn. Khi phân tầng theo decile S của training, chỉ decile 3–6 có cả hai nhóm; chênh lệch trong bốn tầng lần lượt −0,047; +0,406; +0,348; −0,032. Ước lượng gộp theo trọng số min(n nhóm) chỉ khoảng +0,228.

### Độ nhạy khi thay ngưỡng hai đuôi
| Đuôi phân vị train | Ngưỡng hội tụ / phân kỳ | n hội tụ / phân kỳ holdout | ΔS(+1) hội tụ / phân kỳ | ΔS(+5) hội tụ / phân kỳ |
|---:|---:|---:|---:|---:|
| 10% | −6,144 / +6,176 | 135 / 152 | +6,40 / −2,23 | +5,61 / −2,35 |
| 20% | −3,732 / +3,845 | 308 / 285 | +4,54 / −2,08 | +4,28 / −2,10 |
| 25% | −2,957 / +2,949 | 372 / 364 | +4,00 / −2,07 | +3,75 / −2,22 |
| 30% | −2,265 / +2,256 | 449 / 430 | +3,42 / −2,14 | +3,23 / −2,13 |
| 40% | −1,049 / +1,072 | 586 / 572 | +2,55 / −1,98 | +2,40 / −2,02 |

Dấu hiệu hồi giãn vẫn tồn tại khi thay ngưỡng, nhưng điều đó không chứng minh có thể dự đoán số tiếp theo: chính việc chọn các mốc S cực thấp/cao tạo ra hồi quy về trung bình. Common support yếu và chưa có null mô phỏng lại toàn bộ bước chọn sự kiện; không công nhận đây là tín hiệu dự báo.

## Vòng 49–58 — Hình thái hai cụm và turnover so với null IID

### Thống kê quan sát trên toàn bộ 7.646 kỳ
| Chỉ số | Trung bình | Trung vị | Q05–Q95 |
|---|---:|---:|---:|
| Khoảng cách hai tâm S | 45,449 | 46,163 | 38,758–49,630 |
| Bán kính cụm nhỏ | 11,213 | 11,390 | — |
| Bán kính cụm lớn | 13,248 | 13,296 | — |
| Chênh lệch bán kính lớn−nhỏ | 2,035 | 1,716 | — |
| Mất cân bằng kích thước cụm (|n_1-n_2|/26) | 0,1355 | 0,1538 | — |
| Turnover tập số giữa hai kỳ | 76,85% | 77,27% | 63,64–90,00% |

### Null hình thái
Mô phỏng 4.000 kỳ IID, mỗi kỳ 26 số độc lập đều từ 00–99, áp dụng đúng thuật toán fit hai cung:
| Chỉ số | Quan sát | Null IID: trung bình | Null IID: Q05–Q95 |
|---|---:|---:|---:|
| S | 45,449 | 45,421 | 38,923–49,630 |
| Chênh lệch bán kính | 2,035 | 2,072 | 0,160–5,094 |
| Mất cân bằng kích thước | 0,1355 | 0,1364 | 0–0,3077 |
| Turnover | 76,85% | 76,94% | 63,64–90,00% |

Các trung bình quan sát đều nằm sát trung bình null; tỷ lệ mô phỏng có giá trị ít nhất cực đoan như trung bình quan sát lần lượt là 57,7% cho S, 43,0% cho chênh lệch bán kính, 51,1% cho mất cân bằng; tỷ lệ null turnover thấp hơn hoặc bằng quan sát là 46,8%. Đây là percentile mô phỏng mô tả, không phải p-value xác nhận. Đặc biệt, null IID chưa giữ phân bố riêng theo vị trí G1–G7 hay phụ thuộc theo thời gian.

### Ổn định theo cửa sổ gần đây
Trung bình S trong 30/60/120/365/730/1.825/3.650/toàn bộ kỳ lần lượt là 44,834 / 45,329 / 45,326 / 45,388 / 45,309 / 45,409 / 45,435 / 45,449. Các chỉ số bán kính, mất cân bằng và turnover cũng khá gần nhau giữa các cửa sổ. Sự ổn định này phù hợp với hình học của phép chia hai cung và null IID; không tự thân là tín hiệu dự báo.

## Kết luận và quyết định
1. Top-10 tần suất đổi theo cửa sổ; không dùng danh sách số nóng làm xác suất hoặc tín hiệu chắc chắn.
2. Hai cụm, bán kính, cân bằng cụm và turnover chưa khác biệt đáng kể so với đối chứng IID đơn giản. Cần null mạnh hơn bảo toàn cấu trúc theo vị trí và chuỗi thời gian trước khi đưa ra kết luận cuối cùng.
3. Hội tụ/phân kỳ cho thấy hồi giãn sau khi chọn các điểm cực trị, nhưng khác biệt lớn về S ban đầu và common support yếu. Không chuyển thành quy tắc dự đoán.
4. **Không tích hợp bất kỳ thay đổi nào vào mô hình dự đoán.** Giữ nguyên trọng số 40/25/20/15, logic và giao diện dự đoán.
5. Sổ 100 vòng: đã hoàn tất 74/100 mục. Còn 26 mục đang chờ kiểm định phân tầng/null/prospective hoặc điều kiện dữ liệu; không đánh dấu hoàn tất giả.

## Tái lập
- Script: `research/frequency-shape-null-2026-12-17.js`
- Chạy: `node research/frequency-shape-null-2026-12-17.js path/to/xsmb-2-digits.csv 4000`
- Seed null: 20261217.
- Script xuất JSON gồm top-10, overlap, chỉ số hình thái, null IID và độ nhạy ngưỡng dS3.
- Giới hạn: null IID là đối chứng hình học/thuật toán, không phải mô hình đầy đủ của quá trình xổ số; không bảo toàn tần suất biên theo vị trí hoặc phụ thuộc chuỗi.
