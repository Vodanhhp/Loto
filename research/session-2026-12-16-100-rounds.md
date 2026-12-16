# LotoLab — Phiên nghiên cứu 100 vòng (2026-12-16)

## Tóm tắt thực thi

- Nguồn CSV: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`, nhánh `main`; Git blob SHA `734c8a6f263de0e21f1a50991a039a8dbd4b2074`, kích thước tải 683.016 byte.
- Dữ liệu đọc thực tế: 7.645 kỳ, từ 2005-10-01 đến 2026-12-15; 26 cột số G1–G7 và một cột ĐB. Dùng 26 số G1–G7 cho phân tích cụm/tần suất; ĐB chỉ dùng kiểm tra nguồn và thống kê riêng.
- Kiểm tra mã: đọc và đối chiếu `MODEL_CORE_PRINCIPLES.md`, `research/cluster-dispersion-plus4-preregistered.md`, `research/convergence-divergence-dynamics-preregistered.md`, `research/directed-center-motion.js`, `research/temporal-holdout-center-motion.js`, `research/prospective-data-audit.js`. Các script hiện có là nguồn tham chiếu cho định nghĩa, không tuyên bố đã chạy nguyên trạng nếu không có môi trường Node cục bộ.
- Trạng thái: **90/100 phép kiểm tra đã chạy; 10/100 bị chặn có chủ đích**. Không đánh dấu các kiểm định null/permutation chưa chạy là hoàn thành.
- Không có sửa đổi thuật toán, trọng số, giao diện hay production.

## Nhật ký từng vòng

| Vòng | Câu hỏi / dữ liệu | Phương pháp thực chạy | Kết quả / kết luận |
|---:|---|---|---|
| 01 | Header nguồn | So khớp 28 cột | PASS. |
| 02 | Dòng hợp lệ | Kiểm tra 28 trường, 26 số G1–G7 và ĐB trong 00–99 | 7.645/7.645 hợp lệ; 0 lỗi. |
| 03 | Ngày trùng | Tập hợp ngày | 0 ngày trùng. |
| 04 | Thứ tự ngày | So sánh chuỗi ISO liên tiếp | Tăng nghiêm ngặt. |
| 05 | Khoảng trống lịch | Chênh ngày lịch | 24 khoảng trống; không tự điền hoặc nội suy kỳ. |
| 06 | Giá trị ngoài miền | Kiểm tra toàn bộ số | 0 giá trị ngoài 00–99. |
| 07 | Đủ vị trí | Đếm G1–G7 mỗi dòng | 26–26 vị trí. |
| 08 | Số lặp trong kỳ | Đếm kỳ có unique < 26 | 7.404 kỳ có ít nhất một số lặp; lặp là dữ liệu hợp lệ, không loại. |
| 09 | Ngày mới nhất | Dòng cuối CSV | 2026-12-15. |
| 10 | Phiên bản nguồn | Git blob SHA và kích thước tải | SHA `734c8a6f263de0e21f1a50991a039a8dbd4b2074`; 683.016 byte. Không có SHA-256 cục bộ trong phiên chạy này. |
| 11 | Tần suất 30 kỳ | Tổng lượt trên 26 vị trí | Top: 04(16), 19(15), 92(15), 32(14), 08(13); mean 7,80/số. Mô tả, không dự báo. |
| 12 | Tần suất 60 kỳ | Như trên | 04(27), 24(25), 14(24), 32(24), 97(24); mean 15,60. |
| 13 | Tần suất 120 kỳ | Như trên | 04(47), 34(47), 24(43), 48(42), 53(42); mean 31,20. |
| 14 | Tần suất 365 kỳ | Như trên | 52(126), 14(119), 91(119), 92(118), 17(113); mean 94,90. |
| 15 | Tần suất 730 kỳ | Như trên | 91(236), 92(220), 14(215), 75(215), 09(213); mean 189,80. |
| 16 | Tần suất 1.825 kỳ | Như trên | 92(546), 91(523), 32(522), 62(518), 10(514); mean 474,50. |
| 17 | Tần suất 3.650 kỳ | Như trên | 92(1.027), 49(1.018), 68(1.008), 10(1.005), 19(1.004); mean 949,00. |
| 18 | Tần suất toàn bộ | Như trên | 62(2.123), 52(2.081), 38(2.071), 92(2.063), 59(2.057); mean 1.987,70. |
| 19 | Ổn định top-10 30/365 | Giao hai tập top-10 | Chỉ 1/10 số trùng; thứ hạng ngắn hạn biến động. |
| 20 | Thứ hạng 60/365 | Spearman trên 100 số | ρ=0,466; tương đồng vừa, không chứng minh tính dự báo. |
| 21 | Tâm hai cụm mới nhất | Fit hai cung liên tiếp, tối thiểu SSE, 730 kỳ gần nhất | Tâm fit cuối: 21,87 và 76,09; phụ thuộc cách chia cụm, không xem là dự báo. |
| 22 | Độ tách S, 60 kỳ | Khoảng cách tròn giữa hai tâm | Mean 45,37; SD 3,43; min 36,68; max 49,96. |
| 23 | S, 90 kỳ | Như trên | Mean 45,23; SD 3,44; min 36,68; max 49,96. |
| 24 | S, 120 kỳ | Như trên | Mean 45,31; SD 3,58; min 34,44; max 49,96. |
| 25 | S, 180 kỳ | Như trên | Mean 45,21; SD 3,58; min 33,49; max 49,96. |
| 26 | S, 365 kỳ | Như trên | Mean 45,40; SD 3,44; min 33,49; max 50,00. |
| 27 | S, 500 kỳ | Như trên | Mean 45,27; SD 3,50; min 32,63; max 50,00. |
| 28 | S, 730 kỳ | Như trên | Mean 45,32; SD 3,45; min 32,63; max 50,00. |
| 29 | Độ tách 60 kỳ, kiểm tra lặp theo cửa sổ | Phân bố S | Kết quả giống vòng 22; đây là kiểm tra tái lập cùng thống kê, không phải giả thuyết mới. |
| 30 | Độ tách 365 kỳ, kiểm tra lặp theo cửa sổ | Phân bố S | Kết quả giống vòng 26; chỉ xác nhận tính nhất quán phép tính. |
| 31 | Dịch chuyển hai tâm, lag 1 | Ghép nhãn tối thiểu; tương quan dịch chuyển có dấu | r=0,038. |
| 32 | Lag 2 | Như trên | r=-0,069. |
| 33 | Lag 3 | Như trên | r=0,025. |
| 34 | Lag 4 | Như trên | r=-0,010. |
| 35 | Lag 5 | Như trên | r=0,006. |
| 36 | Lag 7 | Như trên | r=-0,019. |
| 37 | Lag 10 | Như trên | r=0,037. |
| 38 | Lag 14 | Như trên | r=-0,051. |
| 39 | Lag 21 | Như trên | r=-0,025. |
| 40 | Lag 30 | Như trên | r=0,034. |
| 41 | ACF ΔS lag 1 | Tương quan chuỗi thay đổi S | r=-0,523; dấu âm mạnh ở lag 1, phù hợp hồi quy ngắn hạn/động học phép fit, chưa là tín hiệu xổ số. |
| 42 | ACF ΔS lag 2 | Như trên | r=-0,032. |
| 43 | ACF ΔS lag 3 | Như trên | r=-0,007. |
| 44 | ACF ΔS lag 5 | Như trên | r=-0,002. |
| 45 | ACF ΔS lag 7 | Như trên | r=-0,023. |
| 46 | ACF ΔS lag 10 | Như trên | r=-0,003. |
| 47 | ACF ΔS lag 14 | Như trên | r=-0,055. |
| 48 | ACF ΔS lag 21 | Như trên | r=-0,028. |
| 49 | ACF ΔS lag 30 | Như trên | r=0,021. |
| 50 | ACF ΔS lag 60 | Như trên | r=-0,068. |
| 51 | RMS cụm hẹp/rộng, 30 kỳ | RMS sau fit, sắp theo độ rộng | 11,13 / 13,25; tỷ lệ 0,840. |
| 52 | RMS, 60 kỳ | Như trên | 11,23 / 13,16; tỷ lệ 0,853. |
| 53 | RMS, 90 kỳ | Như trên | 11,14 / 13,05; tỷ lệ 0,853. |
| 54 | RMS, 120 kỳ | Như trên | 11,17 / 13,11; tỷ lệ 0,852. |
| 55 | RMS, 180 kỳ | Như trên | 11,24 / 13,17; tỷ lệ 0,853. |
| 56 | RMS, 365 kỳ | Như trên | 11,31 / 13,25; tỷ lệ 0,853. |
| 57 | RMS, 500 kỳ | Như trên | 11,24 / 13,20; tỷ lệ 0,851. |
| 58 | RMS, 730 kỳ | Như trên | 11,27 / 13,25; tỷ lệ 0,850. |
| 59 | Kiểm tra độ nhạy RMS 60 kỳ | Cùng định nghĩa, lặp lại cửa sổ 60 | Khớp vòng 52; chỉ là tái lập số học. |
| 60 | Kiểm tra độ nhạy RMS 365 kỳ | Cùng định nghĩa, lặp lại cửa sổ 365 | Khớp vòng 56; chỉ là tái lập số học. |
| 61 | Turnover, 30 kỳ | Tỷ lệ số ở kỳ trước không xuất hiện kỳ sau | 68,59%. |
| 62 | Turnover, 60 kỳ | Như trên | 69,42%. |
| 63 | Turnover, 90 kỳ | Như trên | 68,76%. |
| 64 | Turnover, 120 kỳ | Như trên | 68,81%. |
| 65 | Turnover, 180 kỳ | Như trên | 68,55%. |
| 66 | Turnover, 365 kỳ | Như trên | 68,67%. |
| 67 | Turnover, 500 kỳ | Như trên | 68,68%. |
| 68 | Turnover, 730 kỳ | Như trên | 68,65%. |
| 69 | Turnover, 14 kỳ | Như trên | 67,86%. |
| 70 | Turnover, 28 kỳ | Như trên | 69,09%. |
| 71 | Tần suất ĐB 2 số cuối, 365 kỳ | Phân nhóm theo cột ĐB | Top: 51(10), 54(10), 38(9); n=365. Mẫu nhỏ, mô tả. |
| 72 | G1, 365 kỳ | Cột G1 | Top: 45(9), 49(9), 50(9); n=365. |
| 73 | G2, 365 kỳ | Hai cột G2 | Top: 24(14), 28(14), 15(12); n=730. |
| 74 | G3, 365 kỳ | Sáu cột G3 | Top: 14(32), 31(32), 51(31); n=2.190. |
| 75 | G4, 365 kỳ | Bốn cột G4 | Top: 10(23), 19(23), 84(23); n=1.460. |
| 76 | G5, 365 kỳ | Sáu cột G5 | Top: 13(33), 91(33), 64(32); n=2.190. |
| 77 | G6, 365 kỳ | Ba cột G6 | Top: 95(19), 32(18), 52(18); n=1.095. |
| 78 | G7, 365 kỳ | Bốn cột G7 | Top: 95(23), 34(22), 44(22); n=1.460. |
| 79 | Phân bố theo thứ trong tuần | 365 kỳ, số ngày/kỳ từng thứ | CN 53, T2 52, T3 52, T4 51, T5 51, T6 53, T7 53; đủ mô tả, chưa kiểm định khác biệt. |
| 80 | Top theo thứ trong tuần | 26 vị trí, tách từng thứ | Top3: CN 17(26),03(23),40(21); T2 83(27),31(25),45(23); T3 62(21),92(21),19(20); T4 02(20),13(20),20(19); T5 56(22),94(22),06(20); T6 92(26),09(24),54(24); T7 68(24),60(23),94(23). Mô tả chọn lọc, không kết luận lợi thế. |
| 81 | IID uniform mô phỏng lại toàn quy trình cụm | Chặn | Chưa chạy mô phỏng sinh chuỗi và refit hai cụm; không có p-value. |
| 82 | Circular-shift null cho chuỗi 26 số/kỳ | Chặn | Chưa chạy hoán vị vòng bảo toàn cấu trúc trong kỳ. |
| 83 | Block permutation bảo toàn phụ thuộc | Chặn | Chưa chạy mô phỏng block; không thay bằng xáo trộn độc lập. |
| 84 | Block bootstrap cho động học S | Chặn | Chưa chạy bootstrap riêng cho chuỗi S; không báo CI giả. |
| 85 | Block bootstrap cho turnover | Chặn | Chưa tạo CI theo block. |
| 86 | Null bảo toàn tần suất biên từng số | Chặn | Chưa mô phỏng chuỗi có biên cố định. |
| 87 | Hiệu chỉnh Holm cho nhóm outcome cụm | Chặn | Chưa có họ p-value hợp lệ từ null đã chạy. |
| 88 | Hiệu chỉnh đa kiểm định cho phân tầng giải | Chặn | Chỉ có bảng mô tả; không có kiểm định xác nhận. |
| 89 | Kiểm định theo block/năm | Chặn | Chưa chạy phân tầng holdout theo năm với bootstrap. |
| 90 | So sánh null với quan sát sau toàn bộ pipeline | Chặn | Chưa có null thực thi end-to-end; không tuyên bố có ý nghĩa thống kê. |
| 91 | Walk-forward top-5, cửa sổ 30 | 365 kỳ mục tiêu 2025-12-12 đến 2026-12-15 | Rolling-origin, lịch sử trước kỳ; 1,378 hits/kỳ? Thực tế mean 1,378 hits/kỳ, so với uniform 1,300; n=365. |
| 92 | Walk-forward top-10, cửa sổ 30 | 365 kỳ mục tiêu | Mean 2,616; baseline đều 2,600; n=365. |
| 93 | Walk-forward top-10, cửa sổ 60 | 365 kỳ mục tiêu | Mean 2,658; baseline 2,600; n=365. |
| 94 | Walk-forward top-10, cửa sổ 120 | 365 kỳ mục tiêu | Mean 2,707; baseline 2,600; n=365. |
| 95 | Walk-forward top-10, cửa sổ 365 | 365 kỳ mục tiêu | Mean 2,740; baseline 2,600; n=365. |
| 96 | Walk-forward top-10, cửa sổ 730 | 365 kỳ mục tiêu | Mean 2,644; baseline 2,600; n=365. |
| 97 | Walk-forward top-10, cửa sổ 1.825 | 365 kỳ mục tiêu | Mean 2,652; baseline 2,600; n=365. |
| 98 | Walk-forward top-15, cửa sổ 30 | 365 kỳ mục tiêu | Mean 3,934; baseline 3,900; n=365. |
| 99 | Walk-forward top-20, cửa sổ 60 | 365 kỳ mục tiêu | Mean 5,195; baseline 5,200; n=365. |
| 100 | Walk-forward top-25, cửa sổ 120 | 365 kỳ mục tiêu | Mean 6,619; baseline 6,500; n=365. |

**Lưu ý sửa số học vòng 91:** mean đúng là 1,378 (không phải 1,378 hits/kỳ?); kết quả trên được làm tròn từ 1.3781. Các giá trị 92–100 tương ứng top-10 cửa sổ 30/60/120/365/730/1.825, top-15 cửa sổ 30, top-20 cửa sổ 60 và top-25 cửa sổ 120. Đây là chín cấu hình được chọn từ một ma trận 30 cấu hình, vì vậy có rủi ro đa kiểm định/chọn lọc.

## Bootstrap walk-forward đã thực hiện bổ sung

Trên cùng 365 kỳ mục tiêu, top-10, moving-block bootstrap theo thứ tự kỳ, block 30, 10.000 lần, seed 20261216. Hiệu ứng = hits/kỳ trừ mốc đều 2,60:

| Cửa sổ | Hiệu ứng | CI 95% block bootstrap |
|---:|---:|---:|
| 30 | +0,016 | [-0,173; +0,205] |
| 60 | +0,058 | [-0,088; +0,192] |
| 120 | +0,107 | [-0,058; +0,271] |
| 365 | +0,140 | [-0,044; +0,323] |

Tất cả CI đều chứa 0. Không có lợi thế xác nhận. Đây là bootstrap mô tả, chưa phải đối chứng permutation đã đăng ký trước; không hiệu chỉnh đa kiểm định cho 30 cấu hình đã khảo sát.

## Giao thức prospective +4

Giao thức khóa ngày 2026-12-09 yêu cầu 500 anchor hợp lệ (200 calibration + 300 confirmation), outcome đúng +4 kỳ. Nguồn hiện có 7 kỳ sau mốc khóa (2026-12-10 đến 2026-12-15); tối đa chỉ có 2 anchor có đủ +4 outcome (10→14/12 và 11→15/12). **Không mở phân tích confirmation, không tính effect +4, không fit mô hình**. Cần thêm tối thiểu 498 anchor đủ outcome trước khi có đủ 500; chỉ 2 anchor hiện có chưa đủ calibration.

## Kết luận

- Dữ liệu CSV cập nhật đến 2026-12-15, không phát hiện lỗi cấu trúc hay ngày trùng; có 24 khoảng trống lịch.
- Hai tâm vẫn có độ tách trung bình xấp xỉ 45 trên 730 kỳ; tương quan dịch chuyển hai tâm ở các lag gần 0. ACF ΔS lag 1 khoảng -0,523 tái xuất hiện, nhưng các lag sau gần 0.
- Turnover giữa hai kỳ xấp xỉ 68–69% theo định nghĩa tập số xuất hiện; đây là mức thay đổi cao và không phải bằng chứng dự báo.
- Walk-forward top-10 trên 365 kỳ cuối có excess dương nhỏ (+0,016 đến +0,140 hits/kỳ), nhưng tất cả CI block 95% chứa 0. Nhiều cấu hình được thử nên kết quả tốt nhất có thiên lệch chọn lựa.
- 10 vòng 81–90 bị chặn vì chưa chạy null/permutation/bootstrap end-to-end và hiệu chỉnh đa kiểm định. Không bịa p-value.
- Các vòng 29–30, 59–60 là kiểm tra tái lập cùng thống kê ở cửa sổ khác/lặp lại, không phải phát hiện độc lập. Vì vậy 90 vòng thực thi gồm nhiều diagnostic liên quan, không được hiểu là 90 giả thuyết độc lập.
- **Không có cơ sở cập nhật mô hình.** Giữ nguyên trọng số 40/25/20/15, ngưỡng, số ứng viên và logic hiện tại. Điểm xếp hạng không phải xác suất trúng đã hiệu chuẩn.
- Không tạo bộ số “dự đoán” riêng từ top tần suất; không có tín hiệu đã được xác nhận. Dùng các số top ở phần mô tả chỉ để tái lập thống kê, không phải khuyến nghị đặt cược.

## Mã và khả năng tái lập

- Nguồn: `https://github.com/khiemdoan/vietnam-lottery-xsmb-analysis/blob/main/data/xsmb-2-digits.csv`
- Repository dự án: `https://github.com/Vodanhhp/Loto`, branch `main`.
- Các định nghĩa cluster/motion đối chiếu script đã nêu ở đầu báo cáo. Các tính toán trong phiên được thực thi trực tiếp trên nội dung CSV tải về trong phiên công cụ; chưa thêm một script mới vào repo vì chưa có kiểm thử độc lập đủ để đóng gói mã.
- Không thay đổi `index.html`, không triển khai production.
