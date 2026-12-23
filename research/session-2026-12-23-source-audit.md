# LotoLab — audit nguồn và prospective +4 (23/12/2026)

## Audit snapshot
- Nguồn: https://github.com/khiemdoan/vietnam-lottery-xsmb-analysis/blob/main/data/xsmb-2-digits.csv
- Tải trực tiếp raw CSV: 683637 bytes ASCII/UTF-8, 28 cột, 7652 kỳ, 2005-10-01 đến 2026-12-22.
- Kiểm tra parser: 0 dòng sai schema/miền giá trị; 0 ngày trùng; 24 khoảng trống, 101 ngày lịch không có bản ghi. Không nội suy.
- Đối chiếu web: nhiều nguồn công khai đã hiển thị kết quả 23/12 (ĐB 85622, G1 82876, G2 08845/35881, G3 53644/12154/88199/96725/74913/83178, G4 3052/9575/6502/2955, G5 3406/3633/1301/5796/6261/6850, G6 493/497/557, G7 54/08/38/35). CSV upstream vẫn kết thúc 22/12; không tự chèn kết quả web vào kho lịch sử.

## Prospective +4
Protocol khóa 09/12: 500 anchor liên tiếp, 200 calibration rồi 300 confirmation; outcome +4 theo chỉ số kỳ CSV. Có 9 anchor đủ target +4: 2026-12-10→2026-12-14 đến 2026-12-18→2026-12-22. Chưa mở outcome, không tính hit-rate/calibration.

## 100 vòng
Tally không đổi: 85 đã chạy/đánh giá; 14 bị chặn (24–25, 27–30, 47–50, 80, 98–100); vòng 62 không áp dụng. Không chạy lại thống kê lịch sử trong phiên này.

## Kết luận
Nguồn CSV mới hơn snapshot trước một kỳ nhưng vẫn chậm hơn kết quả công khai 23/12. Đây là vấn đề freshness, không phải bằng chứng dự báo. Giữ nguyên logic, trọng số 40/25/20/15 và EGM shadow 15%; không sửa UI/production.
