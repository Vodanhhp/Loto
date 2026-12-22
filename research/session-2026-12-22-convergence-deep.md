# LotoLab — Nghiên cứu sâu hội tụ – phân kỳ: có quy luật dự đoán số không? (22/12/2026)

**Trạng thái:** nghiên cứu khám phá có kiểm tra độ bền và đối chứng; không thay đổi mô hình dự đoán chính thức.

## Câu hỏi

Trạng thái hội tụ/phân kỳ của hai tâm (khoảng cách S giảm hay tăng) có dự đoán được vị trí các số của kỳ sau không? Cụ thể: các số gần một trong hai tâm có xuất hiện nhiều hơn ngẫu nhiên khi hai tâm đang hội tụ hay phân kỳ không?

## Phương pháp

- Nguồn: CSV `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ (ĐB + G1–G7).
- Mỗi kỳ fit hai cụm tròn SSE trên 26 số G1–G7; ghép nhãn hai tâm giữa kỳ liên tiếp bằng tổng khoảng cách nhỏ nhất. Gọi S là khoảng cách hai tâm, ΔS3 = S(kỳ hiện tại) − S(3 kỳ trước).
- Trạng thái: **hội tụ** nếu ΔS3 ≤ phân vị 25, **phân kỳ** nếu ΔS3 ≥ phân vị 75; ngưỡng lấy từ dữ liệu trước 2017 (khóa trước): q25 = −3, q75 = +3.
- Outcome mỗi kỳ tương lai:
  - Số khác nhau của kỳ mục tiêu nằm trong vùng ±5 quanh một trong hai tâm (vùng rộng trung bình 22 số). Kỳ vọng ngẫu nhiên = 22 × 23,77% = 5,228; ghi "phần vượt" = quan sát − kỳ vọng.
  - Số trúng của Top 10 số gần hai tâm nhất (kỳ vọng ngẫu nhiên 2,377 số/kỳ).
- Chân trời +1, +2, +3 kỳ; so sánh hội tụ với phân kỳ bằng block bootstrap vòng tròn khối 30 (3.000 lần).
- Mã: `research/convergence-predictive-deep-2026-12-22.js` và `research/convergence-robustness-2026-12-22.js`.

## Kết quả chính (toàn lịch sử 2005–2026)

- Vùng ±5 quanh hai tâm: mọi ngày đều không khác mốc ngẫu nhiên (phần vượt trung bình +0,027 ở +1 kỳ, khoảng 95% ±0,040).
- Hiệu hội tụ − phân kỳ của phần vượt vùng ±5:
  - +1 kỳ: −0,086 [−0,177; +0,008], p hai phía 0,073.
  - +2 kỳ: −0,016 [−0,124; +0,089], p 0,786.
  - +3 kỳ: −0,030 [−0,135; +0,078], p 0,573.
  - Vùng ±8 ở +1 kỳ: −0,045 [−0,163; +0,068], p 0,453.
- **Top 10 số gần hai tâm nhất:** hội tụ 2,378 (n = 2.350); phân kỳ **2,494** (n = 2.322); chênh phân kỳ − hội tụ **+0,117** [0,047; 0,182], p hai phía 0,0027; hoán vị xoay vòng trạng thái 1.000 lần cho p một phía 0,001. Đây là tín hiệu hiếm hoi vượt ngẫu nhiên trong toàn bộ chương trình nghiên cứu.

## Kiểm tra độ bền tín hiệu Top 10 gần hai tâm

| Định nghĩa ΔS (cửa sổ) | Hội tụ | Phân kỳ | Chênh | Holdout 2023–2026: chênh |
|---|---:|---:|---:|---:|
| ΔS 1 kỳ | 2,381 | 2,413 | +0,032 | +0,120 |
| ΔS 2 kỳ | 2,362 | 2,428 | +0,066 | −0,021 |
| **ΔS 3 kỳ** | 2,378 | 2,494 | +0,117 | +0,099 |
| ΔS 5 kỳ | 2,359 | 2,445 | +0,086 | +0,089 |
| ΔS 7 kỳ | 2,385 | 2,398 | +0,012 | +0,015 |
| ΔS 10 kỳ | 2,373 | 2,432 | +0,059 | −0,027 |

- Theo kích thước Top K (ΔS3, toàn lịch sử, mốc ngẫu nhiên trong ngoặc): K=5: 2,240 (1,188) so với 1,172 (1,188); K=10: 2,494 (2,377) so với 2,378; K=15: 3,671 (3,565) so với 3,544; K=20: 4,849 (4,753) so với 4,737.
- Theo giai đoạn: chênh phân kỳ − hội tụ = +0,072 (2005–2016), +0,209 (2017–2022), +0,099 (2023–2026). Cả ba giai đoạn cùng dấu.
- Theo năm: chênh dương ở 14/22 năm; âm hoặc gần 0 ở 2008 (−0,397), 2012 (−0,066), 2014 (−0,187), 2019 (+0,010), 2022 (−0,065), 2023 (−0,007), 2024 (−0,018), 2026 (+0,071). Năm 2017 (+0,207), 2018 (+0,333), 2020 (+0,386), 2021 (+0,365), 2025 (+0,358) đóng góp phần lớn.
- Mức S và thay đổi S tách riêng (ngưỡng từ trước 2017, đánh giá 2017–2026):
  - Mức S không cho quan hệ đơn điệu: nhóm S thấp nhất 2,257; nhóm giữa 2,451; nhóm cao nhất 2,333.
  - S cao hơn trung vị so với S thấp: chênh +0,038 (2017+), nhưng holdout 2023+ là −0,016; hoán vị xoay vòng p = 0,188. Hiệu ứng mức S không ổn định.
  - ΔS3 theo bậc 10% (2017+): 2,251; 2,349; 2,346; 2,498; 2,392; 2,525 — nhóm giảm mạnh nhất thấp rõ, hai nhóm tăng mạnh nhất cao, giữa các nhóm dao động.

## Diễn giải

- Hội tụ – phân kỳ là đặc tính có thật của hình học hai cụm: S có tự tương quan bậc 1 khoảng −0,50 (khoảng cách có xu hướng đảo chiều). Tuy nhiên đảo chiều của S là tính chất của phép phân cụm, không tự động là thông tin về kỳ quay sau.
- Tín hiệu "sau phân kỳ, 10 số gần hai tâm trúng nhỉnh hơn" có chỉ số danh nghĩa mạnh trên toàn lịch sử và cùng dấu ở cả ba giai đoạn. Nhưng: (1) holdout 2023–2026 riêng lẻ không đạt ý nghĩa (chênh +0,099, khoảng 95% xấp xỉ [−0,07; +0,27]); (2) theo năm không ổn định, gần 1/3 số năm không có hiệu ứng; (3) tín hiệu tập trung chủ yếu ở ΔS 3–5 kỳ, yếu ở 1–2 và 7–10 kỳ; (4) hiệu ứng không đi qua mức S thuần túy; (5) đây là kết quả sau khi đã thử nhiều mô hình và nhiều cấu hình trong chương trình nghiên cứu, nên cần trừ hao đa kiểm định.
- Vùng số ±5 quanh hai tâm ở các chân trời +1/+2/+3 kỳ không cho thấy khác biệt hội tụ − phân kỳ.
- Kết luận: chưa đủ bằng chứng để gọi là quy luật dự đoán. Không dùng để đổi thuật toán hay tăng trọng số mô hình. Tín hiệu chỉ nên theo dõi ở chế độ research.

## Đề nghị xác nhận tiến cứu (khóa trước, không tinh chỉnh)

- Quy tắc khóa: tại kỳ t có ΔS3 ≥ +3 (phân kỳ), chọn 10 số gần một trong hai tâm nhất; đo số trúng trong 27 kết quả kỳ t+1. So sánh với mốc ngẫu nhiên 2,377 số/kỳ.
- Chỉ đánh giá trên các kỳ phát sinh sau 22/12/2026, tối thiểu 300 kỳ; không đổi ngưỡng, cửa sổ hay kích thước Top sau khi xem kết quả. Chỉ nếu vượt mốc ngẫu nhiên với khoảng 95% nằm trên 0 mới xem xét đưa vào mô hình.
