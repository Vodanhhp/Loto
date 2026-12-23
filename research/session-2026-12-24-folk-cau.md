# LotoLab — Họ "cầu" dân gian, khóa trước một lần (24/12/2026)

**Trạng thái:** nghiên cứu mới, có chia thời gian; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

Các phương pháp "cầu" phổ biến của người chơi có vượt mốc ngẫu nhiên không: số đề và số lộn, bộ số đề, bóng âm, bộ tổng đề, chạm đề, đầu–đuôi đề, tổng giải ĐB + giải Nhất, cầu Pascal?

## Dữ liệu và cách làm

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ (ĐB + G1–G7).
- Mã: `node research/folk-cau-2026-12-24.js path/to/xsmb-2-digits.csv` (dưới 1 giây).
- Chia thời gian cố định: **học** 2005-10-01 → 2016-12-31; **kiểm tra** 2017-01-01 → 2022-12-31; **holdout** 2023-01-01 → 2026-12-22.
- Mỗi quy tắc chỉ dùng kết quả kỳ liền trước (hai chữ số cuối giải ĐB và giải Nhất), khóa trước, không học tham số. Cả ba giai đoạn đều là ngoài mẫu.
- Outcome: số khác nhau trong tập ứng viên S xuất hiện trong 27 kết quả kỳ mục tiêu. Mốc ngẫu nhiên riêng từng kỳ: |S| × 23,7657%; chênh lệch = thực tế − mốc.

## Định nghĩa quy tắc

1. `de_dao`: số đề `ab` và số lộn `ba` (2 số).
2. `de_bo`: bộ số đề gồm `ab`, `ba`, bóng dương `m(a)m(b)`, `m(b)m(a)` với `m(x) = (x+5) mod 10` (4 số).
3. `de_bong_am`: `ab`, `ba` và bóng âm của chúng (0↔7, 1↔4, 2↔9, 3↔6, 5↔8) (4 số).
4. `de_tong_bo`: 10 số có tổng hai chữ số mod 10 bằng tổng đề kỳ trước.
5. `de_cham`: các số có chữ số hàng chục hoặc hàng đơn vị nằm trong {a, b} (trung bình 34,3 số).
6. `de_dau_duoi`: các số có hàng chục bằng a hoặc hàng đơn vị bằng b (19 số).
7. `tong_db_g1`: `(số ĐB + giải Nhất) mod 100` và số lộn (2 số).
8. `pascal_db_g1`: bản rút gọn của cầu Pascal trên 4 chữ số cuối ĐB + giải Nhất; cộng hai chữ số kề mod 10 hai lần, lấy 2 chữ số cuối và số lộn (2 số).
9. `fixed_00_09`: đối chứng chọn cố định 00–09 (10 số).

## Kết quả

| Quy tắc | Kiểm tra 2017–2022: chênh | CI 95% | p | Holdout 2023–2026: chênh | CI 95% | p |
|---|---:|---|---:|---:|---|---:|
| de_dao | +0,0265 | [+0,0012; +0,0518] | 0,040 | +0,0035 | [−0,0266; +0,0336] | 0,82 |
| de_bo | +0,0531 | [+0,0187; +0,0874] | 0,0024 | +0,0267 | [−0,0147; +0,0681] | 0,21 |
| de_bong_am | +0,0319 | [−0,0024; +0,0662] | 0,068 | −0,0171 | [−0,0571; +0,0230] | 0,40 |
| de_tong_bo | +0,0631 | [+0,0090; +0,1171] | 0,022 | −0,0284 | [−0,0944; +0,0376] | 0,40 |
| de_cham | +0,0395 | [−0,0500; +0,1289] | 0,39 | +0,0089 | [−0,0996; +0,1173] | 0,87 |
| de_dau_duoi | +0,0029 | [−0,0688; +0,0746] | 0,94 | +0,0576 | [−0,0283; +0,1436] | 0,19 |
| tong_db_g1 | −0,0175 | [−0,0416; +0,0066] | 0,16 | −0,0051 | [−0,0352; +0,0251] | 0,74 |
| pascal_db_g1 | +0,0023 | [−0,0224; +0,0270] | 0,86 | +0,0177 | [−0,0131; +0,0486] | 0,26 |
| fixed_00_09 (đối chứng) | −0,0195 | [−0,0729; +0,0340] | 0,48 | −0,0541 | [−0,1221; +0,0138] | 0,12 |

- Chênh lệch tính bằng số trúng/kỳ so với mốc |S| × 0,237657; kích thước tập trung bình ghi trong script và báo cáo JSON.
- Giai đoạn học (2005–2016): mọi quy tắc đều nằm quanh 0, trừ `tong_db_g1` +0,0182 (p = 0,048) rồi đổi dấu ở kiểm tra; `fixed_00_09` +0,0423 (p = 0,037) cũng không lặp lại.
- Giai đoạn kiểm tra có vài kết quả dương nhẹ (`de_bo`, `de_tong_bo`, `de_dao`), nhưng tất cả đều suy giảm hoặc đổi dấu ở holdout. Không có quy tắc nào dương có ý nghĩa ở cả kiểm tra lẫn holdout.
- Hiệu chỉnh Bonferroni cho 8 quy tắc × 3 giai đoạn = 24 so sánh: p nhỏ nhất ở kiểm tra là 0,058 (`de_bo`); ở holdout không có kết quả nào đáng kể.
- `de_bo` là gần nhất với một tín hiệu: dương ở cả kiểm tra (+0,053) và holdout (+0,027), nhưng CI holdout chứa 0 và không qua hiệu chỉnh đa kiểm định.

## Kết luận

- Không quy tắc "cầu" dân gian nào vượt mốc ngẫu nhiên một cách ổn định.
- Không đổi mô hình, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Ghi chú: `de_bo` chỉ đạt dương nhẹ ở holdout; không đủ chuẩn để theo dõi tiến cứu riêng ở thời điểm này, nhưng nếu xuất hiện lại trên dữ liệu mới thì đáng xem xét khóa sổ theo dõi.
