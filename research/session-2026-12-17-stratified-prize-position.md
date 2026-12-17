# LotoLab — Phân tầng tần suất theo giải và vị trí (17/12/2026)

## Phạm vi và dữ liệu
- CSV XSMB: 7.646 kỳ từ 2005-10-01 đến 2026-12-16; 26 cột kết quả G1–G7 mỗi kỳ; bỏ cột giải Đặc biệt.
- Các nhóm: G1 (1 vị trí), G2 (2), G3 (6), G4 (4), G5 (6), G6 (3), G7 (4).
- Kiểm tra mỗi phân bố 00–99 bằng Pearson goodness-of-fit so với tần suất đều; df=99. Holm được áp dụng riêng trong họ 7 kiểm định cấp giải và 26 kiểm định cấp vị trí.
- Cửa sổ xác nhận thời gian mô tả: trước 2023 (6.216 kỳ) và từ 2023 trở đi (1.430 kỳ). Đây là phân tích thăm dò; không có preregistration riêng cho phân tầng.

## Kết quả theo nhóm giải — toàn bộ 7.646 kỳ
| Nhóm | Số quan sát | χ² (df=99) | p danh nghĩa | p Holm | Top-3 số theo tần suất |
|---|---:|---:|---:|---:|---|
| G1 | 7.646 | 86,592 | 0,8088 | 1,0000 | 70(99), 45(93), 76(92) |
| G2 | 15.292 | 67,600 | 0,9933 | 1,0000 | 21(173), 59(173), 93(172) |
| G3 | 45.876 | 77,662 | 0,9444 | 1,0000 | 10(513), 29(502), 86(502) |
| G4 | 30.584 | 143,165 | 0,00247 | 0,01729 | 47(365), 62(352), 02(349) |
| G5 | 45.876 | 125,208 | 0,03869 | 0,23216 | 79(520), 62(514), 88(508) |
| G6 | 22.938 | 117,419 | 0,09987 | 0,49933 | 95(279), 85(258), 16(256) |
| G7 | 30.584 | 99,383 | 0,4703 | 1,0000 | 95(370), 54(342), 56(341) |

G4 là nhóm duy nhất còn khác phân bố đều ở mức Holm 5% trong phép sàng lọc toàn lịch sử. Tuy nhiên, kết quả này cần được kiểm tra thời gian và không được diễn giải thành số G4 có lợi thế dự đoán.

## Kiểm tra lặp lại theo thời gian
| Nhóm | Trước 2023: χ² / p | 2023 trở đi: χ² / p |
|---|---:|---:|
| G1 | 91,046 / 0,7031 | 116,713 / 0,1080 |
| G2 | 82,414 / 0,8856 | 93,916 / 0,6255 |
| G3 | 74,957 / 0,9658 | 86,410 / 0,8127 |
| G4 | 136,820 / 0,00710 | 95,105 / 0,5921 |
| G5 | 122,308 / 0,05611 | 119,744 / 0,07652 |
| G6 | 121,230 / 0,06406 | 120,256 / 0,07202 |
| G7 | 97,599 / 0,5210 | 108,077 / 0,2503 |

G4 có lệch danh nghĩa ở giai đoạn trước 2023 (p=0,00710; Holm trong 7 nhóm khoảng 0,04971), nhưng không tái lập ở holdout từ 2023 (p=0,5921). Trong 365 kỳ gần nhất, G4 cũng không có lệch đáng kể (χ²=94,247; p=0,6163). Vì vậy không coi đây là hiệu ứng ổn định.

## Kiểm định theo từng vị trí
- 26/26 vị trí có 7.646 quan sát.
- Sau hiệu chỉnh Holm trên 26 kiểm định, **không vị trí nào** khác phân bố đều ở ngưỡng 5%.
- Giá trị p nhỏ nhất: prize4_4 p=0,00918 nhưng p Holm=0,23868; kế tiếp prize5_3 p=0,01188 nhưng p Holm=0,29697; prize4_1 p=0,0390 nhưng p Holm=0,9359.
- Top-3 riêng từng vị trí có thể xem trong JSON xuất ra bởi script; không chọn top riêng làm bộ dự đoán.

## Kết luận cho mô hình
1. Có một dấu hiệu cấp nhóm G4 trong toàn lịch sử, nhưng nó chủ yếu đến từ giai đoạn trước 2023 và không tái lập ở holdout gần đây. Có nguy cơ chọn lọc/đa kiểm định và không có lợi thế dự báo ngoài mẫu được chứng minh.
2. Không vị trí đơn lẻ nào còn ý nghĩa sau Holm.
3. Không dùng top số riêng theo giải/vị trí để tăng điểm hoặc đổi trọng số.
4. **Không thay đổi mô hình, trọng số 40/25/20/15, logic dự đoán hoặc giao diện.**

## Giới hạn
Pearson chi-square danh nghĩa giả định các quan sát phân loại độc lập; nhiều vị trí trong cùng một kỳ có thể phụ thuộc. Holm xử lý số lượng kiểm định trong từng họ, nhưng không khắc phục phụ thuộc dữ liệu, thay đổi quy trình ghi nhận hay lựa chọn hậu nghiệm. Kết quả này chỉ là sàng lọc phân bố; không đo xác suất dự đoán số tiếp theo. Cần kiểm định block/bootstrap theo ngày và một holdout tương lai khóa trước nếu muốn nghiên cứu tiếp.

## Tái lập
- Script: `research/stratified-prize-position-2026-12-17.js`
- Chạy: `node research/stratified-prize-position-2026-12-17.js path/to/xsmb-2-digits.csv`
- Script xuất thống kê 7 nhóm giải, 26 vị trí, Holm correction và cửa sổ thời gian.
