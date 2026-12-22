# LotoLab — Tìm mô hình xếp hạng 10 số chính xác hơn (22/12/2026)

**Trạng thái:** nghiên cứu khám phá có chia thời gian phát triển / giữ lại; không thay đổi mô hình dự đoán chính thức.

## Câu hỏi

Có mô hình xếp hạng đơn giản nào (tần suất, tần suất suy giảm, đối nghịch, áp lực gan, EGM) dự đoán 10 số chính xác hơn chọn ngẫu nhiên không?

## Phương pháp

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ hợp lệ, 2005-10-01 → 2026-12-22; mỗi kỳ 27 kết quả (ĐB + G1–G7).
- Chia theo thời gian, không xáo trộn:
  - **Phát triển (train):** 2017-01-01 → 2022-12-31 (2.145 kỳ chấm điểm).
  - **Giữ lại (holdout):** 2023-01-01 → 2026-12-22 (1.436 kỳ chấm điểm).
- Mỗi kỳ chỉ dùng các kỳ trước kỳ đó để tính điểm; chọn 10 số điểm cao nhất.
- Outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả của kỳ mục tiêu. Mốc ngẫu nhiên mỗi số: `1 - 0,99^27 = 23,77%`; với 10 số là **2,377 số/kỳ**.
- Chênh lệch = số trúng trung bình − 2,377; khoảng 95% xấp xỉ theo phân phối chuẩn.
- Mã tái lập: `research/accuracy-search-2026-12-22.js`; chạy `node research/accuracy-search-2026-12-22.js path/to/xsmb-2-digits.csv`.

## Các mô hình đã thử (22 mô hình)

- `freq_W`: tần suất xuất hiện trong W kỳ gần nhất (W = 10, 20, 30, 60, 90, 120, 180, 365, 730, 1825, toàn bộ).
- `contrarian_W`: chọn số ít xuất hiện nhất trong W kỳ (W = 30, 365).
- `ewm_H_365`: tần suất suy giảm theo thời gian, bán rã H kỳ, cửa sổ 365 kỳ (H = 10, 20, 45, 90, 180).
- `freq365_gap_λ`: tần suất 365 kỳ cộng λ × áp lực gan (λ = 0,02; 0,05; 0,1).
- `egm_60_20_20`: công thức EGM hiện hành (60% EWM bán rã 45 + 20% nhịp 10 kỳ + 20% áp lực gan).

## Kết quả

| Mô hình | Train: trúng/kỳ | Train: chênh | Train CI 95% | Holdout: trúng/kỳ | Holdout: chênh | Holdout CI 95% | Holdout: tỷ lệ trúng |
|---|---:|---:|---|---:|---:|---|---:|
| freq_10 | 2.414 | 0.037 | [-0.018; 0.093] | 2.391 | 0.015 | [-0.052; 0.082] | 23.9% |
| freq_20 | 2.388 | 0.012 | [-0.042; 0.066] | 2.437 | 0.060 | [-0.006; 0.126] | 24.4% |
| freq_30 | 2.414 | 0.038 | [-0.018; 0.094] | 2.438 | 0.061 | [-0.004; 0.127] | 24.4% |
| freq_60 | 2.395 | 0.019 | [-0.036; 0.074] | 2.389 | 0.012 | [-0.057; 0.081] | 23.9% |
| freq_90 | 2.418 | 0.042 | [-0.013; 0.097] | 2.396 | 0.019 | [-0.051; 0.089] | 24.0% |
| freq_120 | 2.415 | 0.038 | [-0.017; 0.094] | 2.435 | 0.059 | [-0.010; 0.128] | 24.3% |
| **freq_180** | **2.424** | **0.048** | [-0.008; 0.103] | 2.384 | 0.007 | [-0.061; 0.075] | 23.8% |
| freq_365 | 2.373 | -0.004 | [-0.059; 0.050] | 2.379 | 0.002 | [-0.062; 0.067] | 23.8% |
| freq_730 | 2.385 | 0.008 | [-0.046; 0.062] | 2.313 | -0.063 | [-0.129; 0.003] | 23.1% |
| freq_1825 | 2.384 | 0.008 | [-0.047; 0.062] | 2.307 | -0.070 | [-0.135; -0.004] | 23.1% |
| freq_all | 2.348 | -0.029 | [-0.084; 0.026] | 2.332 | -0.045 | [-0.113; 0.022] | 23.3% |
| contrarian_30 | 2.373 | -0.003 | [-0.058; 0.052] | 2.424 | 0.048 | [-0.018; 0.113] | 24.2% |
| contrarian_365 | 2.408 | 0.032 | [-0.023; 0.086] | 2.373 | -0.004 | [-0.072; 0.064] | 23.7% |
| ewm_10_365 | 2.419 | 0.042 | [-0.013; 0.097] | 2.365 | -0.012 | [-0.079; 0.055] | 23.6% |
| ewm_20_365 | 2.411 | 0.034 | [-0.021; 0.089] | 2.409 | 0.033 | [-0.036; 0.102] | 24.1% |
| ewm_45_365 | 2.410 | 0.033 | [-0.023; 0.089] | 2.400 | 0.023 | [-0.047; 0.093] | 24.0% |
| ewm_90_365 | 2.413 | 0.036 | [-0.020; 0.092] | 2.372 | -0.005 | [-0.073; 0.063] | 23.7% |
| ewm_180_365 | 2.401 | 0.025 | [-0.031; 0.081] | 2.370 | -0.006 | [-0.073; 0.061] | 23.7% |
| freq365_gap_0.02 | 2.365 | -0.011 | [-0.066; 0.044] | 2.389 | 0.013 | [-0.052; 0.078] | 23.9% |
| freq365_gap_0.05 | 2.363 | -0.014 | [-0.069; 0.041] | 2.393 | 0.017 | [-0.048; 0.081] | 23.9% |
| freq365_gap_0.1 | 2.370 | -0.007 | [-0.062; 0.048] | 2.394 | 0.018 | [-0.048; 0.083] | 23.9% |
| egm_60_20_20 | 2.409 | 0.032 | [-0.024; 0.088] | 2.395 | 0.018 | [-0.050; 0.086] | 23.9% |

## Kết luận

- Mô hình tốt nhất trên train là `freq_180` (+0,048 số/kỳ, khoảng 95% vẫn chứa 0). Trên holdout mô hình này chỉ còn +0,007 số/kỳ, khoảng 95% [−0,061; +0,075]: không có lợi thế.
- Không mô hình nào trong 22 mô hình có khoảng 95% nằm hoàn toàn trên 0 ở holdout. Một số mô hình cửa sổ dài (`freq_730`, `freq_1825`) còn thấp hơn mốc ngẫu nhiên ở holdout.
- EGM hiện hành: +0,018 số/kỳ ở holdout, khoảng 95% chứa 0; không xác nhận lợi thế.
- Kết quả phù hợp với kỳ quay gần như ngẫu nhiên đều: tần suất, đối nghịch, suy giảm và áp lực gan chưa cho thấy khả năng dự đoán vượt ngẫu nhiên.
- Do so sánh 22 mô hình và chọn theo train, mọi khác biệt dương nhỏ đều cần thận trọng với đa kiểm định.

## Quyết định và giới hạn

- **Không thay đổi** thuật toán, trọng số 40/25/20/15, EGM 15%, bộ số hôm nay hay giao diện dự đoán. Nguyên tắc mô hình yêu cầu bằng chứng ngoài mẫu ổn định trước khi đổi.
- Chưa chạy walk-forward cho mô hình tổng hợp đầy đủ (gồm điểm hai tâm cụm) vì mỗi ngày cần fit lại hai cụm trên toàn lịch sử, chi phí tính toán lớn. Đây là bước nghiên cứu tiếp theo nếu muốn đánh giá đúng mô hình đang hiển thị.
- Kết quả đo trên dữ liệu lịch sử, không phải bảo đảm cho kỳ sau.
