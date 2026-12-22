# LotoLab — Walk-forward mô hình tổng hợp đang hiển thị (22/12/2026)

**Trạng thái:** đo độ chính xác lịch sử của mô hình phiên bản 2.1 bằng walk-forward; không thay đổi thuật toán, trọng số hay giao diện.

## Câu hỏi

Bộ số dự đoán hôm nay (mô hình tổng hợp 85% điểm xếp hạng gốc + 15% EGM) có thực sự dự đoán tốt hơn chọn ngẫu nhiên không?

## Phương pháp

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ, 2005-10-01 → 2026-12-22, 27 kết quả/kỳ (ĐB + G1–G7).
- Mã tái lập: `research/model-walkforward-2026-12-22.js`; chạy `node research/model-walkforward-2026-12-22.js path/to/xsmb-2-digits.csv` (khoảng 20 giây).
- Mô phỏng lại đúng logic trong `index.html`:
  - Hai cụm tròn SSE mỗi kỳ trên 26 số G1–G7, ghép nhãn hai tâm giữa kỳ liên tiếp.
  - Điểm xếp hạng: 40% gần hai tâm cụm + 25% gần tâm ảo (có điều chỉnh độ tập trung) + 20% nhịp chu kỳ + 15% tần suất 30 kỳ.
  - Số lượng bộ số theo điểm tổng hợp (40% độ gọn bán kính, 35% thay đổi khoảng cách hai tâm 7 kỳ so với 7 kỳ trước, 25% vị trí khoảng cách hai tâm so với trung bình lịch sử).
  - Trộn 85% điểm xếp hạng gốc + 15% điểm EGM (60% EWM bán rã 45 kỳ + 20% nhịp 10 kỳ + 20% áp lực gan).
- Mỗi ngày chỉ dùng dữ liệu trước ngày đó.
- Outcome: số khác nhau trong bộ số dự đoán xuất hiện trong 27 kết quả của kỳ mục tiêu. Mốc ngẫu nhiên: số lượng dự đoán × 23,77% (`1 - 0,99^27`).
- Chia theo thời gian: train 2017-01-01 → 2022-12-31; holdout 2023-01-01 → 2026-12-22.

## Kết quả

| Giai đoạn | Số kỳ | Số dự đoán TB | Trúng TB/kỳ | Mốc ngẫu nhiên | Chênh lệch | CI 95% chênh | Tỷ lệ trúng | Kỳ có ít nhất 1 trúng |
|---|---:|---:|---:|---:|---:|---|---:|---:|
| Train 2017–2022 | 2.145 | 14,72 | 3,502 | 3,498 | +0,004 | [−0,062; +0,070] | 23,8% | 98,4% |
| Holdout 2023–2026 | 1.436 | 14,72 | 3,555 | 3,499 | +0,056 | [−0,025; +0,136] | 24,1% | 98,7% |
| 365 kỳ gần nhất (19/12/2025–22/12/2026) | 365 | 14,73 | 3,485 | 3,501 | −0,016 | [−0,175; +0,142] | 23,7% | 98,6% |

- Số trúng mỗi kỳ dao động 0–9 trong cả hai giai đoạn.
- Chênh lệch so mốc ngẫu nhiên ở cả ba giai đoạn đều có khoảng 95% chứa 0.

## Kiểm tra tái lập với bản ghi đã khóa

- Ngày 2026-12-23 (dữ liệu đến 22/12): tâm cụm, số lượng (15) và điểm tổng hợp (52) trùng bản ghi máy chủ; tập 15 số trùng hoàn toàn, chỉ khác thứ tự hiển thị.
- Ngày 2026-12-12 và 2026-12-14: tâm cụm trùng; tập số trùng toàn bộ phần chung, số lượng lệch 1 số.
- Một số ngày khác trong 14/12–21/12 có tâm cụm không trùng phép fit từ CSV. Nguồn khác biệt có thể do ứng dụng gộp thêm dữ liệu từ API trực tiếp (nguồn này hiện trả lỗi 502 khi kiểm tra). Walk-forward chỉ dùng CSV nhất quán nên không bị ảnh hưởng bởi khác biệt đó.

## Kết luận

- Mô hình tổng hợp đang hiển thị có độ chính xác ngang mốc chọn ngẫu nhiên cùng số lượng số: holdout +0,056 số/kỳ trên trung bình 14,72 số dự đoán, khoảng 95% chứa 0.
- Không có bằng chứng lợi thế dự báo. Nguyên nhân chính có thể là kỳ quay gần như ngẫu nhiên đều; các thành phần hai tâm, tâm ảo, chu kỳ và EGM chưa cho thấy thông tin dự báo vượt ngẫu nhiên trong các nghiên cứu trước.
- **Không thay đổi** thuật toán, trọng số 40/25/20/15, EGM 15%, bộ số hôm nay, giao diện hoặc dữ liệu Supabase.
- Giới hạn: kết quả là đo lịch sử, không phải bảo đảm cho kỳ sau; kiểm tra tái lập một phần bị lệch do khác biệt dữ liệu nguồn trực tiếp, dù tập số chính vẫn trùng.
