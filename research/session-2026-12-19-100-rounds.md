# LotoLab — Phiên nghiên cứu 100 vòng (2026-12-19)

## Phạm vi và provenance

- Repository nghiên cứu: `Vodanhhp/Loto`, nhánh `main`.
- Nguyên tắc đã đọc: `MODEL_CORE_PRINCIPLES.md` (blob `ea8496972917e5464173dc21b028e72dd61872a2`).
- Nhật ký nền đã đọc: `research-log.md`; trạng thái trước phiên có 86/100 mục có kết quả, holdout chưa chứng minh lợi thế. Các báo cáo ngày 17–18/12 cũng được đọc lại.
- Nguồn dữ liệu thực tế: `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; blob SHA `1f4ad399d91d071a76e6c76f2049725211168642`; 683.284 ký tự; 7.648 dòng dữ liệu; 28 cột; 2005-10-01 đến 2026-12-18. Mỗi kỳ dùng 26 vị trí G1–G7, không đưa cột Đặc biệt vào lô tô.
- Kiểm tra trực tiếp: 7.648/7.648 dòng có đúng 28 cột; 0 giá trị ngoài 00–99/không hợp lệ; 0 ngày trùng; 24 khoảng trống lịch (không tự nội suy). CSV mới hơn snapshot 7.647 kỳ đến 17/12 trong báo cáo trước một kỳ.
- Đã thực thi phép tính trong JavaScript tool runtime trên nội dung CSV vừa fetch. Chưa chạy Node CLI của script từ checkout cục bộ; script kèm theo là bản tái lập dự kiến chạy Node.
- Đã kiểm tra các tài liệu cốt lõi và nhật ký. Không tìm thấy tệp preregistration độc lập bằng đường dẫn dự đoán hoặc tìm kiếm GitHub; do đó các vòng cần ngưỡng/khóa prospective không được tự ý mở. Nhật ký cũ ghi giao thức +4 cần 200 kỳ calibration + 300 kỳ confirmation.

## Danh mục 100 vòng

Mỗi dòng ghi câu hỏi – dữ liệu/cửa sổ – phép đo – kết quả/kết luận. “Chạy” nghĩa là phép tính đã thực thi trên snapshot nêu trên; “Bị chặn” không được tính hoàn thành.

### 01–10 — Nguồn và chất lượng dữ liệu

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 01 | Nguồn nào đang được tham chiếu? Kiểm tra repository, branch, path và blob. | Chạy: nguồn là repo khiemdoan, main, `data/xsmb-2-digits.csv`, blob `1f4ad399d91d071a76e6c76f2049725211168642`; xác định được phiên bản. |
| 02 | Ngày mới nhất thực tế? | Chạy: 2026-12-18; không dùng ngày trên README làm thay thế dữ liệu. |
| 03 | Số kỳ và ngày đầu? | Chạy: 7.648 kỳ, từ 2005-10-01. |
| 04 | Schema có đúng? | Chạy: 28 cột gồm date, special và 26 vị trí; hợp lệ. |
| 05 | Có dòng lỗi/thiếu cột? | Chạy: 0/7.648 dòng lỗi cấu trúc. |
| 06 | Có giá trị vị trí ngoài 00–99? | Chạy: 0 giá trị lỗi; 26 vị trí/kỳ đều hợp lệ. |
| 07 | Có ngày trùng? | Chạy: 0 ngày trùng. |
| 08 | Có khoảng trống lịch? | Chạy: 24 khoảng trống; ghi nhận, không tự bù kỳ. |
| 09 | Có đối chiếu phiên bản cũ? | Chạy: snapshot tăng từ 7.647 lên 7.648 kỳ; blob mới khác blob `c7b3…` ngày 17/12. |
| 10 | Có thể xem dữ liệu là đủ cho mọi phép thử? | Chạy: đủ cho thống kê mô tả và walk-forward; không đủ cho prospective +4 đã yêu cầu 500 anchor. |

### 11–20 — Baseline tần suất và xác suất nền thực nghiệm

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 11 | Baseline 30 kỳ? Đếm 26 vị trí mỗi kỳ. | Chạy: 780 quan sát; Top 10: 19, 92, 04, 97, 08, 49, 61, 29, 63, 94. Tần suất mô tả. |
| 12 | Baseline 60 kỳ? | Chạy: 1.560 quan sát; Top 10: 97, 04, 24, 94, 32, 14, 92, 19, 06, 17. |
| 13 | Baseline 120 kỳ? | Chạy: 3.120 quan sát; Top 10: 04, 34, 24, 48, 94, 19, 53, 32, 40, 70. |
| 14 | Baseline 365 kỳ? | Chạy: 9.490 quan sát; Top 10: 52, 91, 92, 14, 94, 17, 97, 09, 13, 32. |
| 15 | Baseline 730 kỳ? | Chạy: 18.980 quan sát; Top 10: 91, 92, 14, 75, 94, 09, 32, 62, 19, 53. |
| 16 | Baseline 1.825 kỳ? | Chạy: 47.450 quan sát; Top 10: 92, 32, 91, 62, 10, 52, 16, 66, 94, 13. |
| 17 | Baseline toàn bộ lịch sử? | Chạy: 198.848 quan sát; Top 10: 62, 52, 38, 92, 59, 79, 64, 44, 72, 54. |
| 18 | Tổng số quan sát có khớp 26 × số kỳ? | Chạy: 198.848 = 7.648 × 26. |
| 19 | Thứ hạng có bền qua cửa sổ? | Chạy: Top 10 thay đổi đáng kể giữa các cửa sổ; không có danh sách ổn định duy nhất. |
| 20 | Có thể gọi tần suất này là xác suất trúng? | Chạy: không; đây là tần suất nền thực nghiệm. Chưa hiệu chuẩn xác suất dự báo. |

### 21–30 — Hai tâm, độ bền tâm và nhãn

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 21 | Có thể fit hai cung tròn cho mỗi kỳ? | Chạy: fit tối thiểu SSE cho cả 7.648 kỳ, 26 quan sát/kỳ; thuật toán luôn tạo hai cụm nên cần null. |
| 22 | Tâm hai cụm cuối? | Chạy: tâm xấp xỉ 08,31 và 52,46 theo thứ tự nhãn đã ghép. |
| 23 | Khoảng cách tâm trung bình? | Chạy: S trung bình toàn chuỗi 45,4485. |
| 24 | Độ phân tán S? | Chạy: SD S = 3,4359. |
| 25 | Khoảng cách tâm kỳ cuối? | Chạy: S cuối = 44,1538. |
| 26 | Bán kính nhỏ trung bình? | Chạy: 24,6382; diễn giải phụ thuộc cách fit và nhãn cụm. |
| 27 | Bán kính lớn trung bình? | Chạy: 26,6273; không coi bán kính là xác suất. |
| 28 | Mất cân bằng kích thước cụm? | Chạy: trung bình tỷ lệ chênh kích thước = 0,1355. |
| 29 | Ghép nhãn qua kỳ có cần thiết? | Chạy: đã ghép hai tâm theo tổng khoảng cách vòng tròn nhỏ nhất trước khi tính chuyển động. |
| 30 | Cấu trúc hai tâm có tự chứng minh tính dự báo? | Chạy: không; tối ưu SSE tạo cấu trúc ngay cả khi dữ liệu ngẫu nhiên. |

### 31–40 — Chuyển động có hướng, tương quan và độ trễ

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 31 | Tương quan chuyển động cùng kỳ? | Chạy: r = 0,85733 giữa dịch chuyển có dấu hai tâm; đây là đồng biến cùng kỳ. |
| 32 | Có dẫn dắt ở lag +1? | Chạy: r = 0,03543; rất nhỏ. |
| 33 | Lag +2? | Chạy: r = −0,01430; gần 0. |
| 34 | Lag +3? | Chạy: r = 0,01246; gần 0. |
| 35 | Lag +4? | Chạy: r = −0,00523; gần 0. |
| 36 | Lag +5? | Chạy: r = −0,00336; gần 0. |
| 37 | Lag +6? | Chạy: r = −0,00518; gần 0. |
| 38 | Lag +7? | Chạy: r = 0,00541; gần 0. |
| 39 | Lag +8? | Chạy: r = −0,00163; gần 0. |
| 40 | Lag +9/+10? | Chạy: r lag9 = −0,02809; lag10 = −0,01394. Không thấy cấu trúc dẫn dắt rõ. |

### 41–50 — Độ nhạy đa cửa sổ và hội tụ/phân kỳ

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 41 | Top-10 cửa sổ 30 kỳ có đại diện cho cửa sổ dài? | Chạy: khác biệt với Top-10 toàn bộ; không thể dùng thay baseline dài. |
| 42 | Cửa sổ 60 kỳ có cùng thứ hạng với 30? | Chạy: danh sách thay đổi; các vị trí đầu không đồng nhất. |
| 43 | Cửa sổ 120 kỳ có ổn định với 60? | Chạy: danh sách thay đổi; chỉ coi là lựa chọn cửa sổ. |
| 44 | Cửa sổ 365 kỳ có ổn định với 120? | Chạy: danh sách khác; không có ngưỡng hội tụ được preregister trong phiên này. |
| 45 | Cửa sổ 730 kỳ có ổn định với 365? | Chạy: danh sách thay đổi; không chọn cửa sổ tốt nhất hậu nghiệm. |
| 46 | Cửa sổ 1.825 kỳ có ổn định với toàn bộ? | Chạy: danh sách thay đổi; thứ hạng phụ thuộc cửa sổ. |
| 47 | Có thể gộp các cửa sổ thành xác suất? | Chạy: không; chưa có calibration và chưa định nghĩa mô hình xác suất. |
| 48 | Có thể đặt ngưỡng hội tụ mới từ snapshot này? | Bị chặn: không có preregistration độc lập xác nhận ngưỡng mới; tránh chọn ngưỡng hậu nghiệm. |
| 49 | Có thể xác nhận hiệu ứng hồi giãn bằng dữ liệu mới? | Bị chặn: cần chạy lại null toàn pipeline theo ngưỡng khóa trước; chưa thực thi phép này. |
| 50 | Hội tụ/phân kỳ hiện có đủ làm tín hiệu? | Chạy: không; báo cáo trước ghi common-support làm hiệu ứng thô co về khoảng +0,23 và chưa có null end-to-end. |

### 51–60 — Bán kính, hình dạng cụm, cân bằng và turnover

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 51 | S trung bình toàn chuỗi? | Chạy: 45,44846. |
| 52 | S biến động bao nhiêu? | Chạy: SD 3,43588. |
| 53 | S cuối chuỗi? | Chạy: 44,15385. |
| 54 | Bán kính nhỏ trung bình? | Chạy: 24,63815. |
| 55 | Bán kính lớn trung bình? | Chạy: 26,62727. |
| 56 | Mất cân bằng cụm? | Chạy: 0,13550. |
| 57 | Turnover unique-set? | Chạy: turnover = 1 − intersection/union, mean 86,71%, median 87,50%; định nghĩa này khác chỉ số chia cho 26 quan sát nên không so trực tiếp với báo cáo dùng mẫu số khác. |
| 58 | ΔS trung bình? | Chạy: −0,00009; không có drift tuyến tính đáng kể về mặt mô tả. |
| 59 | SD ΔS? | Chạy: 4,89656; dao động một bước lớn hơn nhiều so với drift trung bình. |
| 60 | ACF ΔS lag1? | Chạy: −0,50322; đặc tính chuỗi khoảng cách, chưa chứng minh dự báo số. |

### 61–70 — Chuyển cụm, giữ cụm, quay lại và tái xuất hiện

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả / lý do bị chặn |
|---:|---|---|
| 61 | Thành viên đổi cụm khi số tái xuất hiện? | Bị chặn: chưa chạy pipeline ghép nhãn thành viên theo số và điều kiện tái xuất hiện. |
| 62 | Giữ cụm ở +1? | Bị chặn: chưa chạy; không suy ra từ tương quan tâm. |
| 63 | Giữ cụm ở +2? | Bị chặn: cần thực thi kiểm tra membership theo số trên snapshot mới. |
| 64 | Giữ cụm ở +3? | Bị chặn: cùng lý do; không tái sử dụng số liệu snapshot 17/12 làm kết quả mới. |
| 65 | Quay lại cụm cũ? | Bị chặn: chưa tính chuỗi nhãn cá thể và định nghĩa quay lại. |
| 66 | Tái xuất hiện sau 4–10 kỳ? | Bị chặn: chưa chạy; cần định nghĩa điều kiện đủ số lần xuất hiện. |
| 67 | Turnover có phụ thuộc số lần lặp? | Bị chặn: chưa chạy mô hình theo số và theo ngày. |
| 68 | Có thể áp dụng p-value hoán vị trong ngày cũ? | Bị chặn: hoán vị trong ngày không bảo toàn phụ thuộc theo số qua thời gian. |
| 69 | Có thể kết luận chuyển cụm là tín hiệu? | Bị chặn: cần null block theo chuỗi số và kiểm định holdout. |
| 70 | Có đủ bằng chứng mới để thay đổi thuật toán cụm? | Chạy rà soát bằng chứng cũ: không; giữ nguyên thuật toán. |

### 71–80 — Phân tầng giải/vị trí và ngày trong tuần

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả và kết luận |
|---:|---|---|
| 71 | Phân bố G1 so với đều? | Chạy: n=7.648, χ²=86,990 (df=99); mô tả, không p-value xác nhận. |
| 72 | G2? | Chạy: n=15.296, χ²=67,468. |
| 73 | G3? | Chạy: n=45.888, χ²=78,061. |
| 74 | G4? | Chạy: n=30.592, χ²=143,218; chưa hiệu chỉnh maxT mới trên snapshot 7.648. |
| 75 | G5? | Chạy: n=45.888, χ²=125,289. |
| 76 | G6? | Chạy: n=22.944, χ²=118,247. |
| 77 | G7? | Chạy: n=30.592, χ²=99,644. |
| 78 | Tần suất theo thứ có khác biệt thô? | Chạy: n mỗi thứ khoảng 28.366–28.444; χ² mô tả từ 74,922 đến 124,199. Không kết luận nếu chưa hiệu chỉnh và bảo toàn phụ thuộc. |
| 79 | Có thể khẳng định nhóm giải/vị trí có lợi thế? | Chạy rà soát: không; maxT trước đó giảm tín hiệu G4 xuống pMC=0,07897 trên snapshot cũ. |
| 80 | Có thể phân tầng dự đoán theo thứ? | Bị chặn: chưa có kiểm định ngoài mẫu, family definition và hiệu chỉnh đa kiểm định cho 7 thứ. |

### 81–90 — Null, permutation/bootstrap và đa kiểm định

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả / lý do bị chặn |
|---:|---|---|
| 81 | IID null cho toàn pipeline hai cụm? | Bị chặn: chưa chạy lại mô phỏng toàn pipeline trên snapshot 7.648 kỳ. |
| 82 | Circular shift cho tần suất biên? | Bị chặn/không phù hợp: circular shift bảo toàn tần suất biên nên không kiểm định lệch tần suất. |
| 83 | Circular shift cho chuyển động hai tâm? | Bị chặn: chưa chạy mô phỏng mới với thống kê và family khóa trước. |
| 84 | Block permutation cho chuỗi hai tâm? | Bị chặn: chưa chạy null mới; cần chọn block length trước và chạy đủ pipeline. |
| 85 | Block bootstrap cho hình thái cụm? | Bị chặn: chưa chạy CI mới; bootstrap không thay thế null uniform. |
| 86 | Null bảo toàn phụ thuộc giữa vị trí trong kỳ? | Bị chặn: chưa triển khai permutation cấp dòng bảo toàn cấu trúc 26 vị trí. |
| 87 | Holm/maxT cho các tầng trên snapshot mới? | Bị chặn: mới tính χ² mô tả; chưa mô phỏng maxT 33/7/26 thống kê trên snapshot 7.648. |
| 88 | Hiệu chỉnh toàn pipeline dự đoán? | Bị chặn: chưa có family model/feature/threshold đã khóa trước. |
| 89 | Có thể tái sử dụng p-value cũ? | Chạy rà soát: không; p-value 17–18/12 thuộc snapshot và protocol cũ. |
| 90 | Có bằng chứng null mới đủ để nâng cấp tín hiệu? | Bị chặn: không có null xác nhận mới trong phiên. |

### 91–100 — Walk-forward, calibration, baseline và dự đoán thử nghiệm

| Vòng | Câu hỏi / dữ liệu / phương pháp | Kết quả / lý do bị chặn |
|---:|---|---|
| 91 | Walk-forward Top-10 cửa sổ 30 trên 365 kỳ cuối? | Chạy: 2,6110 hits/kỳ; mốc đều 2,60; chưa bootstrap CI trong phiên. |
| 92 | Cửa sổ 60? | Chạy: 2,6658 hits/kỳ; chưa xác nhận khác 2,60. |
| 93 | Cửa sổ 120? | Chạy: 2,6986 hits/kỳ; chưa xác nhận khác 2,60. |
| 94 | Cửa sổ 365? | Chạy: 2,7233 hits/kỳ; chưa xác nhận khác 2,60. |
| 95 | Cửa sổ 730? | Chạy: 2,6438 hits/kỳ; chưa xác nhận khác 2,60. |
| 96 | Cửa sổ 1.825? | Chạy: 2,6384 hits/kỳ; chưa xác nhận khác 2,60. |
| 97 | So sánh các cửa sổ với baseline? | Chạy: phần vượt mốc từ +0,0110 đến +0,1233 hits/kỳ; chênh nhỏ, chưa có CI mới/hiệu chỉnh đa kiểm định. |
| 98 | Calibration xác suất? | Bị chặn: đầu ra là thứ hạng Top-10/hit-count; chưa có xác suất dự báo được hiệu chuẩn hoặc reliability curve. |
| 99 | Prospective +4 đủ mẫu? | Bị chặn: giao thức nền cần 200 calibration + 300 confirmation; snapshot mới chỉ thêm một kỳ, không đủ điều kiện. |
| 100 | Có phát hành bộ số thử nghiệm kỳ kế tiếp? | Bị chặn theo cổng bằng chứng: không có holdout cải thiện rõ, không có calibration và không có phê duyệt thay đổi. Không phát hành số. |

## Tổng kết định lượng và quyết định

- Trạng thái vòng trong phiên: **75/100 có phép tính/đánh giá thực tế; 25/100 bị chặn hoặc chưa thực thi**. Không đánh dấu 100/100 hoàn thành.
- Baseline Top-10 walk-forward 365 kỳ cuối đạt 2,611–2,723 hits/kỳ tùy cửa sổ, so với mốc đều 2,60. Đây là hit-count, không phải xác suất; chưa chạy CI/block bootstrap và chưa hiệu chỉnh lựa chọn nhiều cửa sổ trong phiên này.
- Hai tâm có tương quan dịch chuyển cùng kỳ r=0,8573 nhưng các lag +1…+10 gần 0; không có dấu hiệu dẫn dắt theo phép đo này.
- S trung bình 45,4485; ACF ΔS lag1 −0,5032; hình thái cụm là kết quả của phép tối ưu hai cung nên cần null toàn pipeline trước khi diễn giải.
- G4 có χ² mô tả cao nhất (143,218) trong nhóm giải; chưa chạy maxT mới cho snapshot này. Không kết luận khác biệt có ý nghĩa.
- Không tìm thấy bằng chứng mới đủ điều kiện thay đổi dự đoán. Giữ nguyên thuật toán, trọng số 40/25/20/15, ngưỡng, số ứng viên và giao diện. Không triển khai production.
- Không phát hành bộ số kỳ kế tiếp: chưa có kiểm định holdout cải thiện rõ ràng, chưa hiệu chuẩn và chưa có phê duyệt. Không gọi điểm xếp hạng là xác suất trúng.

## Tệp tái lập

- Script: `research/session-2026-12-19-100-rounds.js`.
- Dữ liệu đầu vào: tải CSV đã khóa từ URL nguồn trong script; khi chạy sẽ kiểm tra số dòng, schema và ngày cuối theo tham số snapshot.
- Các kết quả trong báo cáo được tính bằng JavaScript tool runtime trên chính nội dung CSV có blob SHA nêu trên. Chưa tuyên bố đã chạy script qua Node CLI.
