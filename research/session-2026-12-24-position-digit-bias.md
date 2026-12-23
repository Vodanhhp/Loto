# LotoLab — Thiên lệch vị trí giải × chữ số (24/12/2026)

**Trạng thái:** nghiên cứu mới, có chia thời gian; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

Lồng cầu có thiên lệch chữ số theo từng vị trí giải không? Nếu có, thiên lệch đó có bền theo thời gian và dự báo được không?

## Dữ liệu và cách chia

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 vị trí: giải Đặc biệt và 26 vị trí G1–G7.
- Mã: `node research/position-digit-bias-2026-12-24.js path/to/xsmb-2-digits.csv` (khoảng 1 giây).
- Chia thời gian cố định: **học** 2005-10-01 → 2016-12-31 (4.071 kỳ); **kiểm tra** 2017-01-01 → 2022-12-31 (2.145 kỳ); **holdout** 2023-01-01 → 2026-12-22 (1.436 kỳ).

## Phần A — Kiểm tra công bằng

- 54 chuỗi: 27 vị trí × (chữ số hàng chục, chữ số hàng đơn vị). Mỗi chuỗi kiểm định phân bố đều 10 chữ số bằng chi bình phương, bậc tự do 9.
- Tổng chi bình phương = 491,73 với 486 bậc tự do, p = 0,419: rất khớp với phân bố ngẫu nhiên.
- Không chuỗi nào vượt ngưỡng Bonferroni 0,05/54 = 0,00093. Chuỗi lệch nhất có p = 0,012 (vị trí G6 thứ nhất, hàng chục); với 54 kiểm định thì mức này là bình thường.
- Kết luận: không thấy bằng chứng thiên lệch chữ số theo cơ cấu quay.

## Phần B — Độ bền của độ lệch

- Với 540 ô (54 chuỗi × 10 chữ số), so sánh độ lệch tần suất giữa hai nửa lịch sử: tương quan r = −0,0035 (z = −0,08; p = 0,936).
- Giữa giai đoạn học và holdout: r = −0,0075 (z = −0,17; p = 0,862).
- Kết luận: độ lệch nhỏ quan sát được không lặp lại theo thời gian; giống nhiễu ngẫu nhiên.

## Phần C — Mô hình dự báo `pos_digit_top10`

- Học xác suất từng chữ số (hàng chục, hàng đơn vị) cho từng vị trí trên 2005–2016, làm trơn 500 quan sát tương đương về tỷ lệ đều; cho hai chữ số độc lập trong cùng vị trí.
- Điểm số 00–99 = tổng xác suất chữ số qua 27 vị trí. Chọn Top 10 cố định cho mọi kỳ (74, 72, 34, 76, 24, 02, 04, 32, 22, 79).
- Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả kỳ mục tiêu. Mốc ngẫu nhiên 2,3766 số/kỳ.

| Giai đoạn | Trúng/kỳ | Chênh so với mốc | CI 95% | z | p hai phía |
|---|---:|---:|---|---:|---:|
| Học 2005–2016 | 2,4240 | +0,0474 | [+0,0072; +0,0876] | +2,31 | 0,021 |
| Kiểm tra 2017–2022 | 2,3855 | +0,0090 | [−0,0464; +0,0643] | +0,32 | 0,75 |
| Holdout 2023–2026 | 2,4060 | +0,0294 | [−0,0352; +0,0940] | +0,89 | 0,37 |

- Đối chứng chọn cố định 00–09: kiểm tra 2,3571 (−0,0195; p = 0,48); holdout 2,3224 (−0,0541; p = 0,12).
- Mô hình chỉ nhích nhẹ trong mẫu học, gần mốc ngẫu nhiên ở kiểm tra và holdout; mọi CI đều chứa 0.

## Kết luận

- Không có thiên lệch chữ số theo vị trí giải; nếu có thì cũng không bền và không dự báo được.
- Không đủ cơ sở thay đổi thuật toán. Giữ nguyên trọng số 40/25/20/15, EGM 15%, giao diện và Supabase.
