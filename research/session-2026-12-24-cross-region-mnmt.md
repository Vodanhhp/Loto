# LotoLab — Kết quả miền Nam/Trung cùng ngày có báo trước miền Bắc không (24/12/2026)

**Trạng thái:** nghiên cứu mới, có chia thời gian; không thay đổi mô hình dự đoán hay giao diện.

## Câu hỏi

XSMN (quay ~16h10) và XSMT (quay ~17h15) cùng ngày có giúp dự đoán XSMB (quay ~18h15) không? Kiểm tra niềm tin "lô miền Nam báo miền Bắc".

## Dữ liệu và cách chia

- XSMB: CSV `khiemdoan/vietnam-lottery-xsmb-analysis`, 7.652 kỳ đến 2026-12-22; mỗi kỳ 27 kết quả.
- XSMN/XSMT: thu thập từ xskt.net theo từng ngày, 2024-01-01 → 2026-12-22 (2.174 trang, 1 ngày lỗi phân tích 2025-04-20 miền Trung); mỗi ngày lấy tất cả giải của các đài, quy về 2 chữ số cuối. Mã thu thập: `research/scrape-xskt-2026-12-24.js`; SHA-256 tệp dữ liệu `73a38bba...4c0ddac` (873 KB).
- Khớp ngày đủ 3 miền: 1.074 ngày. Chia cố định: **học** 2024 (362 ngày); **kiểm tra** 2025 (360 ngày); **holdout** 2026-01-01 → 2026-12-22 (352 ngày).
- Kiểm tra chéo với CSV mở (aloha123890/vietnam-lottery, 2025-08 → 2026-12): MN khớp tuyệt đối 490/502 ngày, MT 484/502 ngày. Các ngày lệch chỉ khác 1 số, có thể do khác biệt ghi nhận giữa hai nguồn.

## Kiểm định

- **Lift**: tỷ lệ số trong tập nguồn (MN hôm nay, MT hôm nay, hợp MN∪MT, hoặc giao MN∩MT) xuất hiện trong 27 kết quả XSMB tối cùng ngày, so với mốc 23,7657% mỗi số. Chênh lệch/kỳ = số trúng − kích thước tập × 0,237657.
- **Top 10**: chọn 10 số theo tần suất trong kết quả MN/MT cùng ngày (hoà theo số nhỏ trước). `both_present_top10` ưu tiên số có mặt ở cả MN và MT. Mốc 2,3766 số/kỳ.
- CI bootstrap khối vòng tròn 30 ngày, 2.000 lần. Hiệu chỉnh Bonferroni cho 27 so sánh (9 kiểm định × 3 giai đoạn, gồm cả đối chứng).

## Kết quả lift

| Tập nguồn | Giai đoạn | Cỡ tập TB | Tỷ lệ trúng | Chênh/kỳ | CI 95% | p |
|---|---|---:|---:|---:|---|---:|
| MN cùng ngày | Kiểm tra | 43,15 | 24,20% | +0,190 | [−0,052; +0,431] | 0,12 |
| MN cùng ngày | Holdout | 43,03 | 23,67% | −0,040 | [−0,266; +0,187] | 0,73 |
| MT cùng ngày | Kiểm tra | 35,32 | 23,87% | +0,036 | [−0,183; +0,255] | 0,75 |
| MT cùng ngày | Holdout | 35,26 | 23,97% | +0,074 | [−0,128; +0,276] | 0,47 |
| MN ∪ MT | Kiểm tra | 63,09 | 24,11% | +0,218 | [−0,022; +0,457] | 0,075 |
| MN ∪ MT | Holdout | 63,28 | 23,87% | +0,067 | [−0,165; +0,299] | 0,57 |
| MN ∩ MT | Kiểm tra | 15,38 | 23,82% | +0,008 | [−0,155; +0,170] | 0,92 |
| MN ∩ MT | Holdout | 15,02 | 23,54% | −0,033 | [−0,184; +0,117] | 0,66 |

- Mốc ngẫu nhiên 23,7657%. Học 2024: MN −0,077 (p = 0,51), MT −0,099 (p = 0,38), MN∪MT −0,042 (p = 0,73), MN∩MT −0,133 (p = 0,10).
- Theo năm: MN∪MT lần lượt 2024 −0,042; 2025 +0,218; 2026 +0,067. Không giữ được mức dương 2025.

## Kết quả mô hình Top 10

| Mô hình | Kiểm tra: trúng/kỳ | Chênh | CI 95% | p | Holdout: trúng/kỳ | Chênh | CI 95% | p |
|---|---:|---:|---|---:|---:|---:|---|---:|
| mn_top10 | 2,4806 | +0,104 | [−0,037; +0,245] | 0,15 | 2,3494 | −0,027 | [−0,166; +0,112] | 0,70 |
| mt_top10 | 2,4167 | +0,040 | [−0,098; +0,178] | 0,57 | 2,3438 | −0,033 | [−0,167; +0,102] | 0,63 |
| mnmt_combined_top10 | 2,4694 | +0,093 | [−0,042; +0,228] | 0,18 | 2,2699 | −0,107 | [−0,244; +0,030] | 0,13 |
| both_present_top10 | 2,4194 | +0,043 | [−0,093; +0,178] | 0,54 | 2,3665 | −0,010 | [−0,143; +0,122] | 0,88 |
| fixed_00_09 (đối chứng) | 2,4028 | +0,026 | [−0,111; +0,164] | 0,71 | 2,3068 | −0,070 | [−0,207; +0,067] | 0,32 |

- Học 2024: mn_top10 −0,031; mt_top10 −0,009; mnmt_combined −0,020; both_present −0,098.
- Không mô hình nào dương có ý nghĩa ở cả kiểm tra và holdout. p nhỏ nhất toàn bộ 27 so sánh là 0,0747 (`mn_union_mt` kiểm tra); sau Bonferroni = 1,00.

## Kết luận

- Không có bằng chứng kết quả miền Nam/Trung cùng ngày báo trước miền Bắc. Tỷ lệ trúng nằm quanh mốc ngẫu nhiên ở cả kiểm tra và holdout.
- Giới hạn: lịch sử MN/MT chỉ 3 năm (2024–2026), holdout 352 ngày. Với mẫu này, hiệu ứng nhỏ hơn khoảng ±0,2 số/kỳ (lift) hoặc ±0,15 số/kỳ (Top 10) chưa loại trừ được. Dữ liệu khớp 97–98% ngày với nguồn mở thứ hai; chênh lệch chỉ 1 số/ngày.
- Không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
