# LotoLab — bổ sung nghiên cứu hai tâm, động học và membership (21/12/2026)

## Phạm vi, nguồn và tính tái lập

- Repository: `Vodanhhp/Loto`, branch `main`. Đã đọc lại `MODEL_CORE_PRINCIPLES.md`, `research-log.md`, preregistration +4 ngày 09/12 và giao thức hội tụ–phân kỳ khóa ngày 12/12.
- CSV nguồn: `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; fetch trực tiếp từ GitHub. Blob SHA xác minh: `dc60231bb2013286a0758001ce34fe5d59ffcfcb`; 683.459 ký tự; 7.650 kỳ; 2005-10-01–2026-12-20; 28 cột, gồm 26 vị trí G1–G7 và giải ĐB.
- Kiểm tra lại dữ liệu: 7.650/7.650 dòng có 26 số nguyên 00–99; ngày tăng nghiêm ngặt; 0 dòng sai schema/giá trị; 0 ngày trùng. 24 khoảng trống lịch (101 ngày lịch giữa các bản ghi), không nội suy.
- Fit hai cụm chạy thực tế trong JavaScript tool runtime trên toàn bộ 7.650 kỳ, đúng thuật toán phân đoạn vòng tròn SSE và ghép nhãn bằng tổng khoảng cách tâm nhỏ nhất. Mã Node.js tái lập được lưu riêng; không tuyên bố đã chạy Node CLI.
- Tệp mã: `research/session-2026-12-21-two-center-followup.js`.

## Kết quả đo được

### Hai tâm, chuyển động và null hình học

- Fit được 7.650 kỳ; tâm cuối ngày 20/12: **41,90 và 98,00**, khoảng cách vòng tròn S=**43,90**.
- S trung bình toàn chuỗi **45,4485**, SD **3,4355**.
- Dịch chuyển có dấu hai tâm cùng kỳ: r=**0,857415**, cùng chiều **87,593%**; tương quan độ trễ +1 **0,03577**, các lag +2…+10 nằm gần 0 (−0,0283 đến +0,0128).
- Đối chứng thuật toán IID: 1.000 cặp độc lập, mỗi kỳ 26 số đều 00–99 có hoàn lại, seed 20261221; chạy lại cùng fit và ghép nhãn. Null cho r=**0,856185**, cùng chiều **88,30%**. Mức quan sát gần như trùng null hình học; tương quan cùng kỳ không phải bằng chứng phối hợp thời gian hay lợi thế dự báo.
- Bán kính RMS trung bình cụm hẹp/rộng **11,2123 / 13,2478**; chênh bán kính **2,0355**; mất cân bằng kích thước hai đoạn (26 vị trí, có tính lặp) trung bình **0,13551**; turnover unique-set trung bình **77,666%**.
- ΔS trung bình **−0,00012**, SD **4,89617**, ACF lag-1 **−0,50323**. ACF âm mạnh phù hợp dao động/hồi quy do hình học phân cụm; không tự thân là tín hiệu dự báo.

### Hội tụ–phân kỳ (giao thức khóa trước 12/12)

- Training trước 2023-01-01; holdout từ 2023-01-01; ngưỡng Q25/Q75 của dS3 khóa từ training là **−2,95693 / +2,94940**.
- Holdout có **371 ngày hội tụ**, **364 ngày phân kỳ** trong 1.429 ngày đủ outcome.
- ΔS(+1) trung bình hội tụ trừ phân kỳ **+6,0737**; block bootstrap theo chuỗi ngày, block 30, 5.000 lần: CI95% **[+5,4358; +6,6890]**. ΔS(+3) chênh **+6,3841**, CI **[+5,6942; +7,0754]**; ΔS(+5) chênh **+5,9737**, CI **[+5,5065; +6,4776]**.
- Đây là outcome động học của chính S, không phải outcome dự báo xổ số. Sau matching theo decile S training, chỉ decile 2–5 có cả hai nhóm; chênh lệch gộp theo trọng số min(n) khoảng **+0,375** thay vì +6,07. Common support hạn chế và hồi quy về trung bình là lời giải thích hợp lý; không diễn giải là tín hiệu số.
- Outcome phụ: tỷ lệ số thuộc cụm xuất hiện ở 26 vị trí kỳ kế tiếp, chênh hội tụ−phân kỳ **−0,00810**; block bootstrap ngày 30 CI95% **[−0,01812; +0,00193]**, chứa 0. Trung bình chênh hit-rate đã điều chỉnh đồng trọng số theo 100 số là **−0,00852** (mô tả; chưa có CI xác nhận). Không có cải thiện dự báo.
- Không thay ngưỡng hoặc split; chưa chạy toàn bộ null bảo toàn phụ thuộc và Holm family-wide của protocol, do đó không đánh dấu hoàn tất vòng 49/50.

### Membership, giữ cụm và quay lại cụm cũ

Các số liệu dưới đây dùng unique-number membership theo từng kỳ; điều kiện quan sát số phải xuất hiện ở kỳ t và t+1, sau đó còn quan sát được nhãn ở kỳ t+h.

| Chân trời | Quan sát đủ điều kiện | Có đổi cụm | Giữ nhãn mới | Quay nhãn cũ |
|---:|---:|---:|---:|---:|
| +2 | 9.501 | 1.773 | 70,56% | 29,44% |
| +3 | 9.361 | 1.625 | 64,25% | 35,75% |
| +4 | 9.400 | 1.687 | 59,28% | 40,72% |
| +5 | 9.491 | 1.760 | 55,74% | 44,26% |
| +10 | 9.355 | 1.768 | 53,11% | 46,89% |

Độ bền nhãn mới giảm theo chân trời; không có null block-permutation mới để khẳng định mức này vượt cấu trúc phụ thuộc/ngẫu nhiên. Chân trời +1 không báo cáo vì “giữ nhãn mới” là tautology theo định nghĩa.

## Cập nhật sổ 100 vòng

Trước bổ sung: 47/100 đã chạy. Bổ sung này thực thi thêm **28 phép kiểm tra/vòng**; tally cập nhật **75/100 đã chạy, 25/100 bị chặn/chưa chạy**. Các vòng mới được tính hoàn thành:

- **21–23, 26:** fit hai cụm toàn chuỗi; tâm kỳ cuối; phân phối S; ghép nhãn tối thiểu.
- **31–40:** chuyển động có dấu, tương quan cùng kỳ, lag +1…+10 và đối chứng IID thuật toán 1.000 cặp.
- **51–56, 58–60:** S, bán kính, chênh bán kính, mất cân bằng, turnover unique-set, ΔS, SD và ACF lag-1.
- **61, 63–66:** chuyển cụm và giữ/quay lại/tái xuất hiện ở +2, +3, +4, +5, +10.

Các vòng vẫn bị chặn/chưa chạy: **24–25, 27–30, 47–50, 57, 67–70, 78–80, 88–90, 98–100**. Lý do chính: phân tích ổn định tâm theo nhiều cửa sổ, leave-one-position-out/độ nhạy đường cắt/medoid, vòng 62 (+1 là tautology theo định nghĩa nên không tính là phép thử), turnover theo 26 vị trí, điều chỉnh frequency model, temporal holdout riêng cho membership, phân tầng kiểm định mới, circular-shift/block permutation bảo toàn phụ thuộc end-to-end, Holm/maxT family-wide và calibration/prospective confirmation chưa hoàn tất. Không xem các vòng bị chặn là kết quả âm tính.

## Quyết định

Không có bằng chứng dự báo mới: tương quan hai tâm gần như tái tạo bởi null IID của chính thuật toán; outcome xổ số hội tụ/phân kỳ không cải thiện và CI chứa 0; membership chưa có null bảo toàn phụ thuộc. Giữ nguyên thuật toán, trọng số 40/25/20/15, EGM shadow 15%, ngưỡng và logic dự đoán. Không sửa UI/production, không ghi đè Supabase, không phát hành danh sách shadow thành dự đoán chính thức.

Preregistration +4 ngày 09/12: đến snapshot 20/12 mới có **7 anchor** sau cutoff (10/12–16/12) đủ +4 outcome; còn **493/500**. Chưa mở confirmation; không phân tích outcome confirmation.

