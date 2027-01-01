# LotoLab — phiên nghiên cứu 100 vòng ngày 01/01/2027 (CSV đến 31/12)

Repository Vodanhhp/Loto, branch main. Đã đọc MODEL_CORE_PRINCIPLES.md, research-log.md, master ledger 21/12 và preregistration cluster-dispersion-plus4. Không sửa trọng số 40/25/20/15, EGM shadow 15%, thuật toán hai tâm, UI hoặc production.

CSV: khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv, main; blob SHA 85f4f3122091bf22b32fe68bb840ec299360e456; 684438 ký tự. 7661 kỳ hợp lệ (2005-10-01–2026-12-31), 28 cột, 26 vị trí; lỗi 0, ngày trùng 0, khoảng trống 24 / 101 ngày lịch.

Kết quả 01/01/2027: ĐB 62747; 27 kết quả đầy đủ, ba nguồn độc lập khớp (Tradeline, KQXS.vn, XS3M). Không chèn kết quả 01/01 vào CSV snapshot.

## Baseline và walk-forward

| Cửa sổ | Top-10 |
|---:|---|
| 30 | 97, 04, 19, 08, 63, 66, 93, 32, 39, 81 |
| 60 | 04, 32, 14, 63, 94, 97, 24, 92, 93, 01 |
| 120 | 04, 24, 14, 75, 34, 48, 53, 97, 06, 63 |
| 365 | 52, 91, 14, 92, 32, 17, 94, 09, 34, 60 |
| 730 | 91, 14, 92, 32, 94, 75, 09, 62, 53, 60 |
| 1825 | 92, 32, 91, 62, 52, 10, 16, 66, 79, 13 |
| 7661 | 62, 52, 38, 92, 59, 79, 64, 44, 54, 72 |

Walk-forward 1.000 kỳ: 2024-03-29–2026-12-31, train-only. Baseline IID 26×0,10 = 2,60 lượt/kỳ. Circular moving-block bootstrap block 30, 10.000 lần, seed 20261221.

| Cấu hình | Hits/kỳ | CI95% phần vượt 2,60 |
|---|---:|---:|
| 30 | 2.6340 | [-0.0710; 0.1420] |
| 60 | 2.6920 | [-0.0140; 0.2040] |
| 120 | 2.6490 | [-0.0530; 0.1540] |
| 365 | 2.6860 | [-0.0160; 0.1890] |
| 730 | 2.6270 | [-0.0660; 0.1160] |
| 1825 | 2.5920 | [-0.1010; 0.0840] |
| EGM | 2.6900 | [-0.0120; 0.1940] |

Tất cả CI chứa 0. Hits là số lượt trong 26 vị trí, không phải xác suất hiệu chuẩn.

## Weekday

| Ngày | Số kỳ | Top-10 |
|---|---:|---|
| Sun | 1093 | 69, 49, 61, 03, 29, 88, 20, 57, 95, 62 |
| Mon | 1094 | 64, 31, 52, 19, 89, 72, 32, 16, 59, 88 |
| Tue | 1095 | 66, 71, 78, 62, 21, 36, 55, 75, 73, 26 |
| Wed | 1095 | 59, 38, 22, 10, 62, 79, 30, 97, 53, 76 |
| Thu | 1096 | 75, 96, 24, 83, 10, 84, 94, 35, 54, 01 |
| Fri | 1095 | 94, 44, 84, 86, 92, 48, 31, 54, 63, 68 |
| Sat | 1093 | 80, 52, 88, 76, 77, 24, 14, 10, 48, 00 |

Mỗi tầng có 1.093–1.096 kỳ; thống kê mô tả, chưa kiểm định khác biệt.

## Chấm kỳ 01/01 và danh sách thử nghiệm kỳ 02/01

Top-10 30 kỳ đến 31/12: 97, 04, 19, 08, 63, 66, 93, 32, 39, 81. Trong kỳ 01/01, số 97 xuất hiện 2 lượt, đạt 2/26 lượt vị trí (1 số khác nhau). EGM shadow Top-10: 52, 92, 33, 93, 81, 73, 08, 43, 84, 61; trong kỳ 01/01 có 92 và 43, đạt 2/26 lượt (2 số khác nhau). Một kỳ không đủ kết luận.

Baseline thử nghiệm 02/01/2027: 97, 04, 19, 08, 63, 66, 93, 32, 39, 81. EGM shadow tham khảo riêng: 52, 92, 33, 93, 81, 73, 08, 43, 84, 61. Không phải xác suất, không phải danh sách mô hình tổng hợp đã xác nhận.

## Preregistration +4

Có 18 anchor đủ +4 outcome (12/10–27/12), cần 500 anchor, 200 calibration + 300 confirmation. Chưa xem outcome confirmation, không kiểm định sớm, không điều chỉnh ngưỡng.

### 0

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|

### 1

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|

### 2

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|

### 3

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|

### 4

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|

### 5

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|

### 6

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|

### 7

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|

### 8

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|

### 9

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|

## Tổng kết phiên

38/100 vòng đã thực thi; 61/100 bị chặn; 1/100 N/A (vòng 62). Đã chạy: 01–10, 11–19, 41–46, 71, 75, 77, 79, 85, 91–97, 100. Không tính vòng 20, 98, 99 là hoàn thành. Kết quả không chứng minh lợi thế dự báo; chưa có kết quả mới cho hai tâm, chuyển động, chuyển cụm hoặc null end-to-end. Không thay đổi mô hình.
