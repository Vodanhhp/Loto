# LotoLab — Tiếp tục nghiên cứu 100 vòng (2026-12-17)

## Tóm tắt
- Tiếp tục từ sổ kiểm kê 100 mục ngày 17/12; không coi các mục chưa chạy là hoàn thành.
- Phiên này thực thi thêm 6 phân tích riêng biệt trên dữ liệu lịch sử và holdout. Không có thay đổi thuật toán hoặc trọng số dự đoán.
- Kết luận: tín hiệu đồng chuyển động hai tâm có thật về mặt mô tả và vượt các null hoán vị pha/khối đã chạy, nhưng phép dự báo dịch chuyển tâm sang kỳ t+2 không cải thiện so với tâm đứng yên; CI block bootstrap chứa 0. Không đủ bằng chứng để tích hợp vào dự đoán.

## 1. Nguồn và phiên bản dữ liệu
- CSV: https://raw.githubusercontent.com/khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv
- Nguồn commit: `3ba2baa9f070fc6f8da2217ab638b8208c540056`, thời điểm commit 2026-12-16T20:25:12Z, thông điệp Updated 2026-12-16.
- Blob SHA CSV: `5073e2e414fd3199158dff865c9dc3c17892d45e`; kích thước 683,108 byte.
- Dữ liệu: 7,646 kỳ, 2005-10-01 đến 2026-12-16; 28 cột; 26 vị trí G1–G7, bỏ giải ĐB cho phân tích cụm.
- 0 ngày trùng; 24 khoảng trống lịch; tất cả dòng được giữ đều có đủ 26 số nguyên trong [00,99]. Không nội suy.
- Repository Loto main trước khi ghi kết quả: `4b30f3b63503346d32040225132ea5dac3809862`.
- Đã đọc MODEL_CORE_PRINCIPLES.md và hai giao thức preregistration: `cluster-dispersion-plus4-preregistered.md`, `convergence-divergence-dynamics-preregistered.md`.

## 2. Sáu phân tích thực thi

### A. Baseline tần suất nhiều cửa sổ
Đếm 26 vị trí G1–G7 trên từng kỳ; cửa sổ kết thúc ở 2026-12-16. Đây là tần suất thực nghiệm, không phải xác suất dự báo.
- 30 kỳ: top 5 = 04(15), 19(15), 92(15), 08(13), 29(13).
- 60 kỳ: 04(27), 24(25), 32(25), 97(25), 14(24).
- 120 kỳ: 04(46), 34(46), 24(43), 32(42), 48(42).
- 365 kỳ: 52(126), 91(120), 14(118), 92(118), 17(112).
- 730 kỳ: 91(237), 92(219), 14(215), 75(214), 09(212).
- 1,825 kỳ: 92(546), 32(523), 91(523), 62(518), 10(514).
- Toàn bộ: 62(2,123), 52(2,081), 38(2,071), 92(2,063), 59(2,058).
Kết luận: thứ hạng phụ thuộc cửa sổ; không dùng các top tần suất này làm xác suất trúng hoặc thay bộ dự đoán.

### B. Tái lập hai tâm và động học
- Fit hai đoạn liên tiếp trên vòng 00–99, tối thiểu SSE, mỗi đoạn ít nhất 2 quan sát; tâm được ghép nhãn giữa kỳ bằng tổng khoảng cách vòng tròn nhỏ nhất.
- Tâm cuối: 92.8462 và 35.3846; khoảng cách tâm trung bình 730 kỳ: 45.3092; min 32.6303; max 50.
- ACF của ΔS lag 1 tính lại: −0.5032; lag 2–10 đều gần 0 (từ −0.0108 đến +0.0111). Giá trị lag 1 khác báo cáo phiên trước (−0.523); con số trong báo cáo này là phép tính mới trên CSV blob nêu trên.
- Tương quan dịch chuyển có dấu giữa hai tâm: r=0.85745 trên 7,645 cặp chuyển tiếp; cùng chiều 87.25%.
Kết luận: hai chuỗi tâm chuyển động đồng thời mạnh trong cùng kỳ; đây mới là cấu trúc động học mô tả, không phải dự báo kết quả xổ số.

### C. Circular-shift null cho tương quan chuyển động
- Hoán vị pha: dịch vòng một chuỗi dịch chuyển theo offset khác 0; giữ nguyên phân phối biên và thứ tự nội tại từng chuỗi.
- 2,000 lần, seed 121217; r quan sát 0.85745; khoảng 95% null xấp xỉ [−0.02387, 0.02161]; p Monte Carlo hai phía = 0.00050.
Kết luận: sự đồng bộ cùng kỳ vượt null dịch pha; không kiểm định khả năng dự báo số trúng.

### D. Block permutation cho tương quan chuyển động
- Xáo trộn thứ tự các block liên tiếp của chuỗi dịch chuyển tâm 2, giữ thứ tự bên trong block; so với chuỗi tâm 1.
- Block 7/14/30; mỗi cấu hình 500 lần; p Monte Carlo hai phía xấp xỉ 0.001996 ở cả ba cấu hình; khoảng 95% null lần lượt gần [−0.0213,0.0226], [−0.0230,0.0268], [−0.0210,0.0231].
Kết luận: sự đồng bộ cùng kỳ bền với ba kích thước block được thử. Tuy nhiên đây là kiểm định alignment của hai chuỗi đặc trưng do cùng phép phân cụm sinh ra; chưa phải bằng chứng cải thiện dự báo.

### E. Walk-forward temporal holdout dự báo dịch chuyển tâm sang t+2
- Holdout đích: 2017-01-01 đến 2026-12-16; 3,575 kỳ đích. Tại mỗi anchor, lấy dịch chuyển tâm t→t+1, ngoại suy một lần để dự báo hai tâm ở t+2; bán kính bao phủ 5; so với tâm đứng yên tại t+1 và kỳ vọng đều theo độ phủ thực tế.
- Trung bình số vị trí G1–G7 nằm trong vùng hai tâm dự báo: 5.151/kỳ.
- Tâm đứng yên: 5.238/kỳ.
- Mốc đều theo độ phủ: 5.207/kỳ.
- Chênh lệch dự báo chuyển động − tâm đứng yên: −0.0867 hits/kỳ; tốt hơn 1,463 ngày, kém hơn 1,561 ngày, hòa 551 ngày.
- Circular moving-block bootstrap 30 kỳ, 5,000 lần, seed 20261217: CI 95% cho chênh lệch [−0.1885, +0.0134], chứa 0.
Kết luận: không có cải thiện holdout; điểm ước lượng còn thấp hơn baseline tâm đứng yên. Không tích hợp.

### F. Prospective +4
- Giao thức khóa ngày 2026-12-09 yêu cầu 500 anchor đủ điều kiện: 200 calibration + 300 confirmation; không kiểm tra confirmation sớm.
- Tính đến dữ liệu kết thúc 2026-12-16 chỉ có 3 anchor sau ranh giới có outcome +4: 2026-12-10→14, 2026-12-11→15, 2026-12-12→16.
- Còn thiếu 497 anchor; không mở phân tích calibration/confirmation, không ước lượng p-value hay Brier/log loss prospective.
Kết luận: bị chặn theo đúng preregistration.

## 3. Trạng thái 100 vòng
- Phiên trước có 19 mục được tính hoàn thành theo cách đếm bảo thủ; 6 phân tích thực thi bổ sung trong phiên này, tổng tạm tính 25/100 mục có phép đo thực tế.
- Không đánh dấu hoàn thành các mục chỉ mới có số liệu mô tả chung hoặc chưa chạy phép thử riêng.
- Các phần vẫn bị chặn/chưa hoàn tất: kiểm tra độc lập nguồn kết quả mới nhất; các phân tầng prize/position/day-of-week có kiểm soát cỡ mẫu; null IID và null bảo toàn tần suất biên; null bảo toàn vector/block chuỗi đầy đủ; bootstrap đúng estimand cho các phân tầng và chuyển cụm; hiệu chỉnh Holm toàn bộ họ giả thuyết; prospective +4 và calibration.
- Circular shift và block permutation ở trên chỉ áp dụng cho tương quan chuyển động hai tâm, không thay thế các null chuyên biệt cho membership switch, dispersion hoặc outcome hit.

## 4. Quyết định mô hình
- Không cập nhật dự đoán. Giữ nguyên trọng số 40/25/20/15 và logic hiện hành.
- Không thay đổi danh sách ứng viên, ngưỡng hoặc số lượng ứng viên.
- Lý do: tín hiệu tương quan tâm không cải thiện dự báo holdout; CI chứa 0; prospective +4 mới có 3/500 anchor.
- Không sửa index.html, CSS, giao diện/web hoặc production.

## 5. Tái lập
- Script tái lập đã lưu: `research/continuation-audit-2026-12-17.js`.
- Chạy cục bộ: `node research/continuation-audit-2026-12-17.js path/to/xsmb-2-digits.csv`.
- Các phép tính trong phiên được thực thi trực tiếp bằng JavaScript trên nội dung CSV lấy từ nguồn GitHub; script vừa lưu là bản đóng gói để chạy lại bằng Node, chưa tuyên bố đã chạy Node CLI nguyên trạng trong phiên này.
