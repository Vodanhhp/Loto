# LotoLab — tái kiểm tra phiên nghiên cứu 100 vòng ngày 21/12/2026

## Phạm vi và khả năng tái lập

- Repository: `Vodanhhp/Loto`, branch `main`.
- Đã đọc lại `MODEL_CORE_PRINCIPLES.md`, nhật ký và preregistration ngày 09/12 (+4) và 12/12 (hội tụ–phân kỳ). Không thay đổi giao thức, ngưỡng, trọng số hay logic.
- Nguồn dữ liệu: `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`.
- Blob SHA được xác minh trực tiếp lần này: `dc60231bb2013286a0758001ce34fe5d59ffcfcb`; 683.458 byte UTF-8; 7.650 kỳ; 2005-10-01 đến 2026-12-20; 28 cột, 26 cột giải G1–G7.
- Audit chạy lại: 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống lịch, 101 ngày lịch bị khuyết. Không nội suy.
- Tệp mã nghiên cứu hiện có được đọc và đối chiếu: `research/session-2026-12-21-100-rounds.js`, blob SHA `fd020d29de3e5153d78726a478dbc8c5b0f75cec`. Các phép tính dưới đây được thực thi trong JavaScript tool runtime theo đúng logic của script; không tuyên bố đã chạy Node CLI.
- Sổ 100 vòng chi tiết từng vòng được giữ tại `research/session-2026-12-21-100-rounds.md` (blob SHA trước lần tái kiểm tra: `cbab2f667c8e0de36cb2fa26d3a82b527be9c26b`). Lần tái kiểm tra xác nhận **47/100 vòng đã chạy; 53/100 bị chặn/chưa chạy**. Không tính vòng chỉ có kế hoạch là hoàn thành.

## Kết quả chạy lại

### Baseline Top-10 walk-forward

1.000 kỳ mục tiêu cuối, từ 2024-03-18 đến 2026-12-20; chỉ dùng dữ liệu trước mỗi kỳ để chọn Top-10; đếm đủ 26 vị trí, kể cả lặp số trong cùng kỳ. Mốc đều: 2,60 lượt/kỳ. Circular moving-block bootstrap 10.000 lần, block 30, seed 20261221.

| Cửa sổ | Hits/kỳ | Excess so với 2,60 | CI95% excess |
|---:|---:|---:|---:|
| 30 | 2,637 | +0,037 | [-0,070; +0,145] |
| 60 | 2,696 | +0,096 | [-0,011; +0,209] |
| 120 | 2,655 | +0,055 | [-0,049; +0,162] |
| 365 | 2,689 | +0,089 | [-0,014; +0,195] |
| 730 | 2,628 | +0,028 | [-0,064; +0,119] |
| 1.825 | 2,595 | -0,005 | [-0,100; +0,088] |
| EGM | 2,687 | +0,087 | [-0,015; +0,192] |

Tất cả CI đều chứa 0. Kết quả là lượt trúng Top-10/kỳ, không phải xác suất hiệu chuẩn. Không có bằng chứng xác nhận lợi thế.

### EGM hiện tại

- Top-10 theo công thức EGM hiện hành trên dữ liệu đến 20/12: **53, 31, 99, 61, 97, 12, 26, 68, 52, 70**.
- Đây chỉ là thứ hạng thử nghiệm/shadow, không phải xác suất và không phải bộ dự đoán chính thức tổng hợp.
- Lỗi cửa sổ trong `research/ewm-gap-backtest.js` đã được ghi ở báo cáo phiên trước; không sửa script lịch sử trong lần này.

## Sổ 100 vòng — trạng thái được xác minh

Các vòng đã chạy lại trong lần này: **01–20, 41–46, 81–87, 91–97** (47 vòng). Câu hỏi, cửa sổ và phép đo của từng vòng được mô tả trong sổ chi tiết ngày 21/12 đã dẫn ở trên; các kết quả định lượng baseline và EGM được cập nhật trong bảng phía trên.

Các vòng còn bị chặn/chưa chạy: **21–40, 47–50, 51–80, 88–90, 98–100** (53 vòng). Lý do cụ thể:
- 21–40: chưa thực thi pipeline fit hai cụm, tâm, ghép nhãn và chuỗi chuyển động mới trên snapshot đã khóa.
- 47–50: chưa calibration, chưa tái chạy preregistration hội tụ–phân kỳ end-to-end; không chọn ngưỡng sau khi xem dữ liệu.
- 51–80: thiếu pipeline hình thái/membership/turnover mới; các top theo thứ đã tính nhưng kiểm định phân tầng và đánh giá dự báo chưa thực hiện.
- 88–90: chưa chạy circular-shift và block permutation bảo toàn phụ thuộc trên toàn pipeline, cũng chưa có family-wise Holm/maxT end-to-end.
- 98–100: chưa có xác suất khóa trước/mẫu prospective để calibration; chưa đạt cỡ mẫu preregistration +4 (200 calibration + 300 confirmation), nên không mở outcome confirmation.

## Kết luận và quyết định

Nguồn CSV chưa có kỳ 21/12; dữ liệu mới nhất hợp lệ vẫn là 20/12/2026. Không ghép kết quả trực tiếp từ trang tin vào CSV khi chưa có snapshot nguồn chính thức được xác thực và kiểm tra schema. Không có phát hiện mới đủ sức thay đổi kết luận phiên trước: baseline và EGM đều có CI excess chứa 0; các pipeline cần thiết cho 53 vòng còn lại chưa chạy.

**Giữ nguyên** thuật toán, trọng số 40/25/20/15, shadow EGM 15%, ngưỡng, số ứng viên và UI. Không ghi đè Supabase, không phát hành bộ số thử nghiệm như dự đoán chính thức, không sửa production. Do không có holdout/calibration xác nhận, **không cung cấp bộ số kỳ kế tiếp**.
