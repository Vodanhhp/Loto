# LotoLab — block permutation bảo toàn vector ngày cho membership (21/12/2026)

## Dữ liệu và null

- CSV nguồn SHA `dc60231bb2013286a0758001ce34fe5d59ffcfcb`, 7.650 kỳ, 2005-10-01–2026-12-20.
- Fit hai cụm SSE và ghép nhãn trên toàn bộ chuỗi. Holdout membership: 2017-01-01–2026-12-20, 3.579 ngày; 19.031 sự kiện số hiện diện tại t và t+1.
- Mỗi phép null hoán vị ngẫu nhiên thứ tự các block liên tiếp 30 ngày của toàn bộ vector membership/presence tương lai. Giữ nguyên cấu trúc chéo các số trong cùng ngày và trật tự bên trong mỗi block; predictor events được cố định. 500 hoán vị, seed 20261224. Kiểm tra +2,+3,+4,+5,+7,+10; Holm qua sáu chân trời.

## Kết quả

| h | Chênh lệch quan sát | Null median | Null Q2.5–Q97.5 | p lower-tail | Holm p |
|---:|---:|---:|---:|---:|---:|
| +2 | −0,4280 | −0,4698 | [−0,5387; −0,4065] | 0,9062 | 1,000 |
| +3 | −0,4692 | −0,4681 | [−0,5295; −0,4083] | 0,4870 | 1,000 |
| +4 | −0,4384 | −0,4713 | [−0,5321; −0,4115] | 0,8703 | 1,000 |
| +5 | −0,4617 | −0,4699 | [−0,5309; −0,4124] | 0,6228 | 1,000 |
| +7 | −0,4840 | −0,4688 | [−0,5224; −0,4031] | 0,3054 | 1,000 |
| +10 | −0,4611 | −0,4762 | [−0,5395; −0,4141] | 0,6607 | 1,000 |

Các chênh lệch quan sát đều nằm trong phân bố null; không có chân trời nào qua Holm. Kết quả phù hợp với việc khác biệt switched/stable chịu ảnh hưởng của phụ thuộc chuỗi và định nghĩa membership, không xác nhận tín hiệu dự báo. Đây là null theo block hoán vị, không phải ngẫu nhiên hóa thực nghiệm; block 30 ngày không bảo toàn mọi cấu trúc dài hạn.

## Tiến độ

Vòng **89** được chuyển từ bị chặn sang đã chạy. Tổng tiến độ: **82/100 đã chạy, 18/100 bị chặn/chưa chạy**. Còn: 24–25, 27–30, 47–50, 57, 62 (bỏ qua vì +1 là tautology), 67, 70, 80, 98–100.

Mã tái lập: `research/session-2026-12-21-block-permutation-followup.js`. Phép tính chạy trong JavaScript tool runtime; chưa tuyên bố Node CLI.

## Quyết định

Null block không cho thấy membership có hiệu ứng vượt đối chứng. Không thay đổi mô hình, trọng số 40/25/20/15, EGM shadow 15%, giao diện hay production.
