# LotoLab — Số rơi theo mốc kỳ cố định (lag k) và yếu tố âm lịch (24/12/2026)

**Trạng thái:** nghiên cứu khám phá có chia thời gian; không thay đổi mô hình dự đoán hay giao diện. Có một tín hiệu danh nghĩa ở giai đoạn chốt (lag 10) nhưng không ổn định qua các giai đoạn, đã mở sổ theo dõi tiến cứu khóa trước.

## Câu hỏi

Hai hướng chưa thử có cho thông tin dự báo kỳ sau không?

1. Số rơi theo mốc kỳ cố định: số đã về đúng `k` kỳ trước (`k` = 2, 3, 4, 5, 7, 10, 14, 30, 60, 365) có về lại nhiều hơn ngẫu nhiên không?
2. Yếu tố âm lịch: ngày mùng 1, ngày rằm (15) và từng ngày âm lịch có liên quan tới tần suất xuất hiện của các số không?

## Phương pháp

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ (ĐB + G1–G7).
- Mã tái chạy: `node research/lag-lunar-2026-12-24.js path/to/xsmb-2-digits.csv` (khoảng 1 giây).
- Chia thời gian cố định: **học** 2005-10-01 → 2016-12-31 (3.706 kỳ); **kiểm tra** 2017-01-01 → 2022-12-31 (2.145 kỳ); **chốt** 2023-01-01 → 2026-12-22 (1.436 kỳ). Bỏ 365 kỳ đầu để mọi mô hình có đủ lịch sử.
- Mỗi kỳ chỉ dùng dữ liệu trước hoặc đúng kỳ mục tiêu (riêng `lag_k` dùng kỳ `t−k`, tức dữ liệu quá khứ). Top 10 số; outcome: số khác nhau trong Top 10 xuất hiện trong 27 kết quả kỳ mục tiêu. Mốc ngẫu nhiên: 10 × 23,77% = **2,377 số/kỳ**.
- Âm lịch: thuật toán Hồ Ngọc Đức, múi giờ +7; đã kiểm chứng ngày Tết 2022–2026 (01/02/2022, 22/01/2023, 10/02/2024, 29/01/2025, 17/02/2026 đều cho đúng mùng 1 tháng Giêng).

## Phần A — Số rơi theo mốc kỳ cố định

Mô hình `lag_k`: Top 10 gồm các số khác nhau xuất hiện đúng ở kỳ `t−k` (thiếu thì bù từ 00 tăng dần).

| Mô hình | Kiểm tra 2017–2022: trúng/kỳ | Chênh | CI 95% | Chốt 2023–2026: trúng/kỳ | Chênh | CI 95% | p hai phía (chốt) |
|---|---:|---:|---|---:|---:|---|---:|
| lag_2 | 2,426 | +0,049 | [−0,005; +0,103] | 2,361 | −0,015 | [−0,080; +0,050] | 0,65 |
| lag_3 | 2,378 | +0,001 | [−0,054; +0,056] | 2,385 | +0,009 | [−0,057; +0,074] | 0,80 |
| lag_4 | 2,412 | +0,036 | [−0,020; +0,091] | 2,413 | +0,036 | [−0,031; +0,104] | 0,29 |
| lag_5 | 2,415 | +0,039 | [−0,016; +0,093] | 2,382 | +0,005 | [−0,062; +0,072] | 0,88 |
| lag_7 | 2,379 | +0,002 | [−0,052; +0,056] | 2,390 | +0,013 | [−0,050; +0,077] | 0,68 |
| **lag_10** | 2,356 | −0,021 | [−0,074; +0,033] | **2,456** | **+0,080** | **[+0,013; +0,146]** | **0,019** |
| lag_14 | 2,393 | +0,016 | [−0,040; +0,072] | 2,364 | −0,012 | [−0,078; +0,053] | 0,71 |
| lag_30 | 2,397 | +0,021 | [−0,033; +0,074] | 2,355 | −0,021 | [−0,087; +0,044] | 0,52 |
| lag_60 | 2,409 | +0,032 | [−0,024; +0,089] | 2,373 | −0,004 | [−0,072; +0,064] | 0,91 |
| lag_365 | 2,391 | +0,014 | [−0,041; +0,070] | 2,372 | −0,005 | [−0,064; +0,069] | 0,95 |
| Đối chứng 00–09 | 2,357 | −0,020 | [−0,073; +0,034] | 2,322 | −0,054 | [−0,122; +0,014] | 0,12 |

- Chọn `k` tốt nhất trên giai đoạn học (chỉ nhìn 2005–2016): `lag_30` (học +0,050, p 0,021) → kiểm tra +0,021, chốt −0,021. Chọn theo mẫu học không giữ được ở ngoài mẫu.
- **lag_10** là tín hiệu danh nghĩa duy nhất ở giai đoạn chốt: 2,456 so với 2,377; z = 2,35; p = 0,019; block bootstrap khối 30 CI phần chênh [+0,020; +0,135].
- Kiểm tra độ bền của lag_10:
  - Giai đoạn kiểm tra 2017–2022: 2,356 (−0,021), block bootstrap CI [−0,075; +0,035]; 4/6 năm dưới mốc ngẫu nhiên (2017: 2,274; 2018: 2,363; 2019: 2,474; 2020: 2,359; 2021: 2,352; 2022: 2,313).
  - Giai đoạn chốt: cả 4 năm đều trên mốc (2023: 2,479; 2024: 2,500; 2025: 2,399; 2026: 2,446).
  - Đã thử 12 so sánh trong phiên này (10 mốc k + lunar_group + lunar_day): p Bonferroni = 0,019 × 12 = 0,224.
- Kết luận tạm: **chưa đủ chuẩn cập nhật dự đoán** (tín hiệu không tái lập ở giai đoạn kiểm tra, không qua hiệu chỉnh đa kiểm định). Đã mở sổ tiến cứu khóa trước để xác nhận hoặc bác bỏ bằng dữ liệu sau 2026-12-22.

## Phần B — Yếu tố âm lịch

| Mô hình | Kiểm tra 2017–2022 | Chênh | CI 95% | Chốt 2023–2026 | Chênh | CI 95% |
|---|---:|---:|---|---:|---:|---|
| lunar_group (mùng 1 / rằm / ngày khác) | 2,346 | −0,030 | [−0,085; +0,025] | 2,379 | +0,002 | [−0,064; +0,069] |
| lunar_day (30 ngày âm lịch) | 2,371 | −0,006 | [−0,061; +0,050] | 2,398 | +0,021 | [−0,046; +0,089] |

- Trong mẫu học, `lunar_day` đạt 3,070 số/kỳ (+0,693; z = 29,9) và `lunar_group` đạt 2,568 (+0,191; z = 8,7) — đây là kết quả khớp quá mức trong mẫu (chọn theo chính dữ liệu học), không phải tín hiệu; ra ngoài mẫu trở về mốc ngẫu nhiên. Đây là minh họa rõ vì sao phải có giai đoạn kiểm tra và chốt.
- Mô tả toàn bộ 7.652 kỳ: trung bình số khác nhau trúng trong 27 kết quả là 23,843 (mốc 23,77). Ngày mùng 1: 23,851 (242 kỳ); ngày rằm: 23,874 (261 kỳ); ngày khác: 23,841 (7.149 kỳ). Chênh mùng 1 + rằm so với ngày khác: z = 0,11. Không khác.
- Kết luận: không có hiệu ứng âm lịch.

## Kết luận

- Không thay đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Tín hiệu danh nghĩa lag_10 chưa ổn định; đã khóa trước quy tắc theo dõi tiến cứu trong `research/lag10-prospective-ledger.json` (mục tiêu ≥ 300 kỳ sau 2026-12-22, chấp nhận khi CI95% phần chênh > 0).
- Sổ tiến cứu hội tụ–phân kỳ cũ vẫn 0 bản ghi; nguồn CSV vẫn dừng ở 2026-12-22.

## Tổng hợp các hướng đã thử đến 24/12/2026

Tần suất theo cửa sổ; chọn số ít xuất hiện; tần suất suy giảm; áp lực gan; EGM; mô hình tổng hợp hai tâm cụm + tâm ảo + chu kỳ; hồi quy logistic 16 đặc trưng; cây tăng cường độ dốc 15 đặc trưng; ma trận chuyển tiếp giữa hai kỳ; mẫu liền kề, cùng hàng đơn vị, lặp lại; chuyển tiếp theo vị trí giải; hội tụ–phân kỳ (đang theo dõi tiến cứu); trạng thái xuất hiện 2 kỳ liên tiếp; chuyển tiếp theo cặp số cùng kỳ; cấu trúc chữ số hàng chục/hàng đơn vị; quy tắc từ giải ĐB kỳ trước; tần suất từng số theo thứ; láng giềng gần nhất theo trạng thái 27 số; số kép; chuyển tiếp thực nghiệm từ giải ĐB; trạng thái "nháy"; số rơi theo mốc kỳ cố định; âm lịch. Chưa hướng nào vượt đối chứng ngẫu nhiên một cách ổn định.
