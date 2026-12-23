# LotoLab — Cấu trúc nội bộ một kỳ XSMB (24/12/2026)

**Trạng thái:** nghiên cứu mới, có chia thời gian; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

Trong cùng một kỳ XSMB, các số có quan hệ gì với nhau khác với 27 số rút độc lập đều không? Cụ thể:
1. Hai chữ số cuối giải Đặc biệt (`ab`), số lộn (`ba`), bóng dương (`m(a)m(b)`, `m(x) = (x+5) mod 10`) có xuất hiện trong 26 lô cùng ngày không?
2. Số của giải Nhất (G1) có xuất hiện ở 25 vị trí lô còn lại cùng ngày không?
3. 27 kết quả trong ngày có ít/tập trung hơn ngẫu nhiên không: số lượng số khác nhau, số chữ số khác nhau, cặp số gần nhau trên vòng 00–99, cặp trùng số, khoảng cách trung bình?

## Dữ liệu và cách chia

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ (ĐB + G1–G7).
- Mã: `node research/internal-structure-2026-12-24.js path/to/xsmb-2-digits.csv` (khoảng 2 giây).
- Chia thời gian cố định: **học** 2005–2016 (4.071 kỳ); **kiểm tra** 2017–2022 (2.145 kỳ); **holdout** 2023–2026 (1.436 kỳ).
- Cả 10 kiểm định không học tham số; các giai đoạn chỉ dùng để kiểm tra độ ổn định.
- Mốc ngẫu nhiên: 27 số độc lập đều trên 00–99. Mô phỏng đối chứng 20.000 kỳ (seed cố định) xác nhận: 9,419 chữ số hàng chục khác nhau; 9,417 chữ số hàng đơn vị; 35,102 cặp cách ≤5; 3,520 cặp trùng; khoảng cách trung bình 25,002.

## Kết quả

| Kiểm định | Mốc | Học: chênh (p) | Kiểm tra: chênh (p) | Holdout: chênh (p) |
|---|---:|---:|---:|---:|
| ĐB `ab` trong 26 lô (tỷ lệ) | 22,996% | −0,0064 (0,33) | +0,0125 (0,17) | −0,0029 (0,79) |
| ĐB số lộn `ba` trong 26 lô | 22,996% | +0,0049 (0,46) | +0,0003 (0,97) | −0,0259 (0,020) |
| ĐB bóng dương trong 26 lô | 22,996% | −0,0010 (0,88) | −0,0062 (0,50) | −0,0183 (0,10) |
| G1 trong 25 lô còn lại | 22,218% | +0,0117 (0,073) | −0,0124 (0,17) | +0,0048 (0,66) |
| Số khác nhau trong 27 kết quả | 23,766 | +0,0987 (<0,001) | +0,0655 (0,046) | +0,0323 (0,42) |
| Số chữ số hàng chục khác nhau | 9,419 | +0,0040 (0,71) | +0,0239 (0,098) | −0,0362 (0,054) |
| Số chữ số hàng đơn vị khác nhau | 9,417 | +0,0062 (0,56) | −0,0064 (0,67) | −0,0418 (0,026) |
| Cặp số cách vòng 1–5 | 35,102 | +0,1302 (0,13) | +0,0072 (0,95) | +0,0351 (0,81) |
| Cặp số trùng nhau | 3,520 | −0,1170 (<0,001) | −0,0629 (0,12) | −0,0406 (0,41) |
| Khoảng cách tròn trung bình | 25,000 | +0,0119 (0,32) | +0,0164 (0,33) | +0,0225 (0,25) |

- Tỷ lệ `ab`, `ba`, bóng dương trong lô cùng ngày nằm quanh mốc 23,0% ở cả ba giai đoạn.
- Riêng `de_dao_in_lo` ở holdout thấp hơn mốc −0,0259 (p = 0,020), nhưng học và kiểm tra gần 0; sau hiệu chỉnh 30 so sánh p = 0,59: không đủ coi là tín hiệu.
- Có một sai lệch nhỏ, lặp dấu ở cả ba giai đoạn nhưng yếu dần: số khác nhau trong ngày nhiều hơn ngẫu nhiên (học +0,099; kiểm tra +0,066; holdout +0,032) và số cặp trùng ít hơn ngẫu nhiên (học −0,117; kiểm tra −0,063; holdout −0,041). Đây là hai mặt của cùng một hiện tượng, cỡ khoảng 0,4% số lượng số mỗi ngày; đến holdout không còn ý nghĩa thống kê. Đây là đặc tính mô tả của tập kết quả, không cho biết số nào sẽ xuất hiện, nên không dùng để dự đoán.
- Các chỉ số tập trung vòng tròn (cặp gần, khoảng cách trung bình) và số chữ số khác nhau đều nằm trong dao động ngẫu nhiên.

## Kết luận

- Không có tín hiệu nội bộ một kỳ nào vượt ngẫu nhiên một cách ổn định và dùng được để chọn số.
- Sai lệch nhỏ về số khác nhau/cặp trùng chủ yếu ở giai đoạn cũ, giảm dần và không còn ở holdout; cần theo dõi nếu xuất hiện lại, nhưng hiện không đủ chuẩn và không có hướng dự báo.
- Không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
