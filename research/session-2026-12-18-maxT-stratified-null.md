# LotoLab — Đối chứng đa kiểm định phân tầng (2026-12-18)

## Snapshot nguồn
- Repository nguồn: `khiemdoan/vietnam-lottery-xsmb-analysis`, `main`, tệp `data/xsmb-2-digits.csv`.
- Git blob SHA: `c7b3a4f3046c5465cc56e07b243760e7f7b8c914`; 683.195 ký tự; 7.647 kỳ, 2005-10-01 đến 2026-12-17; 28 cột (date, special, 26 vị trí G1–G7).
- Snapshot mới hơn lần phân tích trước một kỳ. Các số ở báo cáo 17/12 (7.646 kỳ) không được âm thầm gộp với snapshot này.

## Vòng 79 — thực thi
**Câu hỏi:** khi xét đồng thời 7 nhóm giải và 26 vị trí, thống kê Pearson lớn nhất có còn bất thường sau hiệu chỉnh family-wise không?

**Dữ liệu/phương pháp:** 7.647 kỳ; 7 nhóm giải gộp các vị trí tương ứng và 26 vị trí riêng; Pearson χ² df=99. Mô phỏng 3.000 bộ 33 thống kê null độc lập theo xấp xỉ χ²(99), seed 20261218; dùng phân bố của maximum để hiệu chỉnh family-wise (maxT).

**Kết quả:** G4 có χ²=143,091 (lớn nhất trong 33 thống kê). MaxT null Q95=145,744; Q99=154,386. 236/3.000 maximum null ≥ quan sát; p Monte Carlo=(236+1)/(3000+1)=0,07897.

**Kết luận:** dấu hiệu G4 không đạt ngưỡng 0,05 khi hiệu chỉnh đồng thời 33 phép thử. Đây là xấp xỉ maxT, không phải permutation cấp dòng; giả định độc lập giữa 33 thống kê không phản ánh phụ thuộc giữa vị trí cùng kỳ. Không có cơ sở chọn riêng G4 làm tín hiệu dự đoán.

## Vòng 80–88 — chưa hoàn thành
Các phép circular shift trên tổng tần suất không hợp lệ để kiểm định phân bố biên: hoán vị thứ tự ngày không đổi số lần xuất hiện mỗi số, nên thống kê Pearson bất biến. Block bootstrap có thể ước lượng bất định cho một thống kê chuỗi đã định nghĩa, nhưng không tự tạo ra null uniform; hiện chưa có preregistration khóa trước một thống kê thời gian phù hợp cho nhóm này. Không ghi p-value/CI cho các vòng này. Chưa chạy thêm phép thử mới chỉ để lấp số vòng.

| Vòng | Trạng thái |
|---:|---|
| 79 | Đã chạy maxT screening 33 thống kê |
| 80 | Bị chặn: position-only maxT cần mô phỏng riêng/định nghĩa family trước |
| 81 | Bị chặn: tier-only maxT cần mô phỏng riêng/định nghĩa family trước |
| 82 | Bị chặn: circular shift bất biến với thống kê tần suất biên |
| 83 | Bị chặn: block permutation cần thống kê chuỗi đã khóa |
| 84 | Bị chặn: block bootstrap không phải null kiểm định phân bố đều |
| 85 | Bị chặn: chưa có thống kê temporal đã preregister |
| 86 | Bị chặn: chưa có hiệu chỉnh end-to-end cho pipeline dự đoán |
| 87 | Bị chặn: null bảo toàn phụ thuộc theo vị trí chưa được triển khai |
| 88 | Bị chặn: chưa có mã/định nghĩa kiểm định bổ sung hợp lệ; không suy diễn |

## Quyết định
- Không thay đổi thuật toán, trọng số 40/25/20/15 hoặc giao diện/production.
- Không phát hành bộ số thử nghiệm: điểm hiện tại chưa hiệu chuẩn thành xác suất và không có lợi thế holdout đã xác nhận.
- Mã tái lập: `research/maxT-stratified-null-2026-12-18.js`. Chạy: `node research/maxT-stratified-null-2026-12-18.js path/to/xsmb-2-digits.csv`.
