# LotoLab — phiên nghiên cứu 100 vòng, cập nhật 26/12/2026

## Quy tắc, nguồn và giới hạn
- Repo `Vodanhhp/Loto`, branch `main`; đã đọc `MODEL_CORE_PRINCIPLES.md` (SHA `ea8496972917e5464173dc21b028e72dd61872a2`), research log và master ledger.
- Không tìm thấy preregistration tại `research/preregistration.md`; không tự dựng lại protocol. Giữ nguyên định nghĩa/mốc nền đang ghi trong các hồ sơ hiện hành.
- Nguồn dữ liệu chính: `data/xsmb-2-digits.csv` trên main, blob SHA `07ebb1d2c168e8bbff667151cbb310fc388ef428`, 684.175 byte ASCII, 7.658 kỳ, 2005-10-01–2026-12-25, 28 cột.
- Audit thực thi: 0 dòng lỗi; 0 ngày trùng; 22 khoảng trống lịch, tổng 98 ngày lịch không có bản ghi. Không nội suy.
- CSV đã bao gồm ngày 24 và 25/12, không bao gồm 26/12.
- Kết quả 26/12 được đối chiếu độc lập trên hai trang hiển thị đủ 27 giải: KQXOSOBET (cập nhật 18:35) và XSMB.com.se. Dữ liệu này chỉ dùng chấm prospective, không tự chèn vào CSV canonical.
- Đã chạy lại 27 vòng: 01–20 và 91–97. Các vòng khác giữ nguyên hồ sơ lịch sử, không tuyên bố tái chạy trong phiên. Tally tổng vẫn 85 đánh giá, 14 bị chặn, 1 không áp dụng.

## 01–10 — nguồn / phiên bản / ngày / tính đầy đủ
| Vòng | Câu hỏi, phương pháp | Kết quả / kết luận |
|---:|---|---|
| 01 | Có đọc đúng nguồn chính của repo? | Có: `data/xsmb-2-digits.csv`, main. |
| 02 | Định danh snapshot? | Blob `07ebb1d2c168e8bbff667151cbb310fc388ef428`, 684.175 byte. |
| 03 | Số kỳ? | 7.658. |
| 04 | Phạm vi ngày? | 2005-10-01 đến 2026-12-25. |
| 05 | Schema? | 28 cột: ngày, ĐB và 26 vị trí G1–G7. |
| 06 | Dòng/giá trị lỗi? | 0; mọi giá trị là số nguyên 00–99. |
| 07 | Ngày trùng/không tăng? | 0. |
| 08 | Số khoảng trống lịch? | 22. |
| 09 | Tổng ngày lịch khuyết? | 98; không đồng nghĩa có 98 kỳ quay bị mất. |
| 10 | Freshness/đối chiếu? | CSV đến 25/12. 26/12 được xác nhận bởi hai bảng đủ 27 giải bên ngoài; chưa nhập vào CSV chuẩn. |

## 11–20 — baseline hiện diện Top-10, nhiều cửa sổ
Đếm số kỳ có mặt của từng số trong tập **unique(ĐB + 26 vị trí)**, mỗi kỳ tối đa 1 lần/số. Đây là frequency ranking, không phải xác suất hiệu chuẩn.

| Vòng | Cửa sổ | Top-10 theo số lần hiện diện |
|---:|---:|---|
| 11 | 30 | 04(14), 32(13), 08(12), 93(12), 97(12), 19(11), 42(11), 71(11), 01(10), 03(10) |
| 12 | 60 | 04(24), 32(23), 24(22), 52(21), 01(20), 97(20), 08(19), 14(19), 23(19), 48(19) |
| 13 | 120 | 04(41), 48(39), 52(38), 24(37), 34(37), 75(37), 14(36), 37(35), 53(35), 70(35) |
| 14 | 365 | 52(112), 91(108), 14(102), 48(99), 94(99), 13(98), 17(98), 32(97), 51(97), 83(97) |
| 15 | 730 | 91(209), 92(199), 14(196), 09(194), 68(193), 13(191), 62(191), 95(191), 32(190), 54(190) |
| 16 | 1.825 | 92(487), 91(473), 13(470), 52(470), 32(465), 79(465), 95(460), 43(457), 49(456), 62(456) |
| 17 | 7.658 | 38(1.916), 62(1.902), 52(1.900), 36(1.882), 66(1.880), 54(1.878), 64(1.877), 76(1.876), 95(1.875), 22(1.873) |
| 18 | 27 slot/kỳ | 7.658×27 = 206.766 slot thô; tần suất Top-10 dùng hiện diện unique/kỳ. |
| 19 | Ổn định Top-10 liền kề | 30–60: 5 chung, Jaccard .3333; 60–120: 5, .3333; 120–365: 3, .1765; 365–730: 4, .2500; 730–1825: 6, .4286; 1825–all: 3, .1765. |
| 20 | Mốc nền | `10×(1−0.99^27)=2.3765728565` số khác nhau kỳ vọng trong Top-10 dưới mô hình 27 phép rút độc lập đều 00–99. Xấp xỉ null; không phải xác suất một số cụ thể. |

## 91–97 — walk-forward 1.000 kỳ cuối
- Kỳ đánh giá: 2024-03-23 đến 2026-12-25.
- Tại mỗi kỳ, Top-10 chỉ dùng dữ liệu trước kỳ mục tiêu.
- Outcome: số khác nhau trong Top-10 xuất hiện trong 27 slot ĐB + G1–G7.
- CI là circular moving-block bootstrap, block 30, 10.000 lần, seed 20261226; CI khám phá chưa hiệu chỉnh family-wise.

| Vòng | Cửa sổ | Hits/kỳ | Chênh baseline 2.37657 | CI95% phần chênh |
|---:|---:|---:|---:|---:|
| 91 | 30 | 2.469 | +0.09243 | [+0.01643; +0.17043] |
| 92 | 60 | 2.417 | +0.04043 | [−0.04857; +0.12843] |
| 93 | 120 | 2.448 | +0.07143 | [−0.01057; +0.16143] |
| 94 | 365 | 2.403 | +0.02643 | [−0.06357; +0.11643] |
| 95 | 730 | 2.352 | −0.02457 | [−0.10357; +0.05543] |
| 96 | 1.825 | 2.316 | −0.06057 | [−0.13157; +0.01043] |
| 97 | Toàn lịch sử | 2.321 | −0.05557 | [−0.14457; +0.03843] |

Cửa sổ 30 vẫn dương trong mẫu đánh giá, nhưng là lựa chọn trong nhiều cửa sổ; CI bootstrap đơn lẻ không giải quyết data snooping, dependence do quy trình chọn cấu hình, hoặc hiệu chỉnh family-wise. Chưa có xác nhận holdout độc lập. Không đổi trọng số.

## Chấm kỳ 26/12/2026 — prospective, không phải vòng mới
Hai nguồn độc lập hiển thị cùng 27 kết quả:
- ĐB 89936; G1 48963; G2 39170, 13702; G3 62363, 96886, 26756, 05566, 42899, 77576; G4 8014, 4060, 2735, 1451; G5 4553, 6276, 4978, 2280, 3150, 3816; G6 983, 781, 393; G7 23, 06, 49, 69.
- Hai chữ số cuối: `36,63,70,02,63,86,56,66,99,76,14,60,35,51,53,76,78,80,50,16,83,81,93,23,06,49,69`; 25 số khác nhau.
- Ứng viên Top-10 cửa sổ 30 khóa từ CSV đến 25/12: `04,32,08,93,97,19,42,71,01,03`.
- Giao với kết quả 26/12: `93`, tức 1/10 ứng viên có mặt. Đây là một kỳ, không đủ kết luận và không thay đổi mô hình.
- Không phát hành bộ số dự đoán cho kỳ kế tiếp: protocol dự đoán/khóa trước không được tìm thấy tại đường dẫn dự kiến; không tự suy diễn quy tắc chọn bộ số từ một phép Top-10 tần suất.

## Các vòng bị chặn và trạng thái 100 vòng
- Vẫn bị chặn: 24–25, 27–30, 47–50, 80, 98–100. Các phép thử yêu cầu pipeline/holdout/calibration hoặc phân tầng đủ cỡ mẫu chưa được thực thi trong phiên này.
- Vòng 62 không áp dụng theo đánh giá master ledger (tautology +1).
- 27 vòng được tái chạy trong phiên (01–20, 91–97); các vòng còn lại không được giả nhận là đã chạy lại.
- Master tally giữ nguyên: 85 đánh giá lịch sử, 14 bị chặn, 1 không áp dụng. Các lần chạy lại không cộng trùng.

## Quyết định
Giữ nguyên trọng số 40/25/20/15, EGM shadow 15%, thuật toán hai tâm, UI và production. Không gọi điểm xếp hạng là xác suất trúng. Chưa có bằng chứng holdout độc lập, hiệu chỉnh đa kiểm định và calibration đủ mạnh để thay đổi mô hình.

## Tái lập
Chạy: `node research/session-2026-12-26-refresh.js data/xsmb-2-digits.csv`.
Script kiểm tra schema/ngày/miền giá trị, lập Top-10 nhiều cửa sổ và chạy walk-forward + circular moving-block bootstrap. Kết quả 26/12 là bản ghi ngoài CSV chỉ dùng chấm prospective; script không tải mạng, không ghi đè dữ liệu và không thay đổi mô hình.
