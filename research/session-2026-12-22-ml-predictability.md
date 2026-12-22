# LotoLab — Kiểm tra khả năng dự đoán bằng học máy và tính đều của dữ liệu nguồn (22/12/2026)

**Trạng thái:** nghiên cứu khám phá có chia thời gian; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

Có mô hình học máy đơn giản nào dùng các đặc trưng quá khứ (tần suất, độ gan, xu hướng, thứ trong tuần) dự đoán tốt hơn chọn ngẫu nhiên không?

## Phương pháp

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ (ĐB + G1–G7).
- Mã tái phổ: `research/ml-predictability-2026-12-22.js`; chạy `node research/ml-predictability-2026-12-22.js path/to/xsmb-2-digits.csv` (khoảng 9 giây).
- Mô hình: hồi quy logistic dự đoán xác suất từng số 00–99 xuất hiện trong 27 kết quả kỳ kế tiếp. 16 đặc trưng chỉ lấy từ các kỳ trước kỳ mục tiêu: hằng số; tần suất xuất hiện trong 10, 30, 90, 365 kỳ; độ gan (số kỳ từ lần xuất hiện gần nhất); tần suất suy giảm bán rã 45 kỳ; có xuất hiện ở kỳ ngay trước không; 6 chỉ báo thứ trong tuần; bình phương độ gan và bình phương tần suất suy giảm.
- Train: 2017-01-01 → 2022-12-31 (2.145 kỳ × 100 số). Holdout: 2023-01-01 → 2026-12-22 (1.436 kỳ × 100 số). Tham số cố định trước khi xem holdout: 300 vòng, học suất 1,0, L2 0,0001.
- Chỉ số: Brier, log loss trên toàn bộ 100 số mỗi kỳ; trúng trung bình của Top 10 số có xác suất dự đoán cao nhất (mốc ngẫu nhiên 2,377 số/kỳ). So sánh với dự đoán hằng số bằng tỷ lệ nền train 23,83%.

## 1. Kiểm tra tính đều của dữ liệu nguồn

| Kiểm tra | Quan sát | Kỳ vọng | Kết luận |
|---|---:|---:|---|
| Tổng lượt xuất hiện 27 kết quả | 206.604 lượt; thấp nhất 1.935, cao nhất 2.206 | 2.066,04 mỗi số | χ² = 108,2 (df 99), phù hợp phân bố đều |
| Số ngày có xuất hiện (27 kết quả) | χ² = 76,9 (df 99) | 7.652 × 23,77% | Không lệch khỏi mức đều |

## 2. Kết quả hồi quy logistic

| Giai đoạn | Brier mô hình | Brier hằng số | Log loss mô hình | Log loss hằng số | Top 10 trúng/kỳ | Mốc ngẫu nhiên | Chênh | CI 95% chênh |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| Train 2017–2022 (2.145 kỳ) | 0,181551 | 0,181520 | 0,549213 | 0,549127 | 2,387 | 2,377 | +0,010 | [−0,046; +0,066] |
| Holdout 2023–2026 (1.436 kỳ) | 0,181387 | 0,181346 | 0,548853 | 0,549127 | 2,365 | 2,377 | −0,012 | [−0,079; +0,055] |

- Brier của mô hình hơi kém hơn dự đoán hằng số ở cả hai giai đoạn (chênh khoảng 0,00003–0,00004, rất nhỏ). Log loss gần như bằng hằng số.
- Top 10 trên holdout: 2,365 số trúng/kỳ, thấp hơn mốc ngẫu nhiên 2,377; khoảng 95% chứa 0.
- Trọng số lớn nhất thuộc về tần suất suy giảm và tần suất 365 kỳ, nhưng độ lớn rất nhỏ (dưới 0,3 theo thang log-odds), đúng với mức nhiễu quanh tỷ lệ nền.

## 3. Tổng hợp bằng chứng đến hết 22/12/2026

Các hướng đã thử trên dữ liệu XSMB 2005–2026:
- Tần suất theo cửa sổ 10–1825 kỳ, chọn số ít xuất hiện, tần suất suy giảm, tần suất cộng áp lực gan, EGM: 22 mô hình, không mô hình nào có khoảng 95% vượt 0 ở holdout.
- Mô hình tổng hợp đang hiển thị (hai tâm cụm + tâm ảo + chu kỳ + tần suất, trộn EGM): holdout 3,555 so với mốc ngẫu nhiên cùng số lượng 3,499, chênh +0,056, khoảng 95% [−0,025; +0,136].
- Hai tâm ảo, chuyển cụm, hội tụ–phân kỳ, hình thái cụm: các kết quả trước đó đều không vượt đối chứng hoặc chỉ là hiệu ứng hình học của thuật toán.
- Hồi quy logistic 16 đặc trưng: không cải thiện Brier/log loss; Top 10 holdout thấp hơn mốc ngẫu nhiên nhẹ.
- Bản thân dữ liệu nguồn phù hợp phân bố đều giữa 100 số.

## Kết luận

Không có cách nào trong các hướng đã thử dự đoán chính xác hơn chọn ngẫu nhiên một cách ổn định. Bằng chứng tổng hợp cho thấy kết quả XSMB gần như ngẫu nhiên đều và độc lập giữa các kỳ; vì vậy mọi mô hình chỉ có thể tạo danh sách xếp hạng tiện theo dõi, không thể nâng tỷ lệ trúng thật lên trên mức ngẫu nhiên.

Khuyến nghị giữ trung thực: không hứa hẹn độ chính xác cao hơn; tiếp tục đo độ chính xác thực tế trên các bộ số đã khóa (hiện 17 kỳ) và bổ sung mẫu tiến cứu. Nếu muốn thử thêm hướng mới (ví dụ cặp số đi kèm, theo từng vị trí giải, dữ liệu ngoài xổ số), kết quả vẫn cần vượt đối chứng ngẫu nhiên trên holdout trước khi dùng.

Không thay đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay dữ liệu Supabase.
