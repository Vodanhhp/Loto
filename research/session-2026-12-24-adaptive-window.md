# LotoLab — Chọn thích nghi theo cửa sổ trượt "theo phương pháp đang ăn" (24/12/2026)

**Trạng thái:** nghiên cứu mới, có chia thời gian; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

Nếu mỗi kỳ chọn phương pháp có kết quả tốt nhất trong một cửa sổ trượt gần đây rồi áp dụng cho kỳ kế tiếp, lựa chọn thích nghi đó có vượt mốc ngẫu nhiên không? Hay kết quả chỉ là nhiễu?

## Dữ liệu và cách làm

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ (ĐB + G1–G7).
- Mã: `node research/adaptive-window-2026-12-24.js path/to/xsmb-2-digits.csv` (khoảng 25 giây).
- Chia thời gian cố định: **học** 2005-10-01 → 2016-12-31; **kiểm tra** 2017-01-01 → 2022-12-31; **holdout** 2023-01-01 → 2026-12-22.
- Chỉ dùng dữ liệu trước kỳ mục tiêu. Mọi giai đoạn đều là ngoài mẫu theo thời gian.

### 10 phương pháp trong nhóm chọn

1–8. Tám quy tắc "cầu" dân gian đã khóa trước ở nghiên cứu 24/12: `de_dao`, `de_bo`, `de_bong_am`, `de_tong_bo`, `de_cham`, `de_dau_duoi`, `tong_db_g1`, `pascal_db_g1`.

9. `hot10_30`: 10 số xuất hiện nhiều nhất trong 30 kỳ trước (hoà theo số nhỏ trước).
10. `gap10`: 10 số lâu chưa xuất hiện nhất tính đến trước kỳ mục tiêu.

Outcome từng kỳ: số khác nhau trong tập ứng viên xuất hiện trong 27 kết quả. Mốc ngẫu nhiên riêng từng kỳ: |S| × 23,7657%. Hiệu số = thực tế − mốc.

### Quy tắc thích nghi

- Với mỗi cửa sổ W ∈ {60, 120, 250} kỳ ngay trước kỳ t, tính hiệu số trung bình của từng phương pháp trong W kỳ đó.
- `follow`: chọn phương pháp có hiệu số cửa sổ cao nhất. `anti`: chọn phương pháp thấp nhất. `random`: chọn ngẫu nhiên (seed cố định). `random` là mốc trung tính cho việc chọn.
- Hai cách chấm điểm: `raw` = hiệu số trung bình; `tstat` = hiệu số trung bình chia sai số chuẩn trong cửa sổ (để phương pháp ít biến động không bị lấn át).

## Kết quả chính

Chênh lệch = hiệu số/kỳ so với mốc ngẫu nhiên; CI 95% theo sai số chuẩn (CI bootstrap khối 30 kỳ gần tương đương, xem JSON).

| Cửa sổ / cách chấm | Chiến lược | Kiểm tra 2017–2022: chênh | p | Holdout 2023–2026: chênh | CI 95% holdout | p |
|---|---|---:|---:|---:|---|---:|
| W60 raw | follow | +0,0279 | 0,40 | +0,0407 | [−0,0370; +0,1184] | 0,30 |
| W60 raw | anti | +0,0106 | 0,74 | +0,0389 | [−0,0332; +0,1109] | 0,29 |
| W60 raw | random | +0,0200 | 0,45 | +0,0185 | [−0,0444; +0,0815] | 0,56 |
| W60 tstat | follow | +0,0310 | 0,25 | +0,0180 | [−0,0501; +0,0861] | 0,60 |
| W60 tstat | anti | +0,0084 | 0,75 | +0,0288 | [−0,0293; +0,0869] | 0,33 |
| W120 raw | follow | +0,0321 | 0,34 | +0,0290 | [−0,0513; +0,1093] | 0,48 |
| W120 raw | anti | +0,0107 | 0,74 | +0,0209 | [−0,0543; +0,0961] | 0,59 |
| W120 raw | random | −0,0209 | 0,44 | −0,0251 | [−0,0843; +0,0342] | 0,41 |
| W120 tstat | follow | 0,0000 | 1,00 | −0,0258 | [−0,0910; +0,0393] | 0,44 |
| W120 tstat | anti | +0,0110 | 0,68 | +0,0391 | [−0,0228; +0,1009] | 0,22 |
| W250 raw | follow | −0,0140 | 0,68 | +0,0141 | [−0,0631; +0,0913] | 0,72 |
| W250 raw | anti | +0,0489 | 0,13 | −0,0052 | [−0,0794; +0,0691] | 0,89 |
| W250 raw | random | +0,0166 | 0,53 | +0,0346 | [−0,0276; +0,0969] | 0,28 |
| W250 tstat | follow | +0,0222 | 0,42 | −0,0230 | [−0,0876; +0,0416] | 0,49 |
| W250 tstat | anti | +0,0486 | 0,068 | −0,0164 | [−0,0790; +0,0461] | 0,61 |
| W250 tstat | random | +0,0166 | 0,53 | +0,0346 | [−0,0276; +0,0969] | 0,28 |

- Giai đoạn học: mọi chiến lược follow/anti đều quanh 0; giá trị lớn nhất là +0,0295 (W250 tstat anti, p = 0,14). Không có dấu hiệu tín hiệu ngay cả trong mẫu học.
- Không có ô nào trong 54 so sánh (3 cửa sổ × 2 cách chấm × 3 chiến lược × 3 giai đoạn) có CI 95% không chứa 0. p nhỏ nhất là 0,068 (W250 tstat anti, kiểm tra); sau Bonferroni 54 so sánh, p hiệu chỉnh = 1,00.
- `follow` không tốt hơn `random` một cách nhất quán. Ở W60 và W120, `follow` holdout hơi cao hơn `random` nhưng CI chồng nhau lớn; ở W250 tstat, `follow` holdout âm.
- Kích thước tập trung bình của `follow` (15–19 số) cao hơn `random` (khoảng 9,6 số) vì nhóm chọn thiên về các phương pháp có tập lớn (như `de_cham`), nhưng hiệu số đã trừ mốc theo kích thước nên lợi thế không tăng theo.

### Quan hệ giữa cửa sổ quá khứ và kỳ kế tiếp

- Tương quan Pearson giữa hiệu số trung bình cửa sổ và hiệu số kỳ kế tiếp, gộp 10 phương pháp:
  - W60: học r = −0,0150 (p = 0,003, danh nghĩa âm nhẹ); kiểm tra r = −0,0028 (p = 0,68); holdout r = −0,0117 (p = 0,16).
  - W120: học r = −0,0055; kiểm tra r = −0,0026; holdout r = −0,0127 (mọi p ≥ 0,13).
  - W250: học r = −0,0026; kiểm tra r = −0,0089; holdout r = −0,0087 (mọi p ≥ 0,19).
- Kết quả cho thấy "đang ăn" trong quá khứ gần như không dự báo kỳ kế tiếp; nếu có thì hơi ngược dấu và rất nhỏ.

### Từng phương pháp đơn lẻ (tham chiếu)

- Holdout: `hot10_30` +0,0614 (p = 0,064; CI [−0,0036; +0,1265]); `de_dau_duoi` +0,0576 (p = 0,19); `de_bo` +0,0267 (p = 0,21); các phương pháp còn lại gần 0 hoặc âm.
- `hot10_30` dương ở cả ba giai đoạn (học +0,0350; kiểm tra +0,0379; holdout +0,0614) nhưng không giai đoạn nào có CI vượt 0 và p nhỏ nhất là 0,064; đây là tín hiệu yếu, cần theo dõi nếu xuất hiện ổn định trên dữ liệu mới, chưa đủ chuẩn để thay đổi mô hình.
- Đối chứng cố định 00–09: học +0,0423 (p = 0,037), kiểm tra −0,0195, holdout −0,0541 (p = 0,12).

## Kết luận

- Chọn thích nghi theo cửa sổ trượt không vượt mốc ngẫu nhiên một cách ổn định; hiệu số quá khứ không dự báo kỳ kế tiếp.
- Không đổi mô hình, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Nếu muốn theo dõi tiếp, ứng viên duy nhất đáng ghi chú là `hot10_30` (dương nhẹ cả ba giai đoạn nhưng chưa có ý nghĩa thống kê); chỉ nên khóa sổ theo dõi tiến cứu nếu nó tái xuất hiện trên các kỳ mới.
