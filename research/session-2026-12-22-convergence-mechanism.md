# LotoLab — Phân tích cơ chế tín hiệu phân kỳ và sổ theo dõi tiến cứu (22/12/2026)

**Trạng thái:** nghiên cứu khám phá; không đổi mô hình dự đoán chính thức. Sổ tiến cứu đã khóa trước và bắt đầu từ kỳ sau 22/12/2026.

## Phần 1 — Cơ chế tín hiệu "sau phân kỳ, số gần hai tâm nhỉnh hơn"

Nguồn: CSV 7.652 kỳ, 2005-10-01 → 2026-12-22. Hai cụm SSE trên 26 số G1–G7 mỗi kỳ. ΔS3 = S(i) − S(i−3); ngưỡng khóa từ trước 2017: hội tụ ≤ −3, phân kỳ ≥ +3. Mã: `research/convergence-mechanism-2026-12-22.js`.

### Phần vượt theo bán kính quanh một trong hai tâm (±r)

Mỗi ô là số số trúng trung bình trừ kỳ vọng ngẫu nhiên (kích thước vùng × 23,77%).

| Bán kính r | Số số trong vùng | Hội tụ | Phân kỳ | Chênh | Chênh 2017–2026 | Chênh holdout 2023–2026 |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 6 | −0,016 | +0,059 | +0,075 | +0,109 | +0,064 |
| 2 | 10 | +0,001 | +0,118 | +0,117 | +0,165 | +0,099 |
| 3 | 14 | −0,020 | +0,123 | +0,143 | +0,189 | +0,150 |
| 4 | 18 | −0,031 | +0,087 | +0,117 | +0,169 | +0,072 |
| 5 | 22 | −0,003 | +0,083 | +0,086 | +0,093 | −0,037 |
| 6 | 26 | −0,005 | +0,088 | +0,093 | +0,101 | −0,001 |
| 8 | 34 | +0,035 | +0,081 | +0,045 | +0,089 | +0,104 |

### Theo từng cụm tại r = 3

| Cụm | Chênh phân kỳ − hội tụ (toàn chuỗi) | 2017–2026 | Holdout 2023–2026 |
|---|---:|---:|---:|
| Cụm hẹp hơn | +0,090 | +0,150 | +0,101 |
| Cụm rộng hơn | +0,053 | +0,040 | +0,049 |

Phần lớn mức nhỉnh nằm quanh tâm của cụm hẹp hơn.

### Kiểm tra khác

- **Ngưỡng theo phân vị liên tục** (không dùng ngưỡng nguyên ±3): hội tụ 2,381; phân kỳ 2,494; chênh +0,113; block bootstrap khối 30 khoảng 95% [0,037; 0,187]. Tín hiệu không phải do hiệu ứng biên của số nguyên.
- **Chia nhóm ngày phân kỳ:** S ≤ 46: 2,448 (n = 683); S > 46: 2,514 (n = 1.639). Lệch bán kính ≤ trung vị: 2,483 (n = 1.162); trên trung vị: 2,506 (n = 1.160). Cả hai nhóm con đều cao hơn mốc 2,377.
- **Hình học:** S trung bình của nhóm hội tụ 41,25; giữa 46,01; phân kỳ 47,31. Cả hai trạng thái, 10 số gần hai tâm đều nằm trong ±2 quanh một tâm (10/10 số), nên khác biệt không đến từ việc chọn số xa hơn.

### Diễn giải

- Tín hiệu không phải lỗi ngưỡng, không chỉ ở một bán kính hay một cụm, và cùng dấu ở cả ba giai đoạn.
- Tuy nhiên mức lớn nhất chỉ khoảng +0,12–0,15 số trúng/kỳ trên Top 10 (từ 2,38 lên 2,49–2,51), tập trung ở cụm hẹp, và holdout riêng lẻ vẫn chưa đạt ý nghĩa; theo năm còn dao động.
- Vẫn cần xác nhận tiến cứu trước khi dùng làm quy tắc dự đoán.

## Phần 2 — Sổ theo dõi tiến cứu (đã khóa)

- Tệp sổ: `research/convergence-prospective-ledger.json`.
- Mã cập nhật: `research/convergence-prospective-tracker.js`; chạy `node research/convergence-prospective-tracker.js path/to/xsmb-2-digits.csv` sau mỗi lần cập nhật CSV. Mã tự fit hai cụm trên toàn bộ dữ liệu, ghi các kỳ mục tiêu có ngày sau 22/12/2026 vào sổ, không ghi đè bản ghi cũ.
- Quy tắc khóa trước:
  - Điều kiện: ΔS3 ≥ +3 tại kỳ t.
  - Chọn: 10 số gần một trong hai tâm nhất tại kỳ t.
  - Đo: số số khác nhau trúng trong 27 kết quả (ĐB + G1–G7) của kỳ t+1.
  - Mốc ngẫu nhiên: 2,3766 số/kỳ.
  - Cỡ mẫu mục tiêu: tối thiểu 300 kỳ phân kỳ sau mốc; không đổi ngưỡng, cửa sổ, cách chọn hay chỉ số sau khi xem kết quả.
  - Điều kiện chấp nhận: khoảng 95% của phần chênh so mốc ngẫu nhiên nằm trên 0.
- Trạng thái hiện tại: 0 kỳ (chưa có kỳ quay nào sau 22/12/2026 trong nguồn CSV). Sổ đã sẵn sàng nhận kỳ mới.

## Quyết định

Không thay đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay dữ liệu Supabase. Tiếp tục cập nhật sổ tiến cứu khi có dữ liệu mới.
