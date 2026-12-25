# LotoLab — phiên nghiên cứu 100 vòng, cập nhật dữ liệu 25/12/2026

## Phạm vi, quy tắc và nguồn
- Repo `Vodanhhp/Loto`, branch `main`. HEAD trước cập nhật: `e163beae2ee614685eaa495cc533b4cc15116830`.
- Đã đọc `MODEL_CORE_PRINCIPLES.md` (blob `ea8496972917e5464173dc21b028e72dd61872a2`). Không tìm thấy `research/preregistration.md` tại đường dẫn này; dùng protocol, cutoff và ledger đang ghi trong các hồ sơ nghiên cứu hiện có, không tự tạo protocol thay thế.
- Nguồn dữ liệu chính được dùng trong phiên: `Vodanhhp/Loto/main/data/xsmb-2-digits.csv`, blob `eb70378bb1f1c294a270cc354d2e9f58f481732e`, 683.997 byte ASCII, 7.656 kỳ, 2005-10-01 đến 2026-12-23, 28 cột (date, special, 26 vị trí G1–G7).
- Audit thực thi: 0 dòng lỗi, 0 ngày trùng, 22 khoảng trống lịch, tổng 98 ngày lịch không có bản ghi giữa các ngày dữ liệu. Không nội suy.
- Lưu ý: log 24/12 đã ghi dữ liệu nguồn chuẩn đến 23/12; hai nguồn công khai 24/12 xác nhận ĐB 45156 và toàn bộ bảng. Tuy nhiên CSV trong repo vẫn kết thúc 23/12 tại snapshot đã đọc. Kết quả 24/12 không được chèn vào backtest hoặc coi là một dòng CSV. Tại thời điểm tra cứu ngày 25/12, các trang kết quả vẫn báo kỳ 25/12 chưa quay/chưa có kết quả; không có outcome mới để chấm.

## 33 vòng được thực thi lại trong phiên
Quy ước: chỉ tính vòng có phép tính thực tế; các vòng khác giữ trạng thái master ledger, không được coi là đã chạy lại hôm nay.

### 01–10 — nguồn, phiên bản, ngày, đầy đủ, trùng/lỗi
| Vòng | Câu hỏi / phương pháp | Kết quả thực tế / kết luận |
|---:|---|---|
| 01 | Đọc đúng file nguồn nào? | Đọc trực tiếp `Vodanhhp/Loto/main/data/xsmb-2-digits.csv`; không dùng CSV upstream khác làm dữ liệu chính. |
| 02 | Phiên bản nội dung? | Blob SHA `eb70378bb1f1c294a270cc354d2e9f58f481732e`; 683.997 byte. |
| 03 | Có bao nhiêu kỳ? | 7.656 dòng dữ liệu. |
| 04 | Ngày đầu/cuối? | 2005-10-01 đến 2026-12-23. |
| 05 | Schema? | 28 cột; 26 vị trí G1–G7 + ĐB. |
| 06 | Miền giá trị và số vị trí? | 0 dòng lỗi; mỗi kỳ có đúng 27 số nguyên 00–99. |
| 07 | Ngày trùng/không tăng? | 0 ngày trùng; chuỗi ngày tăng nghiêm ngặt. |
| 08 | Khoảng trống lịch? | 22 khoảng có khoảng cách lớn hơn 1 ngày. |
| 09 | Tổng ngày lịch không có dòng? | 98 ngày; đây là khoảng trống lịch, không suy diễn thành kỳ quay bị bỏ sót. |
| 10 | Dữ liệu đã có kỳ 24/12 chưa? | Không. CSV dừng 23/12; kết quả web 24/12 chỉ dùng kiểm tra tiến cứu, chưa hợp nhất vào nguồn huấn luyện. |

### 11–20 — baseline tần suất, nhiều cửa sổ
Đếm số khác nhau trong 27 kết quả mỗi kỳ; hòa tần suất xử lý theo số tăng dần. Top-10 là bảng xếp hạng, không phải xác suất hiệu chuẩn.
| Vòng | Câu hỏi / cửa sổ | Kết quả Top-10 (số:số kỳ có xuất hiện) |
|---:|---|---|
| 11 | Top-10 30 kỳ? | 04:14, 19:12, 32:12, 97:12, 42:11, 61:11, 93:11, 08:10, 23:10, 24:10. |
| 12 | Top-10 60 kỳ? | 04:25, 24:23, 32:22, 97:21, 01:20, 23:20, 52:20, 92:20, 14:19, 06:18. |
| 13 | Top-10 120 kỳ? | 04:41, 48:40, 24:38, 34:38, 52:37, 70:37, 75:37, 14:36, 37:36, 96:35. |
| 14 | Top-10 365 kỳ? | 52:111, 91:108, 14:103, 94:100, 17:99, 83:99, 48:98, 95:98, 13:97, 69:97. |
| 15 | Top-10 730 kỳ? | 91:208, 92:199, 14:197, 09:194, 68:194, 95:192, 13:191, 62:191, 54:190, 60:190. |
| 16 | Top-10 1.825 kỳ? | 92:487, 91:473, 13:470, 52:468, 32:465, 79:465, 95:461, 43:458, 90:456, 49:455. |
| 17 | Top-10 toàn bộ 7.656 kỳ? | 38:1.915, 62:1.901, 52:1.898, 36:1.882, 66:1.879, 54:1.878, 64:1.877, 76:1.876, 95:1.875, 22:1.872. |
| 18 | Tổng lượt và cách đếm? | 7.656 × 27 = 206.712 vị trí thô; tần suất Top-10 đếm presence tối đa 1 lần/số/kỳ. |
| 19 | Top-10 30 so với 60 kỳ ổn định? | Giao 5/10; Jaccard 0,3333. |
| 20 | Mức nền Top-10 theo mô hình hiện diện? | (10 × [1-(0,99)^{27}] = 2,3766) số khác nhau/kỳ (xấp xỉ). Đây là kỳ vọng null lý thuyết, không phải xác suất của từng số hoặc hiệu chuẩn mô hình. |

### 41–46 — giao hội/phân kỳ danh sách nhiều cửa sổ
| Vòng | Cửa sổ | Giao Top-10 | Jaccard | Kết luận |
|---:|---|---:|---:|---|
| 41 | 30–60 | 5/10 | 0,3333 | Thay đổi đáng kể. |
| 42 | 60–120 | 4/10 | 0,2500 | Độ bền thấp-vừa. |
| 43 | 120–365 | 3/10 | 0,1765 | Phân kỳ rõ theo cửa sổ. |
| 44 | 365–730 | 4/10 | 0,2500 | Không ổn định mạnh. |
| 45 | 730–1.825 | 4/10 | 0,2500 | Chỉ giao một phần. |
| 46 | 1.825–toàn lịch sử | 2/10 | 0,1111 | Hai danh sách dài hạn rất khác nhau. |

### 91–97 — walk-forward Top-10
- 1.000 kỳ cuối của CSV: 2024-03-21 đến 2026-12-23. Ở mỗi kỳ mục tiêu, Top-10 chỉ dùng các kỳ trước đó; outcome là số khác nhau trong tập ĐB + 26 vị trí G1–G7 giao với Top-10.
- Mốc so sánh: 2,3766 số/kỳ.
| Vòng | Cửa sổ | Tổng lượt trúng/1.000 kỳ | Trung bình/kỳ | Chênh mốc |
|---:|---:|---:|---:|---:|
| 91 | 30 | 2.470 | 2,470 | +0,0934 |
| 92 | 60 | 2.416 | 2,416 | +0,0394 |
| 93 | 120 | 2.450 | 2,450 | +0,0734 |
| 94 | 365 | 2.405 | 2,405 | +0,0284 |
| 95 | 730 | 2.355 | 2,355 | −0,0216 |
| 96 | 1.825 | 2.315 | 2,315 | −0,0616 |
| 97 | Toàn lịch sử | 2.319 | 2,319 | −0,0576 |

Kết luận: ba cửa sổ ngắn có ước lượng điểm cao hơn mốc nhưng mức chênh nhỏ; cửa sổ dài 730/1.825/toàn lịch sử thấp hơn. Phiên này không chạy lại block bootstrap, null IID/circular shift/permutation hoặc hiệu chỉnh đa kiểm định, nên không đưa CI/p-value mới. Không thể suy ra lợi thế từ các trung bình đơn lẻ.

## Các vòng không chạy lại / bị chặn
- 21–40 (trừ các nội dung giao danh sách 41–46 ở phần trên): không chạy lại fit hai tâm/ghép nhãn/chuyển động/độ trễ vì phiên này chưa thực thi mã chuyên biệt tương ứng.
- 47–50, 51–80, 81–90: không chạy lại ngưỡng hội tụ, hình học/bán kính cụm, chuyển cụm, phân tầng, null/permutation/bootstrap và hiệu chỉnh đa kiểm định. Không có kết quả mới; giữ nguyên trạng thái và kết luận trong ledger cũ.
- 98–100: chưa có xác suất dự báo khóa trước để calibration, chưa có holdout prospective độc lập và chưa đủ bằng chứng quyết định thay đổi mô hình.
- 25/12 chưa có kết quả chính thức tại thời điểm tra cứu; không tạo bộ số thử nghiệm cho kỳ này.
- Tally master không tăng: vẫn 85/100 đã được đánh giá lịch sử, 14 bị chặn, 1 không áp dụng. 33 vòng trong phiên là các phép tính refresh thực tế, không cộng vào tally lịch sử để tránh đếm trùng.

## Quyết định
Không thay đổi trọng số 40/25/20/15, EGM shadow 15%, thuật toán hai tâm, logic dự đoán, UI, website, Supabase hoặc production. Không phát hành dự đoán kỳ kế tiếp: chưa có nguồn dữ liệu mới đủ điều kiện và chưa có bằng chứng holdout xác nhận.

## Tái lập
Mã mới: `research/session-2026-12-25-source-baseline-walkforward.js`.
Chạy: `node research/session-2026-12-25-source-baseline-walkforward.js data/xsmb-2-digits.csv`.
Mã kiểm tra schema, ngày, miền giá trị, khoảng trống lịch, baseline Top-10 nhiều cửa sổ, overlap, walk-forward 1.000 kỳ; không truy cập mạng và không sửa mô hình.
