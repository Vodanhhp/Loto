# LotoLab — phiên nghiên cứu 100 vòng ngày 28/12/2026

## Phạm vi, nguyên tắc và nguồn
- Repository: `Vodanhhp/Loto`, branch `main`.
- Đã đọc `MODEL_CORE_PRINCIPLES.md`, master ledger và các script baseline/center hiện có.
- Đã tìm thấy preregistration `research/cluster-dispersion-plus4-preregistered.md`; protocol +4 vẫn phải giữ nguyên, không tái định nghĩa ngưỡng hay outcome.
- CSV chuẩn: `data/xsmb-2-digits.csv`; blob SHA `07ebb1d2c168e8bbff667151cbb310fc388ef428`; 7.658 kỳ, 2005-10-01 đến 2026-12-25; 28 cột (date, special, 26 vị trí G1-G7). Không cập nhật CSV bằng kết quả web.
- Audit chạy trực tiếp trên snapshot: 7.658/7.658 dòng hợp lệ, 0 dòng sai, 0 ngày trùng/không tăng, 22 khoảng trống lịch, 98 ngày lịch thiếu. Không nội suy.
- Mã cũ được đọc và đối chiếu: `research/session-2026-12-26-refresh.js` (SHA `a469d78e05de8fc2712522d4cb25ffd7dc942077`); mã phiên mới nằm trong `research/session-2026-12-28-refresh.js`.

## Sổ 100 vòng — trạng thái thực thi phiên này
Quy ước: “chạy” chỉ khi phép tính đã thực thi trên dữ liệu; “blocked phiên này” không có nghĩa là lịch sử của vòng bị xóa. Không cộng trùng tally master.

### 01–10 — nguồn, phiên bản, chất lượng
- 01. Câu hỏi: schema có đúng không? Dữ liệu: toàn CSV. Phương pháp: kiểm 28 cột, date/special/26 prize. Kết quả: 28 cột, 26 vị trí G1-G7. Kết luận: đạt.
- 02. Câu hỏi: số dòng có đủ 27 giá trị? Toàn CSV; kiểm từng dòng. 7.658/7.658 đạt. Kết luận: đạt.
- 03. Câu hỏi: ngày có đúng định dạng? Toàn CSV; regex ISO date. 0 lỗi. Kết luận: đạt.
- 04. Câu hỏi: giá trị có trong [0,99]? Toàn CSV; kiểm integer. 0 lỗi. Kết luận: đạt.
- 05. Câu hỏi: có ngày trùng? Toàn CSV; Set ngày. 0 trùng. Kết luận: đạt.
- 06. Câu hỏi: thứ tự ngày có tăng nghiêm ngặt? Toàn CSV; so sánh liên tiếp. 0 vi phạm. Kết luận: đạt.
- 07. Câu hỏi: lịch có khoảng trống? Toàn CSV; date diff. 22 khoảng, tổng 98 ngày lịch thiếu. Kết luận: giữ nguyên, không nội suy.
- 08. Câu hỏi: phiên bản và mốc dữ liệu? GitHub main; đọc blob SHA, ngày đầu/cuối. SHA `07ebb1d2c168e8bbff667151cbb310fc388ef428`, 7.658 kỳ đến 25/12. Kết luận: snapshot xác định được.
- 09. Câu hỏi: CSV có đồng bộ upstream mới nhất? Không có bản upstream độc lập được fetch trong phiên. Kết quả: blocked; không tuyên bố nguồn upstream đã đồng bộ.
- 10. Câu hỏi: kết quả kỳ 28/12 có được nhiều nguồn đối chiếu? So sánh Tradeline, VietNamNet và xsmb.io.vn. Cả ba cùng công bố ĐB 37376 và bảng 27 giải. Kết luận: kết quả ngoài CSV có thể dùng chấm tiến cứu, không tự nhập CSV.

### 11–20 — baseline tần suất/xác suất nền
- 11. Câu hỏi: Top-10 30 kỳ gần nhất? 30 kỳ đến 25/12; đếm mỗi số tối đa một lần/kỳ. Kết quả: 04, 32, 08, 93, 97, 19, 42, 71, 01, 03. Kết luận: xếp hạng, không phải xác suất.
- 12. Câu hỏi: Top-10 60 kỳ? Kết quả: 04, 32, 24, 52, 01, 97, 08, 14, 23, 48. Cùng phương pháp. Kết luận: mô tả.
- 13. Câu hỏi: Top-10 120 kỳ? Kết quả: 04, 48, 52, 24, 34, 75, 14, 37, 53, 70.
- 14. Câu hỏi: Top-10 365 kỳ? Kết quả: 52, 91, 14, 48, 94, 13, 17, 32, 51, 83.
- 15. Câu hỏi: Top-10 730 kỳ? Kết quả: 91, 92, 14, 09, 68, 13, 62, 95, 32, 54.
- 16. Câu hỏi: Top-10 1.825 kỳ? Kết quả: 92, 91, 13, 52, 32, 79, 95, 43, 49, 62.
- 17. Câu hỏi: Top-10 toàn lịch sử? Kết quả: 38, 62, 52, 36, 66, 54, 64, 76, 95, 22.
- 18. Câu hỏi: danh sách có ổn định giữa cửa sổ liền kề? Giao Top-10/Jaccard: 30/60=5/0.3333; 60/120=5/0.3333; 120/365=3/0.1765; 365/730=4/0.25; 730/1825=6/0.4286; 1825/7658=3/0.1765. Kết luận: thay đổi theo horizon, không có cửa sổ thống trị hiển nhiên.
- 19. Câu hỏi: mức nền lý thuyết? Mô hình 10 ứng viên, 27 lượt độc lập đều trên 100 số: 10×(1−0,99^27) = 2.376573 số khác nhau/kỳ. Đây là baseline xác suất nền theo giả định IID, không phải xác suất của một số cụ thể.
- 20. Câu hỏi: có thể gọi rank score là xác suất? Không; chưa có calibration. Kết luận: giữ nhãn điểm xếp hạng, không diễn giải là xác suất trúng.

### 21–30 — hai tâm, độ bền và ghép nhãn
- 21–30: blocked trong phiên này. Câu hỏi từng vòng lần lượt là tái ước lượng hai tâm, ổn định theo cửa sổ, ghép nhãn qua thời gian, độ nhạy điểm cắt, hoán đổi nhãn và độ bền bootstrap. Không chạy mã clustering trong phiên này; không ghi số đo/không đánh dấu hoàn thành.

### 31–40 — chuyển động, tương quan và độ trễ
- 31–40: blocked trong phiên này. Chưa chạy lại vector chuyển động, tương quan chéo, lag hoặc null cho hai tâm. Không suy diễn từ baseline.

### 41–50 — hội tụ/phân kỳ, ngưỡng và độ nhạy
- 41–50: blocked trong phiên này. Protocol +4 được tìm thấy nhưng không tái chạy; giữ nguyên ngưỡng đã đăng ký và không dùng dữ liệu outcome mới để điều chỉnh.

### 51–60 — bán kính, hình dạng, cân bằng, turnover
- 51–60: blocked trong phiên này; chưa chạy phép đo radius/shape/turnover mới.

### 61–70 — chuyển cụm và tái xuất hiện
- 61–70: blocked trong phiên này; chưa chạy state transition/recurrence mới. Vòng 62 vẫn N/A theo master ledger, không chuyển thành completed.

### 71–80 — phân tầng giải/vị trí/ngày
- 71–80: blocked trong phiên này; chưa tái chạy phân tầng. Không suy luận nhóm con khi chưa đánh giá cỡ mẫu.

### 81–90 — null, permutation và hiệu chỉnh
- 81–90: blocked trong phiên này; chưa chạy IID/circular-shift/block permutation/bootstrap hoặc multiple-testing correction mới.

### 91–100 — walk-forward, holdout, calibration và tổng hợp
- 91. Câu hỏi: hiệu năng Top-10 cửa sổ 30 trong walk-forward? 1.000 kỳ cuối, mỗi kỳ chỉ dùng dữ liệu trước kỳ đó; mean 2.469 hits/kỳ.
- 92. Cửa sổ 60: 2.417 hits/kỳ.
- 93. Cửa sổ 120: 2.448 hits/kỳ.
- 94. Cửa sổ 365: 2.403 hits/kỳ.
- 95. Cửa sổ 730: 2.352 hits/kỳ.
- 96. Cửa sổ 1.825: 2.316 hits/kỳ.
- 97. Toàn lịch sử mở rộng: 2.321 hits/kỳ. Tất cả các vòng 91–97 dùng cùng định nghĩa distinct hits (số ứng viên xuất hiện ít nhất một lần trong 27 kết quả). Mức nền 2.377; đây là mô tả, chưa có bootstrap/đa kiểm định trong phiên.
- 98. Calibration: blocked; không có dự báo xác suất đã hiệu chuẩn.
- 99. Holdout xác nhận độc lập + so sánh paired: blocked; chưa có phân tích khóa trước và CI đủ điều kiện trong phiên.
- 100. Tổng hợp/quyết định: không có bằng chứng mới đủ điều kiện đổi mô hình; không phát hành bộ số thử nghiệm.

## Chấm tiến cứu kỳ 28/12/2026
- Kết quả đã được ba nguồn công khai khớp nhau: Tradeline (cập nhật 18:35), VietNamNet, xsmb.io.vn. ĐB 37376; 27 giải được liệt kê đầy đủ.
- Top-10 cửa sổ 30 kỳ đã tính từ CSV đến 25/12 theo đúng cách đếm distinct-per-draw: 04, 32, 08, 93, 97, 19, 42, 71, 01, 03.
- Trong 27 giải ngày 28/12, có 25 số hai chữ số khác nhau; giao Top-10: 32, 93, 19, 03 (4/10).
- Chỉ là một kỳ prospective score; không phải bằng chứng hiệu quả, không cập nhật CSV chuẩn.

## Tiến độ và quyết định
- Phiên này thực thi 26/100 vòng: 01–08, 10–20, 91–97 (các số nêu trên); 09 và 21–90, 98–100 blocked trong phiên này.
- Không cộng các lần chạy lại vào tally master. Master vẫn: 85 đã đánh giá lịch sử, 14 blocked lịch sử, 1 N/A. Các trạng thái lịch sử không bị thay đổi.
- Giữ nguyên trọng số 40/25/20/15, EGM shadow 15%, logic hai tâm, UI/web và production. Không sửa thuật toán.
- Không có bộ số thử nghiệm đủ điều kiện cho kỳ 29/12: protocol +4 chưa có confirmation, calibration chưa đạt, và baseline không chứng minh ưu thế ổn định.
