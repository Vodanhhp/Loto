# LotoLab — Đối chiếu nội dung CSV với kết quả công bố độc lập (24/12/2026)

**Trạng thái:** nghiên cứu mới, kiểm chứng dữ liệu; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

Nội dung CSV XSMB dùng cho mọi nghiên cứu có khớp với kết quả công bố độc lập không? Có ngày nào sai hoặc thiếu không?

## Dữ liệu và cách làm

- CSV: `khiemdoan/vietnam-lottery-xsmb-analysis`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 giá trị 2 chữ số cuối mỗi kỳ.
- Nguồn đối chiếu chính: API xosovnm (`https://api.xosovnm.net/api/lottery/region/mien-bac?date=DD/MM/YYYY`), thu 7.754 ngày 2005-10-01 → 2026-12-23 bằng `research/scrape-xosovnm-xsmb-2026-12-24.js` (7.656 ngày có kết quả, 98 ngày trống lịch nghỉ Tết/COVID, 0 lỗi).
- Nguồn đối chiếu phụ: xskt.net, mẫu 134 ngày gồm toàn bộ ngày lệch và mẫu trải đều lịch sử (`research/scrape-xskt-sample-2026-12-24.js`); và trang năm/công khai khác cho vài ngày cụ thể.
- Mã so sánh: `node research/csv-content-audit-2026-12-24.js xsmb.csv xosovnm.jsonl xskt-sample.jsonl`.
- So từng ô theo đúng thứ tự cột CSV (ĐB, G1, G2_1…G7_4). Chỉ so 2 chữ số cuối vì CSV chỉ lưu 2 chữ số cuối.
- Chia thời gian cố định: **học** 2005-10-01 → 2016-12-31 (4.071 kỳ); **kiểm tra** 2017-01-01 → 2022-12-31 (2.145 kỳ); **holdout** 2023-01-01 → 2026-12-22 (1.436 kỳ).

## Kết quả

### Độ khớp tổng thể

- Đã so 7.652 kỳ × 27 ô = 206.604 ô với API.
- Khớp hoàn toàn cả kỳ: **7.639/7.652 kỳ (99,83%)**; lệch: **13 kỳ (0,17%)**, tất cả trong giai đoạn học 2005–2016.
- Kiểm tra 2017–2022: 2.145/2.145 kỳ khớp tuyệt đối (0 ô lệch).
- Holdout 2023–2026: 1.436/1.436 kỳ khớp tuyệt đối (0 ô lệch).
- Tổng ô lệch: **79/206.604 (0,038%)**.

### Phân loại 13 kỳ lệch

1. **Chỉ khác thứ tự trong giải (11 kỳ)** — cùng tập 27 số, không ảnh hưởng phân tích theo tập:
   - 2005-12-31 (đổi chỗ G7_3/G7_4), 2008-02-05 (G4_3/G4_4), 2008-12-24 (G3_5/G3_6), 2008-12-30 (G5_5/G5_6), 2009-01-02 (G7_2/G7_3), 2009-03-15 (G3_3/G3_4), 2009-03-17 (G6_1/G6_2), 2009-12-30 (G2_1/G2_2), 2010-01-12 (G2_1/G2_2), 2011-01-01 (G5_5/G5_6 và xoay vòng G6_1–G6_3), 2011-08-04 (G5_5/G5_6).
   - Với 7 kỳ có xskt.net đối chiếu được: xskt khớp CSV ở 6 kỳ và khớp API ở 1 kỳ (2011-08-04). Vậy lệch thứ tự là khác biệt ghi chép giữa hai nguồn, không phải sai giá trị.
2. **Khác toàn bộ 27 ô (2 kỳ)**:
   - **2006-09-21**: CSV ghi trùng đúng kết quả của ngày 2006-09-25 (ĐB 37, 89, 04, …); API và Minh Ngọc cho kết quả khác (ĐB 62197 → 97; G1 86459 → 59; bảng năm của xsmb.me cũng ghi ĐB 621 97). Trang xoso.com.vn cũng ghi trùng 25/09 như CSV. Kết luận: CSV nhiều khả năng sai ở kỳ này; đây là **1 kỳ sai trong 7.652 kỳ (0,013%)**, chỉ nằm ở giai đoạn học.
   - **2006-06-17**: CSV (ĐB 81, 18, 29, …) khớp với xoso.com.vn; API, Minh Ngọc và bảng năm xsmb.me lại cho đúng cùng kết quả của ngày 2009-02-13 (ĐB 78, 71, 15, …). Hai nhóm nguồn công bố mâu thuẫn nhau; chưa có nguồn thứ ba độc lập phân xử. Ghi nhận là **xung đột nguồn chưa giải quyết**, không kết luận CSV sai; kỳ này cũng chỉ ở giai đoạn học.

### Ngày thiếu trong CSV

- API có 3 ngày quay thật trong dải lịch sử CSV nhưng CSV không có: **2009-06-09, 2011-04-26, 2011-04-27**. Cả ba được Minh Ngọc xác nhận có kết quả (ví dụ 2009-06-09 ĐB 84202, 2011-04-26 ĐB 16142, 2011-04-27 ĐB 12856).
- 98 ngày còn lại API trống, trùng các dịp nghỉ Tết và đợt dừng quay COVID-2020; không tính là thiếu.
- API có thêm kỳ **2026-12-23** (ĐB 85622, G1 82876, …) sau kỳ cuối CSV 2026-12-22; xác nhận CSV chậm 1 kỳ so với công bố.

### Đối chiếu phụ xskt.net

- 134 ngày được yêu cầu; 109 ngày lấy được (25 ngày cũ trang không theo định dạng hiện hành).
- 108 ngày có đủ cả ba nguồn; 101 ngày khớp tuyệt đối cả ba.
- 7 ngày lệch còn lại: 6 ngày chỉ khác thứ tự và xskt khớp CSV; 1 ngày (2011-08-04) xskt khớp API. Không có khác biệt giá trị mới.

## Kết luận

- CSV XSMB khớp kết quả công bố độc lập ở mức rất cao: 99,83% kỳ khớp hoàn toàn; giai đoạn kiểm tra và holdout khớp 100%.
- Sai lệch nội dung đã xác nhận chỉ ở giai đoạn học: 1 kỳ ghi trùng ngày khác (2006-09-21, sai 27 ô), 11 kỳ lệch thứ tự ghi chép trong cùng giải (không đổi tập số), 1 kỳ xung đột nguồn chưa phân xử (2006-06-17); CSV thiếu 3 kỳ quay thật (2009-06-09, 2011-04-26, 2011-04-27).
- Các sai lệch này chỉ ở quá khứ xa, không ảnh hưởng giai đoạn kiểm tra/holdout, nhưng nếu dùng dữ liệu học để ước lượng tần suất thì có sai lệch nhỏ cỡ 0,04% số ô.
- Không đổi mô hình, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase. Nếu muốn, có thể sửa 1 kỳ sai và bổ sung 3 kỳ thiếu trong CSV nguồn ở bước riêng sau khi đối chiếu thêm; chưa tự sửa dữ liệu nguồn.
