# LotoLab — cập nhật kết quả tiến cứu 24/12/2026

## Phạm vi
Đây là cập nhật một kỳ cho các giao thức đã khóa trước ngày 22/12/2026. Không chạy lại đủ 100 vòng trong phiên này và không tăng tally 100 vòng. Tệp chuẩn `data/xsmb-2-digits.csv` trên main vẫn kết thúc ở 23/12/2026 (7.656 kỳ); không tự chèn kết quả web vào CSV chuẩn.

## Xác minh kết quả mục tiêu
Hai nguồn độc lập hiển thị cùng bảng 27 giải ngày 24/12/2026:
- Tradeline, cập nhật 18:35 ngày 24/12: ĐB 45156; các giải còn lại khớp.
- Dongqiudi, kết quả XSMB 24/12: cùng bảng ĐB 45156 và 26 vị trí G1–G7.
Hai nguồn cho cùng tập 27 số cuối; bộ số khác nhau trong 27 kết quả có 26 số. Bản ghi này chỉ dùng để chấm outcome tiến cứu; chưa cập nhật dữ liệu huấn luyện/CSV chuẩn.

## Sổ hội tụ–phân kỳ (quy tắc khóa trước)
- Nguồn: kỳ 23/12; tính hai tâm bằng cùng thuật toán trong `research/convergence-prospective-tracker.js`; ghép nhãn với kỳ trước bằng tổng khoảng cách vòng tròn tối thiểu.
- Tâm kỳ 23/12: [95, 47], khoảng cách S = 48; so với kỳ 20/12 (S=44), ΔS3 = +4. Ngưỡng div khóa trước là ΔS3 ≥ +3.
- Trạng thái: `div`; Top-10 gần hai tâm: 47, 95, 46, 48, 94, 96, 45, 49, 93, 97.
- Kết quả 24/12: trúng 4 số khác nhau: 47, 94, 45, 93.
- Sổ có 2 target sau cutoff, trong đó chỉ 1 kỳ thuộc trạng thái div. Với n=1, trung bình 4, chênh +1,6234 so mốc 2,3766; CI chưa tính (không đủ mẫu). Đây không phải bằng chứng hiệu quả; 1/300 kỳ mục tiêu div.

## Sổ lag-10 (quy tắc khóa trước)
- Nguồn: kỳ 14/12; lấy 10 số khác nhau theo thứ tự xuất hiện trong 27 kết quả: 37, 74, 24, 61, 18, 69, 41, 19, 09, 25.
- Kết quả 24/12: trúng 3 số: 74, 18, 25.
- Sổ có 2/300 kỳ; trung bình 2,5, chênh +0,1234 so mốc 2,3766; CI95% xấp xỉ [−0,8566; +1,1034] theo SE độc lập đơn giản. Cỡ mẫu quá nhỏ; không có kết luận.

## Tiến độ 100 vòng và quyết định
- Master ledger hiện có: 85 đã chạy/đánh giá lịch sử, 14 bị chặn, 1 không áp dụng; không tăng tally vì cập nhật một outcome không phải chạy thêm một vòng trong 100 phép thử.
- 14 vòng bị chặn: 24–25, 27–30, 47–50, 80, 98–100. Vòng 62 không áp dụng.
- Không có p-value mới, không hiệu chỉnh đa kiểm định mới, không phát hành dự đoán mới.
- Giữ nguyên trọng số 40/25/20/15, EGM shadow 15%, thuật toán, UI, Supabase và production.
- Dữ liệu nguồn upstream hiện được kiểm tra vẫn dừng ở 23/12; cần nguồn CSV cập nhật và đối chiếu chính thức trước khi chạy lại toàn bộ 100 vòng.
