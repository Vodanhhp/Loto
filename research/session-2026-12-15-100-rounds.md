# LotoLab — Phiên nghiên cứu 100 vòng ngày 15/12/2026

**Trạng thái:** Đang thực hiện — 30/100 vòng đã chạy và có kết quả; 70 vòng còn lại chưa chạy. Không đánh dấu hoàn tất.

## Nguồn dữ liệu và audit
- CSV: https://github.com/khiemdoan/vietnam-lottery-xsmb-analysis/blob/main/data/xsmb-2-digits.csv
- Commit dữ liệu: `be0cb4da49c0d86ac09799705f46f27c73e4ee67`.
- 7.644 kỳ, 2005-10-01 đến 2026-12-14; schema 28 cột đúng; 0 dòng sai, 0 ngày trùng; 24 khoảng cách ngày lịch >1 (ngày nghỉ/không có kỳ).
- Mỗi kỳ dùng 26 số G1–G7; ĐB tách riêng.

## Danh sách 30 vòng đã thực hiện
1. Audit schema, số 00–99, ngày và trùng lặp.
2. Tần suất 30 kỳ.
3. Tần suất 60 kỳ.
4. Tần suất 120 kỳ.
5. Tần suất 365 kỳ.
6. Tần suất 730 kỳ.
7. Tần suất 1.825 kỳ.
8. Tần suất toàn lịch sử.
9. Fit hai tâm tròn 365 kỳ.
10. Dịch chuyển tâm và thay đổi khoảng cách 365 kỳ.
11–17. Chi-square mô tả tần suất trên 7 cửa sổ (không diễn giải iid p-value).
18. Overlap top-10 giữa 30/365 và 365/toàn lịch sử.
19. Spearman thứ hạng tần suất giữa các cửa sổ.
20. Walk-forward top-10 trên 365 kỳ mới nhất, thử 6 cửa sổ.
21. Khoảng cách hai tâm và phân vị.
22. Phân bố min/mean/max khoảng cách hai tâm.
23. Độ rộng RMS hai cụm.
24. Cân bằng kích thước hai cụm.
25. Trung bình dịch chuyển có dấu và tuyệt đối.
26. Tương quan dịch chuyển giữa hai tâm.
27. Tự tương quan thay đổi khoảng cách ở nhiều độ trễ.
28. Turnover thành viên cụm qua hai kỳ.
29. Jaccard của cụm 1 qua hai kỳ.
30. Tỷ lệ kỳ hội tụ/phân kỳ và xu hướng khoảng cách.

## Kết quả then chốt
- Top-10 tần suất 365 kỳ: **52, 91, 14, 92, 17, 94, 13, 34, 09, 32**.
- Top-10 toàn lịch sử: **62, 52, 38, 92, 59, 79, 44, 64, 72, 54**.
- Top-10 30 kỳ vs 365 kỳ chỉ trùng 2 số; 365 kỳ vs toàn lịch sử trùng 2 số.
- Walk-forward top-10 365 kỳ (2025-12-11–2026-12-14): 365-window đạt 2,732 hit/kỳ so với mốc đều 2,60. Chênh +0,132; moving-block bootstrap 30 kỳ, 10.000 lần: CI 95% [-0,049; +0,312], P(chênh ≤ 0)=0,0792. Chưa đủ chứng minh lợi thế.
- Hai tâm kỳ mới nhất: **28,33 / 84,18**, khoảng cách **44,15**. Trên 365 kỳ, khoảng cách trung bình 45,39; 187 kỳ hội tụ, 177 kỳ phân kỳ; turnover trung bình 20,51%; Jaccard cụm 1 trung bình 0,102.
- Tương quan dịch chuyển hai tâm 0,860; đây là mô tả, chưa được đối chiếu bằng block-null toàn pipeline.

## Quyết định
Không cập nhật thuật toán, trọng số, giao diện hay số dự đoán. Không coi điểm xếp hạng là xác suất đã hiệu chuẩn. Các kết quả trên là khám phá mô tả; các vòng 31–100 cần kiểm định null bảo toàn phụ thuộc, hiệu chỉnh đa kiểm định và holdout.
