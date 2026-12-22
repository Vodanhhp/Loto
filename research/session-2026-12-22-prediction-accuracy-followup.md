# LotoLab — Tiếp nối nghiên cứu độ chính xác dự đoán (22/12/2026)

**Trạng thái:** kiểm định bổ sung trên dữ liệu đã xảy ra; không thay đổi thuật toán, trọng số hay giao diện dự đoán.

## Nguồn và mã tái lập

- CSV: `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ hợp lệ, 2005-10-01 → 2026-12-22; mỗi kỳ 27 kết quả (ĐB + 26 vị trí G1–G7).
- Bộ số dự đoán đã khóa: bảng `lotolab_daily_predictions` (Supabase), chỉ đọc.
- Outcome: một số trúng nếu xuất hiện ít nhất một lần trong 27 kết quả của kỳ cùng ngày dự đoán. Mốc ngẫu nhiên mỗi số: `1 - 0,99^27 = 23,77%`.
- Mã: `research/prediction-accuracy-followup-2026-12-22.js`; chạy `node research/prediction-accuracy-followup-2026-12-22.js path/to/xsmb-2-digits.csv`. Mô phỏng dùng seed cố định 20261222.

## 1. Đối chứng ngẫu nhiên cho 17 bộ số đã khóa

Mỗi lần mô phỏng chọn ngẫu nhiên đúng số lượng số như bộ dự đoán của từng kỳ (17 kỳ, tổng 245 số), rồi đếm số trúng. Lặp 10.000 lần.

| Chỉ số | Giá trị |
|---|---:|
| Tổng số dự đoán | 245 |
| Tổng số trúng quan sát | 50 (2,94/kỳ) |
| Kỳ vọng lý thuyết | 58,23 |
| Trung bình mô phỏng ngẫu nhiên | 57,93 |
| Khoảng 95% của mô phỏng ngẫu nhiên | 46 → 70 |
| p một phía (tốt hơn ngẫu nhiên) | 0,914 |
| p một phía (kém hơn ngẫu nhiên) | 0,114 |
| p hai phía | 0,228 |

Kết luận: 50 số trúng nằm trong khoảng dao động ngẫu nhiên. Chưa có bằng chứng bộ số tốt hơn hoặc kém hơn chọn ngẫu nhiên.

## 2. Độ ổn định walk-forward Top-10 tần suất (tách hai nửa)

Mỗi ngày chọn Top 10 theo tần suất, chỉ dùng các kỳ trước kỳ mục tiêu; đánh giá trên 1.000 kỳ gần nhất, chia hai nửa 500 kỳ.

| Cửa sổ | Nửa | Kỳ | Số trúng/kỳ | Chênh so mốc 2,377 | CI 95% chênh |
|---|---|---:|---:|---:|---|
| Toàn bộ | Nửa đầu (20/03/2024–05/08/2025) | 500 | 2,324 | −0,053 | [−0,168; +0,062] |
| Toàn bộ | Nửa cuối (06/08/2025–22/12/2026) | 500 | 2,330 | −0,047 | [−0,162; +0,069] |
| 365 kỳ | Nửa đầu | 500 | 2,410 | +0,033 | [−0,074; +0,141] |
| 365 kỳ | Nửa cuối | 500 | 2,404 | +0,027 | [−0,082; +0,136] |
| 30 kỳ | Nửa đầu | 500 | 2,508 | +0,131 | [+0,018; +0,245] |
| 30 kỳ | Nửa cuối | 500 | 2,430 | +0,053 | [−0,050; +0,157] |

Kết luận: chênh lệch dương nhẹ của cửa sổ 30 kỳ chỉ rõ ở nửa đầu; nửa cuối giảm còn +0,05 số/kỳ và khoảng 95% chứa 0. Không có bằng chứng ổn định ngoài mẫu. Cửa sổ toàn bộ và 365 kỳ đều gần mốc ngẫu nhiên ở cả hai nửa.

## 3. Tỷ lệ trúng theo nhóm thứ hạng (mô tả, 17 kỳ)

| Nhóm | Số dự đoán | Số trúng | Tỷ lệ trúng | Mốc ngẫu nhiên | Kỳ có ít nhất 1 trúng |
|---|---:|---:|---:|---:|---:|
| Hạng 1–5 | 85 | 18 | 21,2% | 23,8% | 12/17 |
| Hạng 6–10 | 85 | 20 | 23,5% | 23,8% | 14/17 |
| Hạng 11 trở đi | 75 | 12 | 16,0% | 23,8% | 8/17 |

Kết luận: số ở thứ hạng cao không trúng nhiều hơn ngẫu nhiên; nhóm 1–5 nhỉnh hơn nhóm 11 trở đi nhưng mẫu quá nhỏ và không đơn điệu, chưa đủ kết luận. Điểm xếp hạng vẫn không phải xác suất.

## Ghi chú giao diện và preview

- Giao diện chuẩn của LotoLab là nền tối Nocturne Aurum với điểm nhấn vàng champagne và tím, do `/lotolab-luxury.css` và `/lotolab-nocturne.css` tạo ra (nạp sau CSS mặc định trong `index.html`).
- Khi xem preview cục bộ, phải phục vụ cả thư mục dự án (ví dụ máy chủ tĩnh tại `http://127.0.0.1:53999/index.html`). Nếu chỉ nạp riêng `index.html`, hai tệp CSS trên trả về 404 và trang hiện nhầm bảng màu xanh mặc định.

## Quyết định

Không thay đổi thuật toán dự đoán, trọng số 40/25/20/15, EGM 15%, bộ số hôm nay hay dữ liệu Supabase. Thẻ “Độ chính xác dự đoán” đã thêm trước đó vẫn giữ nguyên.
