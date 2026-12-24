# LotoLab — Sửa 1 kỳ sai, bổ sung 3 kỳ thiếu trong CSV nguồn và chạy lại thống kê nền (24/12/2026)

**Trạng thái:** đã sửa dữ liệu nguồn theo yêu cầu; chỉ ảnh hưởng giai đoạn học. Không thay đổi mô hình dự đoán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.

## Phạm vi và file

- Bản nguồn đối chiếu là bản CSV upstream hiện hành tại thời điểm làm: **7.653 kỳ**, 2005-10-01 → 2026-12-23 (upstream đã thêm kỳ 2026-12-23 sau lần audit trước), SHA-256 `b6d47e5ce23786bd00a949d4ed0f127e69cdeacffa9321a000bcd0ed42f11771`.
- File đã sửa: **`data/xsmb-2-digits.csv`** — **7.656 kỳ**, 2005-10-01 → 2026-12-23, 683.997 bytes, SHA-256 `eea0eac7c661afbf16ba68419fcf4799d7b4f81529f76e7ee7cdef9173a97267`, 28 cột, 0 dòng lỗi, 0 ngày trùng.
- Lưu ý: kho `khiemdoan/vietnam-lottery-xsmb-analysis` là nguồn bên thứ ba, không sửa trực tiếp được từ dự án này. Bản đã sửa nằm trong dự án tại `data/xsmb-2-digits.csv`; trang web hiện vẫn tải CSV upstream cho tới khi có yêu cầu đổi nguồn.

## Đối chiếu thêm trước khi sửa

Mỗi kỳ được kiểm tra độc lập giữa API xosovnm (đủ 27 giải), Minh Ngọc (đủ 27 giải), xskt.net (đủ 27 giải nếu trang cũ có bảng) và bảng giải ĐB theo năm của xsmb.me. Chỉ áp dụng khi mọi nguồn đọc được đều khớp API; xoso.com.vn không đọc được bảng bằng bộ phân tích tự động của mã nên không dùng làm điều kiện.

| Ngày | ĐB (API) | Minh Ngọc | xskt.net | xsmb.me (ĐB) | Kết luận |
|---|---|---|---|---|---|
| 2006-09-21 | 62197 | Khớp đủ 27 giải | Trang cũ không có bảng kết quả | 62197 | Thay hàng đang trùng ngày 2006-09-25 |
| 2009-06-09 | 84202 | Khớp đủ 27 giải | Khớp đủ 27 giải | 84202 | Bổ sung kỳ thiếu |
| 2011-04-26 | 16142 | Khớp đủ 27 giải | Khớp đủ 27 giải | 16142 | Bổ sung kỳ thiếu |
| 2011-04-27 | 12856 | Khớp đủ 27 giải | Khớp đủ 27 giải | 12856 | Bổ sung kỳ thiếu |

- Đã thay **1 kỳ**: 2006-09-21 (ĐB 97, G1 59, …; trước đây là hàng của 2006-09-25) và bổ sung **3 kỳ**: 2009-06-09, 2011-04-26, 2011-04-27.
- Không thay đổi 2006-06-17: đây là xung đột nguồn chưa phân xử, nằm ngoài phạm vi yêu cầu lần này.
- Mã: `research/csv-fix-apply-2026-12-24.js`; chạy `node research/csv-fix-apply-2026-12-24.js path/to/upstream.csv path/to/xosovnm-xsmb.jsonl data/xsmb-2-digits.csv research/session-2026-12-24-csv-fix-verification.json`. Bằng chứng: `research/session-2026-12-24-csv-fix-verification.json`.

## Audit CSV sau khi sửa (so với API, 7.656 kỳ)

- 7.656/7.656 kỳ có mặt, không thiếu ngày lịch sử, không thừa ngày, không trùng kết quả.
- Khớp tuyệt đối cả 27 ô: **7.644/7.656 kỳ (99,84%)**; lệch 12 kỳ, 52/206.712 ô (0,025%).
- 12 kỳ lệch còn lại: 11 kỳ chỉ khác thứ tự ghi chép trong cùng giải (2005-12-31, 2008-02-05, 2008-12-24, 2008-12-30, 2009-01-02, 2009-03-15, 2009-03-17, 2009-12-30, 2010-01-12, 2011-01-01, 2011-08-04) và 1 kỳ xung đột nguồn chưa phân xử (2006-06-17). **Không còn kỳ khác giá trị nào khác.**
- Theo giai đoạn: học 4.074 kỳ (4.062 khớp tuyệt đối; 12 kỳ lệch nêu trên); kiểm tra 2.145/2.145 khớp; holdout 1.437/1.437 khớp.
- Bằng chứng: `research/session-2026-12-24-csv-fix-audit.json`; mã audit hiện có `research/csv-content-audit-2026-12-24.js` chạy với `data/xsmb-2-digits.csv`.

## Thống kê nền trước/sau khi sửa

So sánh cùng bản upstream 7.653 kỳ (trước) và `data/xsmb-2-digits.csv` 7.656 kỳ (sau), nên mọi chênh lệch dưới đây chỉ do 1 kỳ thay + 3 kỳ thêm. Chia thời gian cố định: học 2005-10-01 → 2016-12-31; kiểm tra 2017-01-01 → 2022-12-31; holdout 2023-01-01 → 2026-12-23.

| Thống kê | Trước (7.653 kỳ) | Sau (7.656 kỳ) | Nhận xét |
|---|---:|---:|---|
| Tổng số kỳ | 7.653 | 7.656 | +3 kỳ, tất cả ở giai đoạn học |
| Học 2005–2016 | 4.071 | 4.074 | +3 |
| Kiểm tra 2017–2022 | 2.145 | 2.145 | Không đổi |
| Holdout 2023–2026 | 1.437 | 1.437 | Không đổi |
| Tần suất 27 kết quả: tổng lượt | 206.631 | 206.712 | +81 lượt (3 kỳ × 27) |
| Tần suất 27 kết quả: số 00–99 đổi đếm | — | 67/100 số | Lớn nhất +4 (số 10: 2.126 → 2.130) |
| Tần suất 27 kết quả: χ² (df 99) | 108,320 (p = 0,755) | 109,767 (p = 0,784) | Vẫn phù hợp phân bố đều |
| Tần suất 27 kết quả: thấp nhất / cao nhất | 28: 1.935 / 62: 2.206 | 28: 1.935 / 62: 2.207 | Thấp nhất không đổi; cao nhất +1 |
| Top 10 tần suất 27 kết quả | 62, 52, 38, 54, 59, 92, 64, 24, 79, 32 | 62, 52, 38, 54, 59, 92, 64, 24, 79, 10 | Số 32 (2.127) bị 10 (2.130) thay ở vị trí thứ 10 |
| Tần suất ĐB: χ² (df 99) | 100,704 (p = 0,567) | 100,740 (p = 0,568) | Không đổi kết luận; 5 số đổi ±1 |
| Tần suất ĐB: thấp nhất / cao nhất / Top 10 | 28: 56 / 36: 104; Top 10 giữ nguyên | 28: 56 / 36: 104; Top 10 giữ nguyên | Không đổi |
| Tần suất 26 vị trí lô: χ² (df 99) | 103,938 (p = 0,653) | 105,422 (p = 0,689) | Vẫn phù hợp phân bố đều |
| Tần suất 26 vị trí lô: thấp nhất / cao nhất | 51: 1.867 / 62: 2.125 | 51: 1.867 / 62: 2.126 | Tập Top 10 không đổi, chỉ đổi thứ tự trong nhóm giữa |
| Giai đoạn học: χ² 27 kết quả | 111,659 (p = 0,819) | 112,366 (p = 0,831) | Tập Top 10 không đổi |
| Số khác nhau trung bình mỗi kỳ | 23,8429 | 23,8429 | Không đổi ở 4 chữ số thập phân; mốc đều 23,7657 |
| Thiên lệch chữ số theo vị trí (54 phép thử) | 4/54 có p < 0,05; χ² lớn nhất 21,090 (vị trí 20, hàng chục) | 4/54 có p < 0,05, cùng 4 vị trí; χ² lớn nhất 21,448 (vị trí 20, hàng chục) | Không có chuỗi nào vượt Bonferroni; kết luận không đổi |
| Gan hiện tại (Top 10 lô, Top 10 ĐB) | 12: 18 kỳ; 98 ĐB: 670 kỳ; … | Giữ nguyên | 4 kỳ sửa đều ở 2006–2011, không ảnh hưởng lần xuất hiện gần nhất |
| Xác suất nền toàn bộ lịch sử: Top 10 | 38, 62, 52, 36, 66, 54, 64, 76, 95, 22 | Cùng 10 số, cùng thứ tự | Hit mỗi số +1, p đổi ở chữ số thập phân thứ 5 (ví dụ 38: 0,25005 → 0,25008) |
| Xác suất nền cửa sổ 365 kỳ | 52, 91, 14, 94, 17, 83, 48, 95, 13, 69 | Giống hệt từng giá trị | Cửa sổ này không chứa 4 kỳ sửa |

Mã: `research/baseline-stats-2026-12-24.js`; chạy `node research/baseline-stats-2026-12-24.js path/to/upstream.csv data/xsmb-2-digits.csv research/session-2026-12-24-csv-fix-baseline.json`. Kết quả đầy đủ (gồm toàn bộ đếm 00–99 trước/sau): `research/session-2026-12-24-csv-fix-baseline.json`.

## Kết luận

- Đã sửa đúng 1 kỳ sai và bổ sung đủ 3 kỳ thiếu; CSV sau sửa khớp API ở 7.644/7.656 kỳ, không còn kỳ thiếu hay kỳ khác giá trị nào ngoài 2006-06-17 đang xung đột nguồn.
- Mọi thay đổi thống kê nền đều rất nhỏ, chỉ ở giai đoạn học; kiểm tra và holdout không đổi. Không có kết luận thống kê nào bị đảo chiều; tần suất vẫn phù hợp phân bố đều, Top 10 và gan gần như giữ nguyên.
- Không đổi mô hình, trọng số, EGM, giao diện hay Supabase.
