# LotoLab — bổ sung null bảo toàn thời gian và phân tầng (21/12/2026)

## Dữ liệu và phương pháp

- Nguồn: CSV GitHub `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`, blob SHA `dc60231bb2013286a0758001ce34fe5d59ffcfcb`; 7.650 kỳ, 2005-10-01–2026-12-20, 28 cột.
- Fit hai cụm SSE và ghép nhãn tối thiểu trên toàn chuỗi; holdout membership bắt đầu 2017-01-01.
- Circular-shift null: dịch toàn bộ chuỗi outcome/membership tương lai theo offset ngẫu nhiên tối thiểu 30 kỳ, giữ cấu trúc chéo trong ngày và trật tự thời gian; 1.000 lần, seed 20261223. So sánh chênh lệch tỷ lệ quay về nhãn cũ của nhóm switched với tỷ lệ giữ nhãn mới của nhóm stable ở +2,+3,+4,+5,+7,+10; Holm qua sáu chân trời.
- Phân tầng: Pearson goodness-of-fit với phân bố đều 00–99; bảy nhóm giải và 26 vị trí; Holm trên một family 33 kiểm định. Kiểm tra thứ trong tuần là bảy kiểm định mô tả riêng.

## Kết quả

### Membership holdout và circular-shift null

Holdout 2017-01-01–2026-12-20 có 3.579 kỳ và 19.031 sự kiện số xuất hiện ở t và t+1.

| Chân trời | Switched N | Quay nhãn cũ | Stable N | Giữ nhãn mới | Chênh lệch |
|---:|---:|---:|---:|---:|---:|
| +2 | 234 | 54,27% | 4.169 | 97,07% | −42,80 đpt |
| +3 | 236 | 50,42% | 4.138 | 97,34% | −46,92 đpt |
| +4 | 252 | 53,17% | 4.124 | 97,02% | −43,84 đpt |
| +5 | 241 | 51,04% | 4.156 | 97,21% | −46,17 đpt |
| +7 | 255 | 48,63% | 4.138 | 97,03% | −48,40 đpt |
| +10 | 259 | 50,97% | 4.036 | 97,08% | −46,11 đpt |

Circular-shift null có median chênh lệch khoảng −46,8 đến −47,2 điểm phần trăm; các p lower-tail chưa hiệu chỉnh nằm **0,325–0,907**; Holm-adjusted p đều **1,000**. Quan sát nằm trong phân bố null, không có bằng chứng rằng switched/reversion khác cấu trúc phụ thuộc thời gian được giữ bởi circular shift. Chênh lệch thô giữa switched và stable không phải xác suất dự báo; mẫu switched nhỏ hơn nhiều và định nghĩa nhãn có tính cơ học.

### Phân tầng giải/vị trí và thứ trong tuần

- G4: χ²=143,706, p=0,00225; sau Holm family 33 kiểm định p_adj=**0,07418**.
- G5: χ²=125,547, p=0,03699; không qua Holm.
- Vị trí có p nhỏ nhất là prize4_4: χ²=135,778, p=0,00838; Holm p_adj=**0,26805**. Không vị trí nào qua hiệu chỉnh.
- Theo thứ, thứ Ba có χ²=124,199, p danh nghĩa=0,04414; Holm trong bảy thứ xấp xỉ **0,309**. Không có khác biệt tuần nào còn ý nghĩa sau hiệu chỉnh.
- Pearson χ² giả định quan sát độc lập; các vị trí trong cùng kỳ có thể phụ thuộc. Đây là kiểm tra phân bố, không phải bằng chứng dự báo. Block permutation bảo toàn vector ngày chưa được thực hiện.

## Cập nhật tiến độ 100 vòng

Tally tăng từ 75 lên **81/100 đã chạy**, **19/100 bị chặn/chưa chạy**. Các vòng mới hoàn thành: **68, 69, 78, 79, 88, 90**. Vòng 62 không tính vì +1 là tautology theo định nghĩa; vòng 89 vẫn bị chặn vì chưa chạy block permutation bảo toàn vector kỳ end-to-end. Các vòng khác còn bị chặn: 24–25, 27–30, 47–50, 57, 67, 70, 80, 89, 98–100.

Mã tái lập: `research/session-2026-12-21-null-stratified-followup.js`. Phép tính thực tế chạy trong JavaScript tool runtime; chưa tuyên bố đã chạy Node CLI.

## Quyết định

Null circular shift không bác bỏ cấu trúc quan sát; Holm làm mất ý nghĩa các khác biệt phân tầng danh nghĩa. Không có bằng chứng dự báo mới. Giữ nguyên thuật toán, trọng số 40/25/20/15 và EGM shadow 15%; không cập nhật UI/production, không ghi đè Supabase và không phát hành bộ số shadow.
