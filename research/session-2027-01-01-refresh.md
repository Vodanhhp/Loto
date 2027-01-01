| 46 | So sánh chân trời +1/+3/+5? | Outcome theo draw index. | BỊ CHẶN: chưa chạy outcome theo chân trời. |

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

32/100 vòng đã thực thi; 67/100 bị chặn; 1/100 N/A (vòng 62). Đã chạy: 01–10, 11–19, 71, 75, 77, 79, 85, 91–97, 100. Vòng 41–46 bị chặn vì kiểm tra giao Top-10 không đáp ứng mục tiêu kiểm định hội tụ/phân kỳ hai tâm. Không tính vòng 20, 98, 99 là hoàn thành. Kết quả không chứng minh lợi thế dự báo; chưa có kết quả mới cho hai tâm, chuyển động, chuyển cụm hoặc null end-to-end. Không thay đổi mô hình.
## Sổ 100 vòng — chi tiết từng vòng

### 01–10

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|
| 01 | Nguồn CSV chính xác? | khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv, main. | ĐÃ CHẠY: fetch trực tiếp. |
| 02 | Phiên bản/hash/dung lượng? | Blob và UTF-8 content. | ĐÃ CHẠY: 85f4f3122091bf22b32fe68bb840ec299360e456; 684438 ký tự. |
| 03 | Số kỳ hợp lệ? | Toàn bộ CSV. | ĐÃ CHẠY: 7661; 0 dòng lỗi. |
| 04 | Ngày đầu/cuối? | Toàn bộ CSV. | ĐÃ CHẠY: 2005-10-01 đến 2026-12-31. |
| 05 | Schema? | Header CSV. | ĐÃ CHẠY: 28 cột, 26 vị trí. |
| 06 | Dữ liệu thiếu/sai miền? | Kiểm tra 26 số và ĐB từng dòng. | ĐÃ CHẠY: 0 dòng sai. |
| 07 | Ngày trùng? | Khóa ngày toàn file. | ĐÃ CHẠY: 0 ngày trùng. |
| 08 | Khoảng trống lịch? | Chênh ngày liền kề. | ĐÃ CHẠY: 24 khoảng, 101 ngày lịch thiếu. |
| 09 | Kết quả 01/01 đối chiếu? | 27 giải, 3 nguồn độc lập. | ĐÃ CHẠY: ĐB 62747; ba bảng đầy đủ khớp. |
| 10 | CSV có đủ cho baseline? | Parse đủ schema và 26 vị trí. | ĐÃ CHẠY: 7.661 kỳ đến 31/12. |

### 11–20

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|
| 11 | Top-10 30 kỳ? | Tần suất 30 kỳ cuối. | ĐÃ CHẠY: 97, 04, 19, 08, 63, 66, 93, 32, 39, 81. |
| 12 | Top-10 60 kỳ? | Tần suất 60 kỳ cuối. | ĐÃ CHẠY: 04, 32, 14, 63, 94, 97, 24, 92, 93, 01. |
| 13 | Top-10 120 kỳ? | Tần suất 120 kỳ cuối. | ĐÃ CHẠY: 04, 24, 14, 75, 34, 48, 53, 97, 06, 63. |
| 14 | Top-10 365 kỳ? | Tần suất 365 kỳ cuối. | ĐÃ CHẠY: 52, 91, 14, 92, 32, 17, 94, 09, 34, 60. |
| 15 | Top-10 730 kỳ? | Tần suất 730 kỳ cuối. | ĐÃ CHẠY: 91, 14, 92, 32, 94, 75, 09, 62, 53, 60. |
| 16 | Top-10 1.825 kỳ? | Tần suất 1.825 kỳ cuối. | ĐÃ CHẠY: 92, 32, 91, 62, 52, 10, 16, 66, 79, 13. |
| 17 | Top-10 toàn lịch sử? | Tần suất toàn CSV. | ĐÃ CHẠY: 62, 52, 38, 92, 59, 79, 64, 44, 54, 72. |
| 18 | Số lượt quan sát? | 26 vị trí × số kỳ. | ĐÃ CHẠY: 199186 lượt. |
| 19 | Độ ổn định Top-10? | Giao/Jaccard cửa sổ liền kề. | ĐÃ CHẠY: 5/0.3333; 5/0.3333; 2/0.1111; 7/0.5385; 4/0.2500; 4/0.2500. |
| 20 | Phép thử chuyên biệt 20 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa có calibration/Brier/log-loss; không chuyển thứ hạng thành xác suất. |

### 21–30

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|
| 21 | Phép thử chuyên biệt 21 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa thực thi thuật toán hai cung SSE trên snapshot này. |
| 22 | Phép thử chuyên biệt 22 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa tạo tâm cụm theo kỳ. |
| 23 | Phép thử chuyên biệt 23 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa có chuỗi tâm. |
| 24 | Phép thử chuyên biệt 24 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa ghép nhãn hai tâm bằng assignment. |
| 25 | Phép thử chuyên biệt 25 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa so nhãn theo rộng/hẹp. |
| 26 | Phép thử chuyên biệt 26 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa chạy độ nhạy đường cắt/khởi tạo. |
| 27 | Phép thử chuyên biệt 27 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa fit nhiều cửa sổ. |
| 28 | Phép thử chuyên biệt 28 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa kiểm tra cụm suy biến. |
| 29 | Phép thử chuyên biệt 29 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa so mean/medoid/density. |
| 30 | Phép thử chuyên biệt 30 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Thiếu null end-to-end cho hai tâm. |

### 31–40

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|
| 31 | Phép thử chuyên biệt 31 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa có chuỗi tâm đã ghép nhãn để đo dịch chuyển có dấu. |
| 32 | Phép thử chuyên biệt 32 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa có chuỗi tâm thứ hai. |
| 33 | Phép thử chuyên biệt 33 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa tính vận tốc hai tâm. |
| 34 | Phép thử chuyên biệt 34 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa chạy cross-correlation. |
| 35 | Phép thử chuyên biệt 35 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa chạy lag profile. |
| 36 | Phép thử chuyên biệt 36 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa đo độ bền hướng. |
| 37 | Phép thử chuyên biệt 37 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa có chuỗi khoảng cách S. |
| 38 | Phép thử chuyên biệt 38 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa có chuỗi bán kính R. |
| 39 | Phép thử chuyên biệt 39 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa so chân trời. |
| 40 | Phép thử chuyên biệt 40 theo phân bổ nhóm? | 26 số G1–G7/kỳ; fit hai cung tròn, ghép nhãn, chuyển động và lag. | BỊ CHẶN: Chưa tách chuyển động khỏi hồi quy về trung bình. |

### 41–50

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|
| 41 | Độ hội tụ/phân kỳ đa cửa sổ? | Chuỗi khoảng cách hai tâm S trên các cửa sổ. | BỊ CHẶN: chưa chạy fit hai tâm/chuỗi S trên snapshot này. |
| 42 | Biến thiên ΔS theo nhiều cửa sổ? | Chuỗi S theo thời gian, các cửa sổ định trước. | BỊ CHẶN: chưa có chuỗi S. |
| 43 | Bán kính R và ΔR đa cửa sổ? | Bán kính cụm theo từng kỳ/cửa sổ. | BỊ CHẶN: chưa có chuỗi R. |
| 44 | Ngưỡng hội tụ/phân kỳ train-only? | Ngưỡng khóa trước, chỉ fit trên train. | BỊ CHẶN: chưa tái lập pipeline ngưỡng. |
| 45 | Độ nhạy ngưỡng Q10/Q25/Q75/Q90? | Sensitivity theo ngưỡng đã định trước. | BỊ CHẶN: chưa chạy sensitivity. |
| 46 | So sánh chân trời +1/+3/+5? | Outcome theo draw index. | BỊ CHẶN: chưa chạy outcome theo chân trời. |
| 47 | Phép thử chuyên biệt 47 theo phân bổ nhóm? | Chuỗi S/R theo kỳ; ngưỡng train-only và độ nhạy. | BỊ CHẶN: Chưa chạy chân trời +7/+10/+15. |
| 48 | Phép thử chuyên biệt 48 theo phân bổ nhóm? | Chuỗi S/R theo kỳ; ngưỡng train-only và độ nhạy. | BỊ CHẶN: Chưa chạy độ nhạy ngưỡng. |
| 49 | Phép thử chuyên biệt 49 theo phân bổ nhóm? | Chuỗi S/R theo kỳ; ngưỡng train-only và độ nhạy. | BỊ CHẶN: Chưa chạy train/holdout chống rò rỉ. |
| 50 | Phép thử chuyên biệt 50 theo phân bổ nhóm? | Chuỗi S/R theo kỳ; ngưỡng train-only và độ nhạy. | BỊ CHẶN: Chưa có kiểm định xác nhận hội tụ/phân kỳ. |

### 51–60

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|
| 51 | Phép thử chuyên biệt 51 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa tính bán kính từ membership. |
| 52 | Phép thử chuyên biệt 52 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa có chuỗi bán kính. |
| 53 | Phép thử chuyên biệt 53 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa đo cân bằng kích thước. |
| 54 | Phép thử chuyên biệt 54 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa đo cân bằng bán kính. |
| 55 | Phép thử chuyên biệt 55 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa có membership để tính turnover. |
| 56 | Phép thử chuyên biệt 56 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa có thành viên để tính Jaccard. |
| 57 | Phép thử chuyên biệt 57 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa có null turnover. |
| 58 | Phép thử chuyên biệt 58 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa perturb đường cắt. |
| 59 | Phép thử chuyên biệt 59 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa trích hình dạng cụm. |
| 60 | Phép thử chuyên biệt 60 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa có kết quả hình học. |

### 61–70

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|
| 61 | Phép thử chuyên biệt 61 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa chạy membership-switch. |
| 62 | Phép thử chuyên biệt 62 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: N/A theo định nghĩa ledger cũ (tautology +1). |
| 63 | Phép thử chuyên biệt 63 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa chạy độ bền +2. |
| 64 | Phép thử chuyên biệt 64 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa chạy độ bền +3. |
| 65 | Phép thử chuyên biệt 65 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa định lượng quay lại cụm cũ. |
| 66 | Phép thử chuyên biệt 66 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa tính survival/tái xuất hiện. |
| 67 | Phép thử chuyên biệt 67 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa kiểm tra khác biệt theo số. |
| 68 | Phép thử chuyên biệt 68 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa có membership hẹp/rộng. |
| 69 | Phép thử chuyên biệt 69 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa chạy holdout chuyển cụm. |
| 70 | Phép thử chuyên biệt 70 theo phân bổ nhóm? | Membership, bán kính, hình dạng và chuyển cụm theo kỳ. | BỊ CHẶN: Chưa chạy block null chuyển cụm. |

### 71–80

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|
| 71 | Tần suất theo weekday? | 7 tầng weekday trên toàn lịch sử. | ĐÃ CHẠY mô tả Top-10 theo weekday; chưa kiểm định khác biệt. |
| 72 | Phép thử chuyên biệt 72 theo phân bổ nhóm? | Phân tầng giải/vị trí/weekday; chỉ kiểm định khi đủ mẫu. | BỊ CHẶN: Chưa chạy riêng G1/G2. |
| 73 | Phép thử chuyên biệt 73 theo phân bổ nhóm? | Phân tầng giải/vị trí/weekday; chỉ kiểm định khi đủ mẫu. | BỊ CHẶN: Chưa chạy riêng G3/G4. |
| 74 | Phép thử chuyên biệt 74 theo phân bổ nhóm? | Phân tầng giải/vị trí/weekday; chỉ kiểm định khi đủ mẫu. | BỊ CHẶN: Chưa chạy riêng G5/G6/G7. |
| 75 | Cỡ mẫu mỗi weekday? | Số kỳ mỗi weekday. | ĐÃ CHẠY: Sun=1093, Mon=1094, Tue=1095, Wed=1095, Thu=1096, Fri=1095, Sat=1093. |
| 76 | Phép thử chuyên biệt 76 theo phân bổ nhóm? | Phân tầng giải/vị trí/weekday; chỉ kiểm định khi đủ mẫu. | BỊ CHẶN: Chưa lập bảng chéo số × vị trí. |
| 77 | Top-10 theo weekday? | Tần suất 26 vị trí theo weekday. | ĐÃ CHẠY: Sun 69/49/61/03/29/88/20/57/95/62; Mon 64/31/52/19/89/72/32/16/59/88; Tue 66/71/78/62/21/36/55/75/73/26; Wed 59/38/22/10/62/79/30/97/53/76; Thu 75/96/24/83/10/84/94/35/54/01; Fri 94/44/84/86/92/48/31/54/63/68; Sat 80/52/88/76/77/24/14/10/48/00. |
| 78 | Phép thử chuyên biệt 78 theo phân bổ nhóm? | Phân tầng giải/vị trí/weekday; chỉ kiểm định khi đủ mẫu. | BỊ CHẶN: Chưa kiểm định khác biệt weekday. |
| 79 | Cỡ mẫu tầng có đủ mô tả? | Kiểm tra cỡ mẫu weekday. | ĐÃ CHẠY: mỗi tầng 1.093–1.096 kỳ; đủ mô tả, chưa suy ra khác biệt thống kê. |
| 80 | Phép thử chuyên biệt 80 theo phân bổ nhóm? | Phân tầng giải/vị trí/weekday; chỉ kiểm định khi đủ mẫu. | BỊ CHẶN: Chưa có p-value hợp lệ để hiệu chỉnh. |

### 81–90

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|
| 81 | Phép thử chuyên biệt 81 theo phân bổ nhóm? | IID/null, circular shift, block permutation/bootstrap, Holm/max-T. | BỊ CHẶN: Chưa chạy IID/null baseline. |
| 82 | Phép thử chuyên biệt 82 theo phân bổ nhóm? | IID/null, circular shift, block permutation/bootstrap, Holm/max-T. | BỊ CHẶN: Chưa chạy null giữ cấu trúc trong ngày. |
| 83 | Phép thử chuyên biệt 83 theo phân bổ nhóm? | IID/null, circular shift, block permutation/bootstrap, Holm/max-T. | BỊ CHẶN: Chưa chạy circular shift. |
| 84 | Phép thử chuyên biệt 84 theo phân bổ nhóm? | IID/null, circular shift, block permutation/bootstrap, Holm/max-T. | BỊ CHẶN: Chưa chạy block permutation. |
| 85 | Moving-block bootstrap walk-forward? | 1.000 kỳ cuối, block 30, 10.000 replicate, seed 20261221. | ĐÃ CHẠY: CI95% phần vượt 2,60: 30 -0.0710..0.1420; 60 -0.0140..0.2040; 120 -0.0530..0.1540; 365 -0.0160..0.1890; 730 -0.0660..0.1160; 1825 -0.1010..0.0840; EGM -0.0120..0.1940. |
| 86 | Phép thử chuyên biệt 86 theo phân bổ nhóm? | IID/null, circular shift, block permutation/bootstrap, Holm/max-T. | BỊ CHẶN: Chưa có null end-to-end chạy lại chọn sự kiện. |
| 87 | Phép thử chuyên biệt 87 theo phân bổ nhóm? | IID/null, circular shift, block permutation/bootstrap, Holm/max-T. | BỊ CHẶN: Chưa có phân phối null để so sánh. |
| 88 | Phép thử chuyên biệt 88 theo phân bổ nhóm? | IID/null, circular shift, block permutation/bootstrap, Holm/max-T. | BỊ CHẶN: Chưa có p-value để Holm. |
| 89 | Phép thử chuyên biệt 89 theo phân bổ nhóm? | IID/null, circular shift, block permutation/bootstrap, Holm/max-T. | BỊ CHẶN: Chưa chạy max-T/FWER. |
| 90 | Phép thử chuyên biệt 90 theo phân bổ nhóm? | IID/null, circular shift, block permutation/bootstrap, Holm/max-T. | BỊ CHẶN: Chưa có kết luận vượt null. |

### 91–100

| Vòng | Câu hỏi | Dữ liệu/cửa sổ và phương pháp | Kết quả hoặc lý do bị chặn |
|---:|---|---|---|
| 91 | Walk-forward Top-10 cửa sổ 30? | 1.000 kỳ cuối; chỉ dùng dữ liệu trước kỳ mục tiêu. | ĐÃ CHẠY: 2.6340 hits/kỳ. |
| 92 | Walk-forward Top-10 cửa sổ 60? | 1.000 kỳ cuối; chỉ dùng dữ liệu trước kỳ mục tiêu. | ĐÃ CHẠY: 2.6920 hits/kỳ. |
| 93 | Walk-forward Top-10 cửa sổ 120? | 1.000 kỳ cuối; chỉ dùng dữ liệu trước kỳ mục tiêu. | ĐÃ CHẠY: 2.6490 hits/kỳ. |
| 94 | Walk-forward Top-10 cửa sổ 365? | 1.000 kỳ cuối; chỉ dùng dữ liệu trước kỳ mục tiêu. | ĐÃ CHẠY: 2.6860 hits/kỳ. |
| 95 | Walk-forward Top-10 cửa sổ 730? | 1.000 kỳ cuối; chỉ dùng dữ liệu trước kỳ mục tiêu. | ĐÃ CHẠY: 2.6270 hits/kỳ. |
| 96 | Walk-forward Top-10 cửa sổ 1825? | 1.000 kỳ cuối; chỉ dùng dữ liệu trước kỳ mục tiêu. | ĐÃ CHẠY: 2.5920 hits/kỳ. |
| 97 | So sánh EGM shadow và baseline? | EGM 60/20/20; walk-forward 1.000 kỳ. | ĐÃ CHẠY: EGM 2.6900 hits/kỳ; CI -0.0120..0.1940; chưa vượt baseline có ý nghĩa. |
| 98 | Phép thử chuyên biệt 98 theo phân bổ nhóm? | Walk-forward, holdout, calibration và dự đoán. | BỊ CHẶN: Chưa calibration xác suất. |
| 99 | Phép thử chuyên biệt 99 theo phân bổ nhóm? | Walk-forward, holdout, calibration và dự đoán. | BỊ CHẶN: Prereg +4 có 18 anchor đủ +4 (12/10–27/12); cần 500 (200 calibration + 300 confirmation), chưa mở confirmation. |
| 100 | Bộ số baseline thử nghiệm 02/01? | Top-10 tần suất 30 kỳ đến 31/12. | ĐÃ CHẠY: 97, 04, 19, 08, 63, 66, 93, 32, 39, 81; baseline, không phải dự đoán đã xác nhận. |


## Tổng kết phiên

32/100 vòng đã thực thi; 67/100 bị chặn; 1/100 N/A (vòng 62). Đã chạy: 01–10, 11–19, 71, 75, 77, 79, 85, 91–97, 100. Vòng 41–46 bị chặn vì giao Top-10 không đáp ứng mục tiêu hội tụ/phân kỳ hai tâm. Không cộng trùng vào master ledger lịch sử. Kết quả không chứng minh lợi thế dự báo; chưa có phép thử mới cho hai tâm, chuyển động, chuyển cụm hoặc null end-to-end. Không thay đổi mô hình.
