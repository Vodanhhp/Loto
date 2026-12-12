# Vòng 2 — kiểm soát khoảng cách ban đầu S(t)

**Ngày:** 12/12/2026  
**Trạng thái:** phân tích độ nhạy trên holdout lịch sử; không phải xác nhận độc lập; không tích hợp dự đoán.

## Dữ liệu và thiết lập

- Cùng nguồn/phiên bản với vòng 1: 7.641 kỳ, 01/10/2005–11/12/2026, blob SHA `3456911ab4fbb6482e2531aa82140228819cb46b`.
- 26 số G1–G7; phân cụm hai đoạn tròn tối thiểu SSE; S(t) là khoảng cách vòng tròn giữa hai tâm.
- dS3 = S(t)−S(t−3); ngưỡng huấn luyện trước 2023: Q25 −2.9569264, Q75 +2.9494048.
- Holdout: hội tụ n=369, phân kỳ n=362. Outcome chính: ΔS(+1)=S(t+1)−S(t).

## 1. Ghép cặp gần nhất theo S ban đầu

Mỗi mốc hội tụ ghép với mốc phân kỳ có S(t) gần nhất; cho phép tái sử dụng đối chứng. Caliper là khoảng cách tối đa cho phép giữa hai S(t).

| Caliper S | Cặp | Chênh lệch ΔS(+1), hội tụ − phân kỳ |
|---:|---:|---:|
| 0,5 | 268 | +0,60 |
| 1 | 319 | +0,59 |
| 2 | 341 | +0,96 |
| 3 | 353 | +1,23 |
| 5 | 363 | +1,47 |
| 8 | 368 | +1,61 |
| 10 | 369 | +1,64 |

So với chênh lệch thô vòng 1 là +6,07, ghép cặp theo S ban đầu làm hiệu ứng giảm mạnh. Với caliper chặt 0,5–1, chênh lệch còn khoảng +0,6 đơn vị; kết quả nhạy với caliper và cách ghép. Vì đối chứng được tái sử dụng và các mốc theo thời gian chồng lấp, đây là phân tích độ nhạy mô tả, không phải CI xác nhận.

## 2. Điều chỉnh hồi quy theo S ban đầu

Hồi quy ΔS(+1) theo đa thức S(t) trên holdout, sau đó so sánh phần dư trung bình giữa hai nhóm:

| Bậc đa thức | Chênh lệch phần dư hội tụ − phân kỳ |
|---:|---:|
| 1 | −0,0144 |
| 2 | +0,0335 |
| 3 | +0,0104 |

Sau điều chỉnh S ban đầu, chênh lệch gần bằng 0 ở cả ba đặc tả. Điều này cho thấy chênh lệch thô +6,07 chủ yếu được giải thích bởi mức S(t) ban đầu khác nhau và hồi quy về trung bình, chứ chưa cho thấy tác động độc lập rõ của hướng dS3.

## Kết luận vòng 2

- Bằng chứng về việc “hội tụ rồi phân kỳ” không còn mạnh sau khi kiểm soát S ban đầu.
- Không đủ cơ sở kết luận hướng hội tụ/phân kỳ mang thêm thông tin động học độc lập.
- Chưa chạy null bảo toàn tần suất và phụ thuộc chuỗi; chưa có đánh giá dự báo số đủ điều kiện.
- Giữ kết quả ở mức nghiên cứu. Không thay đổi thuật toán, trọng số, xác suất nền, bộ số hay giao diện LotoLab.

## Bước tiếp theo

Xây null theo từng số để bảo toàn tần suất biên, đồng thời kiểm tra cách bảo toàn phụ thuộc thời gian; chạy lại toàn bộ phân cụm và phép đo trên từng chuỗi mô phỏng. Chỉ tiếp tục nếu null cho thấy thống kê quan sát vượt khỏi vùng kỳ vọng một cách ổn định.
