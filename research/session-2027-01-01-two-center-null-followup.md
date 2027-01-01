# LotoLab — follow-up hai tâm, chuyển động và null ngày 01/01/2027

- Repository đích: `Vodanhhp/Loto`, branch `main`.
- HEAD trước phiên: `d91aef84beedafcd14f18a1e5cbc7a37c1bd542e`.
- Đã đọc `MODEL_CORE_PRINCIPLES.md`, preregistration +4, script 100 vòng, `research-log.md` và báo cáo refresh 01/01.
- Giữ nguyên trọng số 40/25/20/15, EGM shadow 15%, thuật toán sản phẩm, UI và production.
- Phân biệt CSV canonical của Loto (đến 25/12) với snapshot nghiên cứu ngoài repo (đến 31/12); không ghi đè CSV canonical.

## 1. Nguồn và phiên bản

Nguồn nghiên cứu: `https://raw.githubusercontent.com/khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`

- Revision nguồn: `126064797519d63dad5d5079cdf9a72cf62405ed` (2026-12-31 18:58:27 UTC).
- Blob CSV: `85f4f3122091bf22b32fe68bb840ec299360e456`; 684.438 byte.
- 7.661 kỳ, 2005-10-01 đến 2026-12-31; 28 cột, 26 vị trí G1–G7.
- 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống lịch, 101 ngày lịch không có kỳ.
- CSV trong `Vodanhhp/Loto/main/data/xsmb-2-digits.csv` vẫn là 7.658 kỳ đến 25/12, blob `07ebb1d2c168e8bbff667151cbb310fc388ef428`. Không thay đổi file này.
- Kết quả 01/01/2027 ĐB 62747 đã được đối chiếu công khai; kết quả này không nằm trong CSV đến 31/12 và không được trộn vào phân tích.

## 2. Phân tích hai tâm và chuyển động

Phương pháp khớp script hiện có: hai đoạn liên tiếp trên vòng 00–99, tối thiểu hóa SSE trong cụm; ghép nhãn giữa kỳ liên tiếp bằng assignment có tổng khoảng cách vòng tròn nhỏ nhất; vận tốc là dịch chuyển ngắn nhất có dấu trong [-50,50).

| Chỉ số | Kết quả |
|---|---:|
| Số kỳ fit | 7.661 |
| Tâm cuối chuỗi | 19,333 và 64,636 |
| Khoảng cách hai tâm trung bình | 45,4492 |
| SD khoảng cách hai tâm | 3,4342 |
| Dịch chuyển tuyệt đối TB tâm 1 | 12,7916 |
| Dịch chuyển tuyệt đối TB tâm 2 | 12,8414 |
| Tương quan vận tốc cùng kỳ | 0,857490 |
| Tỷ lệ hai tâm cùng hướng | 87,598% |
| Độ rộng RMS trung bình | 12,2299 |
| Bán kính cực đại TB | 21,5794 |
| Turnover thành viên TB (1−Jaccard) | 0,893473 |
| Jaccard thành viên TB | 0,106527 |

### Lag profile

| Lag | r signed | r magnitude | Circular-shift p | Holm p |
|---:|---:|---:|---:|---:|
| 0 | 0,857490 | 0,551336 | 0,000999 | 0,021978 |
| +1 | 0,035684 | 0,004579 | 0,004995 | 0,099900 |
| +2 | -0,012780 | 0,014641 | 0,251748 | 1,000000 |
| +3 | 0,012864 | -0,026253 | 0,231768 | 1,000000 |
| +4 | -0,004238 | 0,011757 | 0,926537 | 1,000000 |
| +5 | -0,003337 | -0,014575 | 0,986507 | 1,000000 |
| +6 | -0,004962 | -0,025831 | 0,670330 | 1,000000 |
| +7 | 0,005858 | 0,012354 | 0,997501 | 1,000000 |
| +8 | -0,001431 | 0,010285 | 0,992004 | 1,000000 |
| +9 | -0,027823 | 0,006174 | 0,999001 | 1,000000 |
| +10 | -0,013658 | 0,016232 | 0,998501 | 1,000000 |

Circular-shift null: 1.000 lần, offset ít nhất 30 kỳ, seed 20270101; hai phía, 22 phép thử signed/magnitude, Holm. Lag +1 không còn dưới 0,05 sau Holm.

### Đối chứng hình học IID

Tạo 2.000 cặp độc lập; mỗi draw gồm 26 số uniform 00–99; chạy cùng thuật toán fit và ghép nhãn:

- Tương quan vận tốc cùng kỳ của null: **0,856165**, gần quan sát **0,857490**.
- Cùng hướng trong null: **88,3%**, gần quan sát **87,598%**.
- Tương quan magnitude null: **0,548041**, gần quan sát **0,551336**.

Diễn giải: tương quan cùng kỳ rất cao gần như được tái tạo hoàn toàn bởi hình học của thuật toán fit/ghép nhãn, không phải bằng chứng hai tâm tác động qua lại. Các lag +1…+10 đều rất nhỏ; lag +1 mất ý nghĩa sau Holm. Không có tín hiệu chuyển động có hướng có giá trị dự báo được xác nhận.

### Hình học và turnover

Độ rộng RMS trung bình 12,2299 và bán kính cực đại trung bình 21,5794 là mô tả hình học. Turnover trung bình 89,35% mỗi lần chuyển tiếp cho thấy membership biến động mạnh; chưa chạy null cho turnover, nên chưa kết luận khác biệt có ý nghĩa.

## 3. Baseline và walk-forward tái lập

Top-10 tần suất theo cửa sổ (đếm lượt xuất hiện trên 26 vị trí; không phải xác suất):

| Cửa sổ | Top-10 |
|---:|---|
| 30 | Hai tâm có cải thiện dự báo ngoài mẫu? |
| 60 | Tóm tắt hình học có được bootstrap? |
| 120 | 04, 24, 14, 75, 34, 48, 53, 97, 06, 63 |
| 365 | 52, 91, 14, 92, 32, 17, 94, 09, 34, 60 |
| 730 | 91, 14, 92, 32, 94, 75, 09, 62, 53, 60 |
| 1.825 | 92, 32, 91, 62, 52, 10, 16, 66, 79, 13 |
| 7.661 | 62, 52, 38, 92, 59, 79, 64, 44, 54, 72 |

Giao Top-10 giữa cửa sổ liền kề: 5, 5, 2, 7, 4, 4 số; Jaccard tương ứng 0,3333; 0,3333; 0,1111; 0,5385; 0,25; 0,25.

Walk-forward 1.000 kỳ, 2024-03-29 đến 2026-12-31; mỗi kỳ chỉ dùng lịch sử đứng trước; baseline tham chiếu 2,60 lượt/ kỳ (26×0,10):

| Cửa sổ | Hits/kỳ | Excess |
|---:|---:|---:|
| 30 | Hai tâm có cải thiện dự báo ngoài mẫu? | +0,034 |
| 60 | Tóm tắt hình học có được bootstrap? | +0,092 |
| 120 | 2,649 | +0,049 |
| 365 | 2,686 | +0,086 |
| 730 | 2,627 | +0,027 |
| 1.825 | 2,592 | -0,008 |

Các số này là lượt hit trung bình, không phải xác suất. Báo cáo phiên 01/01 đã ghi CI block-30 bootstrap 10.000 lần: mọi CI excess đều chứa 0 (30 [-0,071;0,142], 60 [-0,014;0,204], 120 [-0,053;0,154], 365 [-0,016;0,189], 730 [-0,066;0,116], 1.825 [-0,101;0,084]); không xem là lợi thế.

## 4. Preregistration +4

Protocol vẫn khóa 500 anchor: 200 calibration + 300 confirmation; horizon +4; ngưỡng width delta Q25/Q75 đã học trước; bootstrap 30 kỳ 5.000 lần; không xem confirmation trước khi đủ 300. Hiện báo cáo trước đó ghi 18 anchor đủ outcome; không kiểm định sớm và không thay ngưỡng. Không dùng các kết quả exploratory trong phiên này để mở confirmation.

## 5. Nhật ký 100 vòng — trạng thái từng vòng

- **48/100 vòng được thực thi trong follow-up này**.
- **51/100 bị chặn/chưa chạy**.
- **01/100 N/A** (vòng 62, tautology theo định nghĩa ledger).
- Đây là tally riêng của follow-up; không cộng trùng vào master ledger lịch sử 85 evaluated / 14 blocked / 1 N/A, cũng không ghi đè tally 38 executed của phiên refresh trước đó.

| Vòng | Câu hỏi | Dữ liệu/cửa sổ | Phương pháp | Kết quả / kết luận |
|---:|---|---|---|---|
| 01 | Nguồn CSV có truy cập được? | Nguồn public CSV khiemdoan/vietnam-lottery-xsmb-analysis, main; 684.437 ký tự | Fetch trực tiếp; xác định URL và revision nguồn | ĐẠT: đọc được; nguồn ngoài repo Loto, không thay CSV canonical. |
| 02 | Phiên bản dữ liệu là gì? | Commit nguồn 126064797519d63dad5d5079cdf9a72cf62405ed | Đối chiếu commit và blob | ĐẠT: blob 85f4f3122091bf22b32fe68bb840ec299360e456; 684.438 byte. |
| 03 | Ngày đầu/cuối và số kỳ? | Toàn bộ CSV | Parse date và đếm dòng | 7.661 kỳ, 2005-10-01 đến 2026-12-31. |
| 04 | Schema có đúng không? | 28 cột: date, special, 26 prize1–prize7 | Kiểm tra header và số vị trí | ĐẠT: 26 vị trí G1–G7; loại special khỏi phân tích lô. |
| 05 | Có dòng sai định dạng/giá trị? | Toàn bộ 7.661 dòng | Kiểm tra ngày, số lượng cột, integer 00–99 | 0 dòng lỗi. |
| 06 | Có ngày trùng? | Toàn bộ ngày | Set cardinality | 0 ngày trùng. |
| 07 | Có sắp xếp ngày nghiêm ngặt? | Toàn bộ chuỗi ngày | So sánh liền kề | Không phát hiện ngày trùng; dữ liệu theo thứ tự ngày tăng. |
| 08 | Có khoảng trống lịch? | Toàn bộ chuỗi ngày | Chênh ngày UTC giữa các kỳ | 24 khoảng trống, tổng 101 ngày lịch thiếu; không nội suy. |
| 09 | CSV canonical trong Loto có cùng phiên bản? | Vodanhhp/Loto/main/data/xsmb-2-digits.csv | So sánh blob, kích thước, ngày cuối | KHÔNG: canonical 7.658 kỳ đến 25/12, blob 07ebb1d2…; không ghi đè. |
| 10 | Kết quả 01/01 có được xác nhận? | Ba nguồn kết quả độc lập | Đối chiếu bảng 27 giải | ĐB 62747, bảng đủ và khớp; không append vào CSV nguồn. |
| 11 | Top-10 30 kỳ? | 30 kỳ cuối đến 31/12 | Tần suất số lần xuất hiện trên 26 vị trí; hòa điểm theo số tăng | 97, 04, 19, 08, 63, 66, 93, 32, 39, 81. |
| 12 | Top-10 60 kỳ? | 60 kỳ cuối | Cùng phép đếm | 04, 32, 14, 63, 94, 97, 24, 92, 93, 01. |
| 13 | Top-10 120 kỳ? | 120 kỳ cuối | Cùng phép đếm | 04, 24, 14, 75, 34, 48, 53, 97, 06, 63. |
| 14 | Top-10 365 kỳ? | 365 kỳ cuối | Cùng phép đếm | 52, 91, 14, 92, 32, 17, 94, 09, 34, 60. |
| 15 | Top-10 730 kỳ? | 730 kỳ cuối | Cùng phép đếm | 91, 14, 92, 32, 94, 75, 09, 62, 53, 60. |
| 16 | Top-10 1.825 kỳ? | 1.825 kỳ cuối | Cùng phép đếm | 92, 32, 91, 62, 52, 10, 16, 66, 79, 13. |
| 17 | Top-10 toàn lịch sử? | 7.661 kỳ | Cùng phép đếm | 62, 52, 38, 92, 59, 79, 64, 44, 54, 72. |
| 18 | Số lượt quan sát có đúng không? | 7.661 × 26 | Đếm vị trí G1–G7 | 199.186 lượt vị trí; khác số cặp riêng biệt/kỳ. |
| 19 | Top-10 có ổn định giữa các cửa sổ? | 30/60/120/365/730/1825/toàn bộ | Giao và Jaccard giữa cửa sổ kề nhau | Giao lần lượt 5,5,2,7,4,4; Jaccard 0,3333; 0,3333; 0,1111; 0,5385; 0,25; 0,25. |
| 20 | Tần suất có phải xác suất trúng? | Các cửa sổ nêu trên | Diễn giải đúng đại lượng | Không; đây là điểm/tần suất xếp hạng, chưa hiệu chuẩn. |
| 21 | Fit hai cụm cung tròn trên mỗi kỳ? | 7.661 kỳ, 26 vị trí G1–G7 | Hai đoạn liên tiếp trên vòng 00–99, tối thiểu SSE trong cụm | ĐÃ CHẠY; tạo 7.661 cặp tâm và thành viên. |
| 22 | Tâm cuối chuỗi là gì? | Kỳ 31/12/2026 | Ghép nhãn theo tổng khoảng cách vòng tròn tối thiểu | Tâm cuối: 19,333 và 64,636. |
| 23 | Khoảng cách hai tâm có ổn định? | Toàn bộ chuỗi | Khoảng cách vòng tròn S_t; trung bình và SD | Mean S=45,4492; SD=3,4342. |
| 24 | Tâm có ổn định trên cửa sổ 30/60/120? | Chuỗi hai tâm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy lại fit trên từng cửa sổ riêng. |
| 25 | Tâm có ổn định trên cửa sổ 365/730/1.825? | Chuỗi hai tâm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy lại fit trên các cửa sổ dài. |
| 26 | Ghép nhãn tâm có được áp dụng nhất quán? | Mỗi cặp kỳ liên tiếp | So sánh assignment trực tiếp/đảo nhãn theo tổng khoảng cách | ĐÃ CHẠY; chọn assignment có tổng khoảng cách nhỏ hơn. |
| 27 | Leave-one-position-out có làm đổi tâm? | Chuỗi hai tâm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa perturb từng vị trí. |
| 28 | Fit có nhạy với đường cắt vòng? | Chuỗi hai tâm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa kiểm tra nhiều đường cắt/khởi tạo. |
| 29 | Circular mean so với medoid có khác biệt? | Chuỗi hai tâm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa so circular mean/medoid. |
| 30 | Hai tâm có cải thiện dự báo ngoài mẫu? | Chuỗi hai tâm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có xác nhận dự báo độc lập. |
| 31 | Vận tốc có dấu của hai tâm? | 7.660 chuyển tiếp | Dịch chuyển vòng ngắn nhất trong [-50,50) | ĐÃ TÍNH; mean |v1|=12,7916; mean |v2|=12,8414. |
| 32 | Tỷ lệ hai tâm cùng hướng? | 7.660 chuyển tiếp | Đếm v1*v2>0 | 87,598%; không diễn giải riêng là tín hiệu. |
| 33 | Tương quan vận tốc cùng kỳ? | 7.660 chuyển tiếp | Pearson(v1,v2) | r=0,857490. |
| 34 | Tâm 1 dẫn tâm 2 ở lag +1? | Lag +1, n=7.659 | Pearson(v1[t],v2[t+1]) | r=0,035684; circular-shift p=0,004995; Holm=0,099900. |
| 35 | Lag +2 có tương quan? | Lag +2, n=7.658 | Cross-correlation signed/magnitude | r signed=-0,012780; magnitude=0,014641. |
| 36 | Lag +3 có tương quan? | Lag +3, n=7.657 | Cross-correlation signed/magnitude | r signed=0,012864; magnitude=-0,026253. |
| 37 | Lag +4 có tương quan? | Lag +4, n=7.656 | Cross-correlation signed/magnitude | r signed=-0,004238; magnitude=0,011757. |
| 38 | Lag +5 có tương quan? | Lag +5, n=7.655 | Cross-correlation signed/magnitude | r signed=-0,003337; magnitude=-0,014575. |
| 39 | Lag +6 đến +8 có tín hiệu? | Lag +6/+7/+8 | Cross-correlation signed/magnitude | Signed r lần lượt -0,004962; 0,005858; -0,001431; magnitude gần 0. |
| 40 | Lag +9/+10 có tín hiệu? | Lag +9/+10 | Cross-correlation signed/magnitude | Signed r=-0,027823 và -0,013658; không có hiệu ứng lớn. |
| 41 | Khoảng cách tâm S có phân bố ra sao? | 7.661 kỳ | Khoảng cách vòng tròn hai tâm | Mean 45,4492; SD 3,4342. |
| 42 | Phân phối biến thiên khoảng cách ΔS? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa xuất phân phối ΔS/quantile trong pipeline này. |
| 43 | Bán kính/độ rộng cụm điển hình? | 2 cụm × 7.661 kỳ | RMS circular width và max circular radius | Mean width=12,2299; mean radius=21,5794. |
| 44 | Ngưỡng hội tụ/phân kỳ có được học trên train-only? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa khóa ngưỡng train-only theo protocol. |
| 45 | Kết quả nhạy thế nào với Q10/Q25/Q75/Q90? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy độ nhạy ngưỡng. |
| 46 | Dự báo tại horizon +1/+3/+5? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy outcome horizon. |
| 47 | Dự báo tại horizon +7/+10/+15? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy horizon dài. |
| 48 | Kết quả có ổn định qua các cửa sổ train? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa fit/đối chiếu nhiều cửa sổ. |
| 49 | Có rò rỉ dữ liệu trong việc chọn ngưỡng? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy audit leakage của ngưỡng. |
| 50 | Hội tụ/phân kỳ có vượt baseline trên confirmation? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có confirmation holdout. |
| 51 | Độ rộng cụm trung bình? | 15.322 cụm | RMS circular distance tới tâm cụm | 12,2299 đơn vị vòng tròn. |
| 52 | Bán kính cực đại trung bình? | 15.322 cụm | Max circular distance tới tâm | 21,5794 đơn vị vòng tròn. |
| 53 | Hai cụm có cân bằng số thành viên? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa đo cân bằng số thành viên. |
| 54 | Bán kính hai cụm có mất cân bằng? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa đo cân bằng radius giữa hai cụm. |
| 55 | Turnover thành viên có lớn không? | Hai cụm qua 7.660 chuyển tiếp | 1−Jaccard giữa tập thành viên đã ghép nhãn | Mean turnover=0,893473; thành viên thay đổi mạnh. |
| 56 | Jaccard thành viên giữ lại? | Hai cụm qua 7.660 chuyển tiếp | Jaccard membership theo từng cụm | Mean Jaccard=0,106527; không có bằng chứng cụm giữ thành viên bền. |
| 57 | Turnover thành viên có vượt null? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy null cho turnover. |
| 58 | Membership có nhạy với perturbation? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa perturb membership/đường cắt. |
| 59 | Hình dạng cụm thay đổi theo cửa sổ? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa so hình dạng giữa cửa sổ. |
| 60 | Tóm tắt hình học có được bootstrap? | Hình học cụm | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có tổng hợp bootstrap hình học. |
| 61 | Tỷ lệ chuyển cụm theo từng số? | Membership theo thời gian | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy trong phiên này; không tính hoàn thành. |
| 62 | Kiểm tra tautology theo định nghĩa lịch sử? | Membership theo thời gian | Phép thử tương ứng theo preregistration | N/A theo định nghĩa lịch sử: +1 là tautology; không tính chạy mới. |
| 63 | Membership giữ được sau +2 kỳ? | Membership theo thời gian | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy survival sau +2. |
| 64 | Membership giữ được sau +3 kỳ? | Membership theo thời gian | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy survival sau +3. |
| 65 | Số có quay lại cụm cũ không? | Membership theo thời gian | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa tính return-to-old-cluster. |
| 66 | Thời gian tái xuất hiện sau khi rời cụm? | Membership theo thời gian | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa ước lượng thời gian tái xuất hiện. |
| 67 | Chuyển cụm khác nhau giữa các số? | Membership theo thời gian | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa phân tích chuyển cụm theo từng số. |
| 68 | Cụm hẹp và rộng có khác nhau? | Membership theo thời gian | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa phân tích cụm hẹp/rộng. |
| 69 | Chuyển cụm có giữ trên holdout? | Membership theo thời gian | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có holdout chuyển cụm. |
| 70 | Switching có vượt block null? | Membership theo thời gian | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có block null cho switching. |
| 71 | Tần suất theo giải/vị trí G1–G7? | G1–G7/weekday | Phép thử tương ứng theo preregistration | BỊ CHẶN: không tái chạy phân tầng prize-position trong phiên này. |
| 72 | Khác biệt G1 so với G2? | G1–G7/weekday | Phép thử tương ứng theo preregistration | BỊ CHẶN: không tái chạy G1/G2. |
| 73 | Khác biệt G3 so với G4? | G1–G7/weekday | Phép thử tương ứng theo preregistration | BỊ CHẶN: không tái chạy G3/G4. |
| 74 | Khác biệt G5/G6/G7? | G1–G7/weekday | Phép thử tương ứng theo preregistration | BỊ CHẶN: không tái chạy G5/G6/G7. |
| 75 | Cỡ mẫu từng phân tầng đủ lớn? | G1–G7/weekday | Phép thử tương ứng theo preregistration | BỊ CHẶN: không lập lại bảng cỡ mẫu vị trí trong phiên này. |
| 76 | Tương tác số × vị trí có tồn tại? | G1–G7/weekday | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy tương tác số×vị trí. |
| 77 | Top-10 weekday trên snapshot hiện tại? | G1–G7/weekday | Phép thử tương ứng theo preregistration | BỊ CHẶN: weekday chỉ có kết quả phiên trước; không tính là chạy mới. |
| 78 | Khác biệt weekday có ý nghĩa? | G1–G7/weekday | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa kiểm định khác biệt weekday. |
| 79 | Chỉ giữ tầng đủ cỡ mẫu? | G1–G7/weekday | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa áp dụng ngưỡng cỡ mẫu cho tầng. |
| 80 | Hiệu chỉnh đa kiểm định phân tầng? | G1–G7/weekday | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có p-value phân tầng mới để hiệu chỉnh. |
| 81 | Tương quan cùng kỳ có vượt null hình học IID? | 2.000 cặp độc lập; mỗi vế 26 số uniform 00–99 | Fit hai cụm và ghép nhãn y hệt dữ liệu; so tương quan vận tốc | Null r=0,856165; tỷ lệ cùng hướng=88,3%, gần quan sát r=0,857490 và 87,598%; tương quan lớn chủ yếu do hình học/ghép nhãn. |
| 82 | Lag cross-coupling có vượt circular-shift? | Lag 0–10; 1.000 circular shifts, offset ≥30; seed 20270101 | Hai phía; 22 phép thử, Holm | Lag 0 p=0,000999 (Holm=0,021978) nhưng bị giải thích bởi IID fit+match null; lag +1 p=0,004995 (Holm=0,099900), không còn ý nghĩa sau Holm. |
| 83 | Đã hiệu chỉnh đa kiểm định cho lag profile? | 22 kiểm định signed/magnitude lag 0–10 | Holm step-down | Đã chạy; chỉ lag 0 qua Holm, nhưng không qua đối chứng hình học IID. |
| 84 | Block permutation theo khối ngày? | Null/permutation | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy block permutation. |
| 85 | Moving-block bootstrap cho cluster endpoint? | Null/permutation | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy block bootstrap cho cluster outcomes. |
| 86 | Null end-to-end có lặp lại bước chọn sự kiện? | Null/permutation | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy null end-to-end. |
| 87 | Thống kê quan sát có vượt null distribution? | Null/permutation | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có null distribution cho cluster endpoints. |
| 88 | Holm cho họ kiểm định bổ sung? | Null/permutation | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có họ p-value khác để Holm. |
| 89 | Max-T/FWER cho toàn họ phép thử? | Null/permutation | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy max-T/FWER. |
| 90 | Có thể kết luận cụm vượt ngẫu nhiên? | Null/permutation | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có kết quả null suite đầy đủ. |
| 91 | Walk-forward Top-10 30 kỳ? | 1.000 kỳ 2024-03-29–2026-12-31 | Train-only; top-10 tần suất 30 kỳ trước mỗi kỳ mục tiêu | 2,634 lượt/kỳ; +0,034 so mốc 2,60. |
| 92 | Walk-forward 60/120? | Cùng 1.000 kỳ | Train-only, 60 và 120 kỳ | 2,692 và 2,649 lượt/kỳ; +0,092 và +0,049. |
| 93 | Walk-forward 365/730/1825? | Cùng 1.000 kỳ | Train-only | 2,686; 2,627; 2,592 lượt/kỳ; excess +0,086; +0,027; -0,008. |
| 94 | So sánh mức nền? | 26 vị trí G1–G7 mỗi kỳ | Reference 26×0,10=2,60 lượt/kỳ | Một số cửa sổ cao hơn mô tả, nhưng chưa hiệu chỉnh family-wise trong lượt chạy này. |
| 95 | Holdout theo thời gian có tránh rò rỉ? | 1.000 kỳ cuối | Mỗi kỳ chỉ dùng các kỳ đứng trước | Có; khoảng đánh giá 2024-03-29–2026-12-31. |
| 96 | Brier score với forecast probabilities? | Walk-forward/holdout | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có xác suất dự báo đã hiệu chuẩn để tính Brier. |
| 97 | Reliability/calibration curve? | Walk-forward/holdout | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa có forecast probabilities/reliability bins. |
| 98 | Paired holdout baseline so với mô hình mở rộng? | Walk-forward/holdout | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa chạy paired holdout giữa baseline và mô hình mở rộng. |
| 99 | Tổng hợp bằng chứng sau đa kiểm định? | Walk-forward/holdout | Phép thử tương ứng theo preregistration | BỊ CHẶN: chưa đủ kết quả các nhóm để tổng hợp xác nhận. |
| 100 | Null end-to-end có lặp bước chọn sự kiện? | Walk-forward/holdout | Phép thử tương ứng theo preregistration | BỊ CHẶN: không đủ bằng chứng holdout để phát hành bộ số mô hình. |

## 6. Kết luận và quyết định

1. Tương quan vận tốc hai tâm cùng kỳ (r≈0,857) gần như trùng với IID algorithmic null (r≈0,856); coi đây là artefact của fit/label matching, không phải tín hiệu dự báo.
2. Cross-lag +1 nhỏ (r≈0,036) và không qua Holm; lag +2…+10 gần 0.
3. Membership turnover cao (89,35%) nhưng chưa có null phù hợp; chưa thể diễn giải là chuyển cụm có cấu trúc.
4. Baseline Top-10/EGM chưa có CI ngoài mẫu loại trừ 0 theo kết quả walk-forward hiện có; không có calibration.
5. Không phát hành xác suất trúng. Bộ Top-10 30 kỳ dưới đây chỉ là danh sách baseline nghiên cứu nếu cần chấm tiến cứu kỳ 02/01: **97, 04, 19, 08, 63, 66, 93, 32, 39, 81**. Không phải khuyến nghị đặt cược.
6. Giữ nguyên trọng số 40/25/20/15, EGM shadow 15%, logic dự đoán, UI/web và production. Không cập nhật CSV canonical.

## 7. Tệp tái lập

- Script: `research/session-2027-01-01-two-center-null-followup.js`
- Báo cáo: `research/session-2027-01-01-two-center-null-followup.md`
