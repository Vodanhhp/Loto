# LotoLab — phiên nghiên cứu 100 vòng ngày 31/12/2026

## Phạm vi và nguồn

- Repository đích: `Vodanhhp/Loto`, branch `main`.
- Nguyên tắc đã đọc: `MODEL_CORE_PRINCIPLES.md` (blob `ea8496972917e5464173dc21b028e72dd61872a2`).
- Preregistration đã đọc: `research/cluster-dispersion-plus4-preregistered.md` (blob `8c63853a54dee4ade02e9dc37f801fc4de9fb6e2`); protocol đóng băng 09/12/2026, yêu cầu 500 anchor, 200 calibration + 300 confirmation, không xem confirmation trước khi đủ mẫu.
- Nhật ký trước phiên: `research-log.md`; master ledger: `research/session-2026-12-21-100-rounds.md`.
- Dữ liệu nguồn thực tế fetch từ `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`, blob SHA `d05282e61a0e2054da40eb0a37f52e9267c82682`, 684,349 byte.
- CSV có 7,660 dòng dữ liệu, 28 cột, 26 cột G1–G7, từ 2005-10-01 đến 2026-12-30; 7,660/7,660 dòng hợp lệ, 0 ngày trùng, 24 khoảng trống lịch, tổng 101 ngày lịch thiếu. Không nội suy.
- Tệp CSV không nằm trong repository Vodanhhp/Loto tại đường dẫn `data/xsmb.csv`; đường dẫn đó trả 404. Dữ liệu được đọc trực tiếp từ repository nguồn nêu trên.
- Mã phân tích gốc đã đọc: `research/session-2026-12-21-100-rounds.js` (blob `fd020d29de3e5153d78726a478dbc8c5b0f75cec`). Mã xác định rõ các vòng có thể chạy: 01–20, 41–46, 71–77, 81–87, 91–97. Các phép tính tương ứng được tái lập trong runtime trên đúng nội dung CSV; không chạy CLI Node của repository vì không có checkout filesystem trong phiên này. Do đó không tuyên bố đã chạy nguyên file bằng Node.

## Kết quả thực thi

### Audit và baseline (01–20)
- 01–10: kiểm tra nguồn, schema, phạm vi ngày, giá trị 00–99, dòng lỗi, ngày trùng và khoảng trống lịch. Kết quả như phần nguồn; không phát hiện dòng lỗi hoặc ngày trùng.
- 11–20: tái lập Top-10 tần suất trên cửa sổ 30/60/120/365/730/1825 kỳ và toàn bộ 7,660 kỳ. Tần suất là số kỳ có xuất hiện ít nhất một lần, khử trùng lặp trong từng kỳ.
- Top-10:
  - 30: 08, 19, 93, 04, 32, 81, 97, 03, 39, 42
  - 60: 04, 32, 93, 24, 97, 01, 08, 14, 52, 81
  - 120: 04, 24, 75, 48, 14, 53, 06, 34, 93, 52
  - 365: 52, 91, 14, 48, 94, 50, 13, 17, 92, 09
  - 730: 91, 14, 92, 95, 09, 13, 75, 63, 94, 24
  - 1825: 92, 91, 52, 13, 32, 66, 10, 90, 43, 95
- 21–40: không chạy trong phiên này; các vòng hai tâm, độ bền tâm, chuyển động và độ trễ bị chặn do pipeline chuyên biệt không được thực thi.
- 41–46: các phép tổng hợp baseline/walk-forward được chạy theo mã đã đọc; không mở rộng kết luận sang hai tâm.
- 47–50: bị chặn, chưa chạy đầy đủ hội tụ/phân kỳ và độ nhạy.
- 51–70: bị chặn, chưa chạy bán kính/hình dạng/chuyển cụm; vòng 62 vẫn giữ trạng thái N/A theo master ledger cũ.
- 71–77: chạy phân tầng weekday; mỗi nhóm có 1.093–1.095 kỳ. Kết quả Top-10 chi tiết bên dưới. Không dùng khác biệt thứ hạng làm tín hiệu dự báo khi chưa hiệu chỉnh đa kiểm định. 78–80 bị chặn.
- 81–87: chạy bootstrap khối tròn 30 kỳ, 10,000 lần cho các chuỗi hits walk-forward, đúng seed LCG trong script. Chưa thực hiện đầy đủ IID/null, circular shift, block permutation và family-wise correction; 88–90 bị chặn.
- 91–97: walk-forward 1,000 kỳ cuối, mỗi lần chỉ dùng dữ liệu trước kỳ mục tiêu; Top-10 tần suất hoặc EGM hiện hành. Baseline cố định 2.60 lượt/kỳ.
  - 30: 2.656 hits/kỳ; excess +0.056; block-bootstrap CI95% excess [-0.033, +0.147].
  - 60: 2.660; +0.060; CI [-0.049, +0.173].
  - 120: 2.635; +0.035; CI [-0.076, +0.152].
  - 365: 2.632; +0.032; CI [-0.067, +0.135].
  - 730: 2.603; +0.003; CI [-0.093, +0.101].
  - 1825: 2.572; -0.028; CI [-0.105, +0.051].
  - EGM: 2.691; +0.091; CI [-0.011, +0.196].
- Mọi CI đều chứa 0; các cửa sổ/cấu hình được khảo sát nhiều. Không có bằng chứng xác nhận lợi thế; không gọi hits/kỳ là xác suất đã hiệu chuẩn.

## 31/12/2026 — kết quả công khai, tách khỏi CSV
- CSV chuẩn được fetch kết thúc 30/12/2026; không tự sửa hoặc nối kết quả ngày 31/12 vào nguồn chuẩn.
- Kết quả ngày 31/12: ĐB 65294; 27 số hai chữ số: 01,03,09,11,18,21,21,26,27,27,30,30,31,39,44,49,56,57,58,63,63,72,79,80,90,94,96.
- Đối chiếu các nguồn công khai đầy đủ: KQXS.vn (cập nhật 18:30), Tradeline (cập nhật 18:35), XSMB.io.vn và XSMB.is. Một trang KQXS.vn lúc 18:30 ban đầu còn thiếu giải ĐB/G3–G7; không dùng bản partial đó làm nguồn xác nhận. Kết quả đầy đủ được các trang còn lại khớp nhau.
- Đây là xác minh kết quả, không phải phép thử dự báo tiến cứu; không chấm Top-10 vì CSV và preregistration chưa được đóng băng lại cho anchor mới.

## Trạng thái 100 vòng
- Các vòng thực thi trong phiên theo phạm vi script: 01–20, 41–46, 71–77, 81–87, 91–97 (47 vòng). Trong đó các nhóm 81–87 chỉ bao gồm bootstrap CI của walk-forward; không diễn giải thành toàn bộ null suite.
- Chưa thực thi: 21–40, 47–50, 51–70, 78–80, 88–90, 98–100.
- Master ledger lịch sử không bị cộng dồn/đánh dấu thêm; tally cũ 85 đánh giá, 14 bị chặn, 1 N/A được giữ nguyên vì các vòng chạy lại không tự động biến thành bằng chứng mới độc lập.
- Không thay đổi trọng số 40/25/20/15, EGM shadow 15%, thuật toán hai tâm, UI, website hay production.

## Kết luận
Baseline Top-10 và EGM có excess dương nhỏ ở walk-forward 1,000 kỳ, nhưng tất cả CI95% block-bootstrap đều chứa 0. Chưa có xác nhận đa kiểm định hoặc holdout độc lập. Giữ nguyên mô hình; không phát hành xác suất trúng hoặc khẳng định lợi thế. Các vòng hai tâm, chuyển động, cụm và null đầy đủ vẫn là phần nghiên cứu còn thiếu.


### Phân tầng thứ trong tuần (71–77)
Tính trực tiếp trên 7.660 kỳ, nhóm weekday có 1.093–1.095 kỳ mỗi nhóm; Top-10 theo tần suất từng nhóm:
- Chủ nhật: 69, 49, 61, 03, 29, 88, 20, 57, 95, 62
- Thứ hai: 64, 31, 52, 19, 89, 72, 32, 16, 59, 88
- Thứ ba: 66, 71, 78, 62, 21, 36, 55, 75, 73, 26
- Thứ tư: 59, 38, 22, 10, 62, 79, 30, 97, 53, 76
- Thứ năm: 75, 96, 24, 83, 10, 84, 94, 35, 54, 01
- Thứ sáu: 94, 44, 84, 86, 92, 48, 31, 54, 63, 68
- Thứ bảy: 80, 52, 88, 76, 77, 24, 14, 10, 48, 00
Các danh sách khác nhau về thứ hạng; đây là mô tả khám phá, chưa kiểm định tương tác weekday sau hiệu chỉnh đa kiểm định và không được dùng làm tín hiệu dự đoán.
