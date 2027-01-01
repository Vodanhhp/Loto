# Nhật ký nghiên cứu LotoLab

Cập nhật: 04/12/2026

## Phạm vi dữ liệu

- Nguồn dữ liệu tham chiếu: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`.
- Bản dữ liệu đã kiểm tra trong quá trình nghiên cứu: 7.633 kỳ, từ 01/10/2005 đến 03/12/2026.
- Mỗi kỳ sử dụng 26 số hai chữ số từ G1–G7; giải Đặc biệt được phân tích riêng.
- Dữ liệu là nguồn bên ngoài, cần đối chiếu nguồn kết quả chính thức và kiểm tra thay đổi ở mỗi lần cập nhật.

## Quy ước phương pháp

1. Vòng số gồm 100 vị trí 00–99; khoảng cách vòng tròn: d(a,b)=min(|a-b|,100-|a-b|).
2. Khi chia hai cụm, chọn một đường cắt trên vòng để tạo hai đoạn liên tiếp và tối thiểu hóa tổng bình phương sai lệch trong cụm. Phép tối ưu luôn tạo ra cấu trúc cụm; do đó phải có đối chứng ngẫu nhiên.
3. Nhãn cụm 1/2 không ổn định. Khi theo dõi tâm qua thời gian phải ghép cặp bằng tổng khoảng cách vòng tròn nhỏ nhất; khi so sánh bán kính nên sắp theo nhỏ/lớn trong từng kỳ.
4. Không dùng cùng dữ liệu để vừa phát hiện giả thuyết vừa tuyên bố kiểm định độc lập.
5. Các p-value từ thử nghiệm khám phá chỉ được ghi nhận khi quy trình mô phỏng và chọn sự kiện được xác định rõ; không dùng kết quả chưa hoàn thiện.

## Kết quả đã ghi nhận

### Tâm vòng tròn một tâm
- Đã thử tâm trung bình vòng tròn, medoid và tâm mật độ trên các cửa sổ trượt.
- Tập trung tâm không cho thấy lợi thế ổn định so với đối chứng ngẫu nhiên.
- Kết luận: công cụ mô tả cấu trúc, chưa phải tín hiệu dự báo.

### Hai cụm ảo
- Mỗi kỳ có 26 quan sát G1–G7; chia thành hai đoạn liên tiếp trên vòng 00–99, tối thiểu hóa SSE.
- Ghi nhận khoảng cách hai tâm S, bán kính hai cụm, độ mất cân bằng bán kính và kích thước cụm.
- Hai cụm có thể xuất hiện cả trong dữ liệu ngẫu nhiên do chính thuật toán tối ưu hóa; cần kiểm định null để xác định phần nào vượt quá hình học ngẫu nhiên.

### Hội tụ mạnh so với nhóm đối chứng
- Nhóm hội tụ mạnh: 10% kỳ có S thấp nhất; nhóm đối chứng: vùng phân vị 40–60%.
- Chọn sự kiện cách nhau tối thiểu 16 kỳ; các lần phân tích ghi nhận khoảng 308 sự kiện hội tụ mạnh và 375 sự kiện đối chứng.
- Chênh lệch thay đổi S giữa hai nhóm lần lượt xấp xỉ +8.12, +7.98, +8.13, +7.20, +8.00, +7.95 tại chân trời +1, +3, +5, +7, +10, +15 kỳ.
- Các kiểm định hoán vị ghép cặp trước đó không cho thấy ý nghĩa ổn định. Diễn giải ưu tiên: hồi quy về trung bình sau khi chọn điểm S cực thấp, không phải bằng chứng chu kỳ.

### Bốn trạng thái theo ΔS và ΔR
- Dùng thay đổi 3 kỳ; ngưỡng phân vị 25/75: ΔS xấp xỉ -2.996/+2.960; ΔR xấp xỉ -0.789/+0.802.
- Mô hình bổ sung ΔS và ΔR vào S,R cơ sở chỉ cải thiện sai số ngoài mẫu khoảng 0.01–0.47%, rất nhỏ.
- Chuỗi trạng thái không cho thấy cấu trúc chuyển tiếp khác rõ hoán vị (p xấp xỉ 0.9165 trong phép thử đã chạy).

### Vận động đa cửa sổ
- Đo M(w)=sqrt((S(t+w)-S(t))²+(R(t+w)-R(t))²), với w=3,5,7,10,14.
- Kiểm tra phân bố khoảng cách giữa các sự kiện vận động mạnh; không thấy tính đều/chu kỳ ổn định.
- Một hiệu ứng khám phá tại một chân trời không vượt qua kiểm định độc lập.

### Kiểm định độc lập sự kiện vận động
- Ngưỡng P90 xác định trên giai đoạn trước 2017: M=8.253.
- Giai đoạn giữ lại 2017–2026 có 134 sự kiện; thay đổi trung bình ở chân trời +6 là -0.467 so với mức nền.
- Block permutation 1.000 lần cho p xấp xỉ 0.967; không xác nhận hiệu ứng dự báo.

### Hình thái bán kính cụm
- Bán kính được sắp nhỏ/lớn riêng từng kỳ để tránh tráo nhãn.
- Nhóm hội tụ bắt đầu với bán kính nhỏ hơn; sau đó tăng và tiến gần nhóm đối chứng, phù hợp với khả năng hồi quy về trung bình.
- Kiểm định hoán vị chuyên biệt cho hình thái cụm vẫn cần hoàn thiện; không dùng các p-value thử nghiệm chưa được xác thực.

### Bản đồ nhiệt
- Tần suất được quy đổi trên 100 kỳ; Z-score tính riêng theo từng số so với phân bố tháng của chính số đó.
- Bản đồ nhiệt phục vụ mô tả biến động theo thời gian, không hàm ý số nóng sẽ tiếp tục xuất hiện.

## Ưu tiên nghiên cứu tiếp theo

1. Ghép hai tâm giữa hai kỳ bằng phép gán tối thiểu; đo dịch chuyển có dấu trên vòng tròn, không chỉ đo khoảng cách vô hướng.
2. Kiểm tra độ bền hướng dịch chuyển và quan hệ giữa hai tâm qua các chân trời thời gian.
3. Định lượng turnover thành viên cụm và phân biệt biến động thật với thay đổi do đường cắt vòng.
4. Xây dựng block permutation chuyên biệt, chạy lại toàn bộ quy trình phát hiện sự kiện trong từng lần mô phỏng.
5. Chốt giả thuyết và ngưỡng trên tập huấn luyện; chỉ công bố kết quả xác nhận trên giai đoạn giữ lại.
6. Ghi rõ phiên bản CSV, ngày lấy dữ liệu, số kỳ, số quan sát, mã phân tích và commit tương ứng cho mỗi thí nghiệm.

## Trạng thái chung

Chưa có bằng chứng đáng tin cậy về lợi thế dự báo ổn định từ các chỉ báo tâm ảo, hội tụ/phân kỳ hoặc chu kỳ đã khảo sát. LotoLab hiện là nền tảng phân tích và kiểm chứng giả thuyết; mọi chỉ báo phải vượt qua đối chứng và kiểm định ngoài mẫu trước khi được xem là có giá trị dự báo.


### Chuyển cụm và độ bền sau chuyển dịch — 04/12/2026
- Dữ liệu: 7.633 kỳ, 01/10/2005–03/12/2026; mỗi kỳ 26 số G1–G7, bỏ giải đặc biệt.
- Mỗi kỳ chia hai đoạn liên tiếp trên vòng 00–99 bằng cách tối thiểu hóa SSE, mỗi đoạn tối thiểu 2 quan sát. Ghép nhãn cụm qua hai kỳ liên tiếp bằng cách chọn hoán vị hai tâm có tổng khoảng cách vòng tròn nhỏ nhất.
- Một quan sát chỉ được đưa vào khi một số xuất hiện ở kỳ t, kỳ t+1 và kỳ đánh giá t+2 hoặc t+3. “Chuyển cụm” nghĩa là nhãn của số đổi giữa t và t+1; “ở lại cụm mới” nghĩa là nhãn ở kỳ đánh giá trùng nhãn tại t+1.
- Chân trời +2: nhóm chuyển cụm ở lại cụm mới 70,51% (n=1.770); nhóm không chuyển 83,77% (n=7.712); chênh lệch −13,26 điểm phần trăm.
- Chân trời +3: nhóm chuyển cụm ở lại cụm mới 64,18% (n=1.622); nhóm không chuyển 72,02% (n=7.715); chênh lệch −7,84 điểm phần trăm.
- Giữ lại 2017–2026 ở +3: nhóm chuyển 64,43% (n=745); nhóm không chuyển 72,29% (n=3.616); chênh lệch −7,86 điểm phần trăm.
- Hoán vị thăm dò 2.000 lần: xáo trộn nhãn chuyển/không chuyển trong từng ngày, giữ số lượt chuyển của ngày; p<0,001 ở +2 và +3.
- Giới hạn: các quan sát cùng số qua nhiều ngày và các ngày lân cận có phụ thuộc. Hoán vị trong ngày chưa bảo toàn toàn bộ phụ thuộc theo thời gian; p-value chỉ mang tính thăm dò, cần block permutation theo chuỗi số và kiểm định độc lập trước khi kết luận. Cách phân cụm cũng tạo ranh giới bắt buộc, nên hiện tượng chuyển nhãn có thể chịu ảnh hưởng của thuật toán.
- Kết luận: có khác biệt mô tả về độ bền sau chuyển cụm, tái xuất hiện ở giai đoạn giữ lại; chưa đủ cơ sở gọi đây là tín hiệu dự báo xổ số.
- Mã tái lập: `research/cluster-membership-switch.js`; chạy bằng Node.js với tệp CSV nguồn. Mã dùng seed cố định 20261204 cho hoán vị.


## 2026-12-05 — Tích hợp nguồn kết quả trực tiếp Minh Ngọc

- Người dùng chốt Minh Ngọc làm nguồn kết quả trực tiếp cho LotoLab.
- Đã thêm khung nhúng chính thức của Minh Ngọc vào trang Tổng quan, kèm liên kết mở trang XSMB trực tiếp và ghi chú rằng kết quả trong lúc quay có thể được điều chỉnh; chỉ xem là cuối cùng sau khi nguồn xác nhận kỳ đã kết thúc.
- Nguồn tham chiếu: https://www.minhngoc.net.vn/free/index.php (mã nhúng được Minh Ngọc công bố tại https://www.minhngoc.net.vn/tao-ma-nhung/ket-qua-xo-so.html).
- Giới hạn hiện tại: đây là khung hiển thị trực tiếp, chưa thay thế kho dữ liệu lịch sử dùng cho thống kê. Chưa xác minh được API/CSV công khai hoặc cơ chế đồng bộ hàng loạt lịch sử từ Minh Ngọc. Kho CSV lịch sử hiện tại vẫn được giữ nguyên để tránh làm gián đoạn các phép phân tích.
- Minh Ngọc khuyến nghị truy vấn tự động cách nhau ít nhất 5 giây; nếu xây bộ thu thập riêng cần tuân thủ giới hạn này và chỉ lưu kết quả sau trạng thái kết thúc/đã kiểm tra.
- Commit tích hợp giao diện: 13067e0c062af6c5f74c8aa406bf4726b9491fbf.


## 2026-12-05 — Chuyển nguồn cập nhật kỳ mới sang Xổ Số VN API

- Theo yêu cầu người dùng, chọn Xổ Số VN API làm nguồn ưu tiên cho các kỳ XSMB mới vì có REST/JSON GET và endpoint kết quả miền Bắc; Minh Ngọc giữ vai trò đối chiếu thủ công.
- Giao diện hiện tải kho lịch sử CSV GitHub làm nền, gọi thêm endpoint https://api.xosovnm.net/api/lottery/region/mien-bac?limit=100, chuẩn hóa dữ liệu theo ngày và ghép/ghi đè bản ghi cùng ngày.
- Chỉ nhận bản ghi API có ngày dạng DD/MM/YYYY và đủ 27 số ở db + g1..g7. Mục tiêu là tránh đưa kỳ quay dở dang vào thống kê.
- Nếu API lỗi hoặc chưa có kỳ đủ 27 số, trang tiếp tục dùng kho lịch sử GitHub; không làm mất dữ liệu cũ.
- Nút “Làm mới” và lúc mở trang đều gọi API; chưa thiết lập polling nền liên tục. API docs nêu dữ liệu có thể null/không đầy đủ trong giờ quay, không cam kết SLA/hạn mức công khai; do đó chưa kết luận API này luôn nhanh nhất về thời gian thực tế. Cần theo dõi thực tế và đối chiếu Minh Ngọc.
- Tài liệu nguồn: https://www.xosovnm.net/nguon-api
- Commit tích hợp API: 2e39c4be5fc29688c06d1fc9363a0d114ed27285.


## 2026-12-05 — Chuẩn hóa bảng Lô gan 00–99 theo số ngày

- Theo yêu cầu người dùng, bảng Lô gan phải liệt kê đầy đủ 100 số từ 00 đến 99, xếp hạng giảm dần theo số ngày kể từ lần xuất hiện gần nhất.
- Bổ sung thứ hạng 1–100, số ngày gan theo chênh lệch ngày lịch giữa kỳ mới nhất trong dữ liệu và ngày xuất hiện gần nhất, số kỳ gan, ngày xuất hiện gần nhất và trạng thái.
- Giữ riêng hai đại lượng “ngày gan” và “kỳ gan”; không dùng số kỳ thay cho số ngày. Trường hợp số chưa xuất hiện trong toàn bộ dữ liệu được ghi rõ, không gán ngày gan giả.
- Thẻ số gan dài nhất ở Tổng quan cũng hiển thị số ngày.
- Bảng tự tính lại sau khi dữ liệu được tải lúc mở trang hoặc khi người dùng bấm Làm mới; không bật polling nền.
- Commit: 49d745f4427d62ee9e13d4d1c3a32053f1ee9971.


## 2026-12-05 — Bổ sung mục Dự đoán với danh sách ứng viên co giãn

- Thêm mục “Dự đoán thử nghiệm” riêng trên LotoLab, danh sách từ 4 đến tối đa 27 số.
- Số lượng ứng viên được điều chỉnh bằng điểm tổng hợp gồm: độ tập trung (bán kính so với mốc vòng tròn 25), độ ổn định của tâm giữa các cửa sổ lịch sử và bằng chứng thống kê tập trung (Rayleigh + kiểm tra quét mật độ).
- Tâm tham chiếu lấy từ các số G1–G7 trong cửa sổ đã chọn; không dùng giải Đặc biệt.
- Ứng viên xếp theo khoảng cách vòng tròn đến tâm; nếu bằng khoảng cách thì ưu tiên tần suất trong 30 kỳ gần nhất.
- Cửa sổ có thể chọn 3, 5, 7, 14, 21, 30 hoặc 60 kỳ. Mặc định 7 kỳ.
- Điểm và số lượng ứng viên là quy tắc nghiên cứu ban đầu, chưa được backtest ngoài mẫu và chưa chứng minh cải thiện tỷ lệ trúng. Cần kiểm định rolling-origin, so sánh baseline chọn ngẫu nhiên 4–27 số, đánh giá hit-rate/coverage và hiệu chỉnh ngưỡng trước khi dùng thực tế.
- Commit giao diện + logic: 0df937151dfe3226785d837922ac977f99eeeb27.


## 2026-12-05 — Sửa mục thống kê một số
- Sửa lỗi xác thực đầu vào số 00–99 do biểu thức chính quy bị escape sai.
- Chuẩn hóa phạm vi thống kê từ 01/01/2025 đến kỳ mới nhất đang có trong kho dữ liệu.
- Tách riêng số lần xuất hiện của số đang tra trong 26 vị trí lô tô G1–G7 và số lần xuất hiện ở 2 số cuối giải Đặc biệt.
- Tính số ngày kể từ lần xuất hiện gần nhất theo chênh lệch ngày lịch giữa lần về gần nhất và ngày kỳ mới nhất; hiển thị riêng cho lô tô và Đặc biệt.
- Bổ sung biểu đồ tần suất theo tháng và diễn biến 60 kỳ gần nhất, phân biệt hai chuỗi lô tô/Đặc biệt; bổ sung bảng lịch sử các kỳ có số.
- Đây là thống kê mô tả dữ liệu đã tải, không phải dự báo. Nếu dữ liệu lịch sử thiếu kỳ hoặc chưa cập nhật, kết quả phản ánh đúng phần dữ liệu hiện có.


## 2026-12-05 — Sửa tra cứu một số và tối ưu Sổ kết quả

- Sửa lỗi nghiêm trọng ở xác thực đầu vào mục “Thống kê một số”: biểu thức chính quy bị escape thừa khiến số nhập hợp lệ không được chấp nhận. Đồng thời bỏ hai event listener tham chiếu đến phần tử không tồn tại (`singleMode`, `singleRange`), vốn có thể làm dừng toàn bộ quá trình khởi tạo JavaScript.
- Giữ phạm vi thống kê số từ 01/01/2025 đến kỳ mới nhất hiện có: đếm riêng số lần xuất hiện trong 26 vị trí G1–G7 và số lần về ở 2 số cuối giải Đặc biệt; tính ngày chưa xuất hiện theo ngày lịch; biểu đồ theo tháng và 60 kỳ gần nhất.
- Mục “Sổ kết quả” bổ sung bộ lọc 1 tuần, 1 tháng, 1 năm, 10 năm và tất cả. Mặc định là 1 tuần gần nhất; có thể lọc ngày cụ thể và xóa lọc để quay lại khoảng thời gian đã chọn.
- Sổ kết quả chỉ dựng các dòng thuộc khoảng thời gian được chọn, kèm số kỳ đang hiển thị/tổng số kỳ. Dữ liệu lịch sử đầy đủ vẫn được nạp làm nguồn chung cho các mục phân tích khác; thay đổi này tối ưu phần hiển thị sổ kết quả, chưa thay đổi chiến lược tải kho CSV tổng thể.
- Commit giao diện: ca7ce7140c26a98824791dccbdea1930b05a88e3.


## 2026-12-05 — Bổ sung sắp xếp bảng tần suất 00–99

- Thêm bộ chọn thứ tự hiển thị: theo số 00–99, tần suất cao → thấp, tần suất thấp → cao.
- Khi sắp xếp theo tần suất, mỗi ô hiển thị thứ hạng và số lần xuất hiện. Các số có cùng tần suất được đồng hạng theo kiểu competition ranking (1, 1, 3); trong cùng hạng, số được xếp tăng dần để kết quả ổn định.
- Giữ nguyên bộ lọc dữ liệu: toàn bộ, 7, 30 hoặc 60 kỳ. Thay đổi thứ tự không làm thay đổi cách đếm tần suất.
- Commit giao diện: 20c44433ac07a4af31c89620db7190bb13cf9c68.


## 2026-12-05 — Sửa menu và đồng bộ nhận diện hệ sinh thái 247

- Đối chiếu trực tiếp dự án `Vodanhhp/BaoTri_Mini`: màu nhận diện chính `#176B5C`, nền workspace `#F3F6F5`, sidebar `#102F2B`, màu chữ `#18332F`, viền `#D8E4E0`.
- Sao chép biểu tượng ứng dụng `public/icon-247.svg` từ BaoTri_Mini sang LotoLab thành `/icon-247.svg`; dùng chung cho logo ở đầu menu và favicon / biểu tượng ứng dụng.
- Sửa menu di động: thay thanh điều hướng cuộn ngang bằng nút mở/đóng danh mục; menu mở dạng lưới hai cột, chuyển một cột trên màn hình rất hẹp; tự đóng sau khi chọn trang; cập nhật `aria-expanded` và `aria-controls`.
- Đồng bộ màu nền, sidebar, thẻ, nút, trạng thái, bảng, biểu đồ và thành phần dữ liệu theo bảng màu 247; giữ nguyên cấu trúc và logic thống kê.
- Cần kiểm tra deployment production sau khi Vercel hoàn tất; chưa khẳng định đã kiểm thử tương tác thực tế trên thiết bị.


## 2026-12-05 — Khắc phục chậm/đơ mục Hội tụ – Phân kỳ

- Rà soát đường gọi menu: trang `convergence` đã được gắn đúng với nút điều hướng và hàm `renderConvergence()`.
- Xác định điểm nghẽn đáng kể ở `renderTwoClusterView()`: trước đây thuật toán fit hai cụm chạy trên toàn bộ hơn 7.600 kỳ mỗi lần dữ liệu được tải, trong khi biểu đồ chỉ trình bày 120 kỳ gần nhất.
- Tối ưu chỉ fit 120 kỳ mới nhất theo đúng phạm vi biểu đồ, vẫn giữ nguyên thuật toán phân cụm, thứ tự thời gian, trạng thái gần nhất và thống kê 29 chuyển tiếp.
- Giữ nền sáng và bảng màu 247 hiện tại; không thay đổi công thức của trang hội tụ một tâm.
- Cần kiểm tra trạng thái production và tải trang sau triển khai; chưa tuyên bố đã kiểm thử trực tiếp tương tác trên thiết bị người dùng.


## 2026-12-05 — Khôi phục mô hình hai cụm trên toàn bộ lịch sử và liên kết Dự đoán

- Điều chỉnh lại quyết định tối ưu trước đó: không giới hạn đầu vào phân tích hai cụm ở 120 kỳ. Mô hình `fitTwoCircularClusters` được chạy tuần tự trên toàn bộ lịch sử đã tải; thứ tự thời gian được giữ nguyên và ghép nhãn hai cụm giữa các kỳ.
- Kết quả toàn bộ chuỗi được lưu trong bộ nhớ dùng chung `twoClusterHistory` để trang Hội tụ – Phân kỳ và trang Dự đoán sử dụng cùng một mô hình, cùng hai tâm cụm và cùng lịch sử khoảng cách hai tâm.
- Biểu đồ khoảng cách hai tâm chỉ vẽ 120 điểm gần nhất để dễ đọc; đây là giới hạn hiển thị, không phải giới hạn dữ liệu tính toán. Thẻ trạng thái cho biết tổng số kỳ đã được xử lý.
- Dự đoán thử nghiệm được chuyển từ tâm vòng tròn một tâm của cửa sổ ngắn sang hai tâm của kỳ mới nhất trong mô hình hai cụm toàn lịch sử. Xếp hạng ứng viên theo khoảng cách vòng tròn gần nhất đến một trong hai tâm; tần suất 30 kỳ gần nhất chỉ dùng phá hòa.
- Điểm nghiên cứu kết hợp độ gọn bán kính cụm trung bình dài hạn, thay đổi khoảng cách hai tâm ở cửa sổ gần đây và vị trí khoảng cách hiện tại so với trung bình lịch sử. Điểm này là heuristic mô tả, không phải xác suất trúng; cần backtest rolling-origin và đối chứng ngẫu nhiên trước khi diễn giải dự báo.
- Lưu ý hiệu năng: việc fit toàn bộ 7.633 kỳ có thể tốn thời gian trên thiết bị yếu. Bộ nhớ đệm dùng chung ngăn trang Dự đoán chạy lại toàn bộ quá trình sau khi trang Hội tụ đã tính xong. Nếu cần tối ưu tiếp, phải tối ưu cách tính nhưng tuyệt đối không cắt bớt lịch sử đầu vào.
- Commit mã: 08a29f03632520a7ab8dc9799d98aae26c816c7d.


## 2026-12-06 — Mô phỏng dịch chuyển có hướng của hai tâm ảo

- Dữ liệu nguồn được đọc trực tiếp từ `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`; phiên bản CSV SHA `d8025bab3bb3ab8854fd21cb6ea1411bc242eda6`, gồm 7.635 kỳ từ 01/10/2005 đến 05/12/2026. Dùng 26 vị trí G1–G7, loại giải Đặc biệt.
- Mỗi kỳ fit hai đoạn liên tiếp trên vòng 00–99 bằng tối thiểu hóa SSE. Ghép nhãn hai tâm ở hai kỳ liên tiếp bằng cách chọn hoán vị có tổng khoảng cách vòng tròn nhỏ nhất. Dịch chuyển có dấu là cung ngắn nhất trong khoảng [-50, 50).
- Kết quả chuỗi thực: tương quan dịch chuyển có dấu giữa tâm 1 và tâm 2 = 0,8574; hai tâm cùng chiều ở 87,58% chuyển tiếp, ngược chiều ở 12,39%; tương quan độ lớn dịch chuyển = 0,5515. Độ dịch chuyển tuyệt đối trung bình lần lượt 12,79 và 12,84 đơn vị vòng.
- Kiểm soát hình học thuật toán: tạo 3.000 cặp độc lập, mỗi cặp gồm hai kỳ giả lập độc lập với 26 số lấy đều có hoàn lại từ 00–99; chạy lại chính xác thuật toán fit và ghép nhãn. Null thu được tương quan có dấu 0,8549; cùng chiều 87,47%; ngược chiều 12,47%; tương quan độ lớn 0,5506.
- Kết luận quan trọng: mức cùng chiều và tương quan rất cao trong dữ liệu thực gần như trùng với null độc lập. Vì vậy không có bằng chứng rằng hai tâm phối hợp dịch chuyển theo một quy luật thời gian; phần lớn tín hiệu cùng chiều có thể được tạo ra bởi hình học của phép phân cụm và quy tắc ghép nhãn gần nhất. Không diễn giải 87,58% cùng chiều như một quy luật xổ số.
- Tương quan tại độ trễ +1 giảm còn khoảng 0,035; các độ trễ +2 đến +7 gần 0. Đây cũng không gợi ý quan hệ dẫn trước ổn định giữa hai tâm.
- Mã tái lập: `research/directed-center-motion.js`; chạy `node research/directed-center-motion.js path/to/xsmb-2-digits.csv 3000`. Mã in chuỗi dịch chuyển từng ngày để dùng dựng bản đồ vận động.
- Giới hạn: null hiện tại kiểm tra hình học fit/ghép nhãn trên hai kỳ độc lập, chưa mô phỏng toàn bộ cấu trúc thời gian hoặc mọi đặc tính của quy trình quay. Bước tiếp theo là kiểm định hoán vị theo khối trên chuỗi gốc và kiểm tra tính bền vững khi thay đổi cách ghép tâm/định nghĩa cụm, trước khi xem xét bất kỳ ứng dụng dự báo nào.


## 2026-12-06 — Kiểm định độ nhạy nhãn và dự báo hướng dịch chuyển

- Tiếp tục trên cùng CSV SHA `d8025bab3bb3ab8854fd21cb6ea1411bc242eda6`, 7.635 kỳ, 26 vị trí G1–G7; giải Đặc biệt bị loại khỏi mô hình cụm.
- Kiểm tra độ nhạy cách gán nhãn: thay ghép nhãn tối thiểu tổng khoảng cách bằng quy tắc độc lập sắp hai tâm theo giá trị số tăng dần ở từng kỳ. Tương quan dịch chuyển có dấu vẫn gần như giữ nguyên: 0,8574 với ghép nhãn gần nhất và 0,8568 với nhãn số tăng dần; tỷ lệ cùng chiều tương ứng 87,58% và 87,97%. Điều này cho thấy hiện tượng không chỉ phụ thuộc vào bước ghép nhãn; cấu trúc hình học của phép chia hai cụm cũng có thể tạo ra tương quan mạnh.
- Kiểm tra dự báo: dùng dịch chuyển quan sát từ kỳ t sang t+1 để ngoại suy hai tâm từ t+1 sang t+2; đếm số trong 26 vị trí kỳ t+2 nằm cách một trong hai tâm dự phóng không quá 5 đơn vị vòng. Trên toàn bộ 7.633 mục tiêu, dự phóng chuyển động đạt trung bình 5,196 số, thấp hơn baseline giữ nguyên hai tâm 5,254 số (chênh lệch -0,058 số/kỳ).
- Đối chứng tráo khối giữ nguyên cặp dịch chuyển của hai tâm: lấy 3.000 mục tiêu phân bố đều theo thời gian và 500 lần tráo khối các vector (delta tâm 1, delta tâm 2), với độ dài khối 7, 14, 30 kỳ. Mức cải thiện quan sát trong mẫu kiểm tra là -0,064 số/kỳ; trung vị null lần lượt -0,061, -0,063, -0,059; p một phía cho giả thuyết chuyển động thực cải thiện hơn tráo khối lần lượt khoảng 0,523; 0,513; 0,563. Không có bằng chứng chuyển động theo thời gian mang thêm thông tin dự báo so với tráo khối; đồng thời bản thân cách dự phóng còn kém baseline đứng yên.
- Lưu ý diễn giải: tráo khối này giữ nguyên hai thành phần dịch chuyển đi cùng nhau trong mỗi vector, nhờ vậy không phá hủy tương quan cùng-kỳ do thuật toán phân cụm tạo ra. Kết quả khác với việc tráo riêng chuỗi một tâm, vốn không phải đối chứng phù hợp để đánh giá liên hệ giữa hai tâm.
- Kết luận cập nhật: chưa thấy lợi thế dự báo từ hướng dịch chuyển của hai tâm. Không dùng các tỷ lệ cùng chiều hoặc tương quan cao làm tín hiệu chọn số. Đây là kiểm tra chẩn đoán trên lịch sử đã quan sát, chưa phải thử nghiệm dự báo tiền đăng ký với giai đoạn holdout mới hoàn toàn.
- Mã tái lập: `research/center-motion-validation.js`; chạy `node research/center-motion-validation.js path/to/xsmb-2-digits.csv 500`.
- Commit mã kiểm định: `950ed140936d023568a56ffe4d081d8205a21bd3`.


## 2026-12-06 — Kiểm định theo thời gian ngoài mẫu: hướng dịch chuyển hai tâm

### Mốc và dữ liệu
- Nguồn: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`; SHA `d8025bab3bb3ab8854fd21cb6ea1411bc242eda6`.
- 7.635 kỳ từ 01/10/2005 đến 05/12/2026; mỗi kỳ dùng 26 vị trí G1–G7, loại giải Đặc biệt.
- Chia theo thời gian: giai đoạn phát triển 01/10/2005–31/12/2016; giai đoạn kiểm định bắt đầu 01/01/2017. Do cần hai kỳ trước để tạo dự báo t+2, có 3.564 kỳ mục tiêu từ 01/01/2017 đến 03/12/2026.
- Mốc chia được ghi cố định trong mã. Không xáo trộn ngẫu nhiên train/test.

### Quy trình đã khóa cho phép kiểm tra này
- Mỗi kỳ fit hai đoạn liên tiếp trên vòng 00–99, tối thiểu hóa tổng SSE, mỗi cụm tối thiểu 2 vị trí.
- Ghép nhãn hai tâm giữa hai kỳ liên tiếp bằng hoán vị có tổng khoảng cách vòng tròn nhỏ nhất.
- Dự báo mục tiêu t+2 bằng cách lấy tâm ở t+1 rồi lặp lại đúng một lần dịch chuyển có dấu quan sát từ t sang t+1.
- Điểm đánh giá: số trong 26 vị trí G1–G7 nằm cách một trong hai tâm dự phóng không quá 5 đơn vị vòng.
- Baseline chính: giữ nguyên hai tâm tại vị trí t+1, không ngoại suy chuyển động.
- Baseline tham chiếu đều: với mỗi ngày, tính chính xác độ phủ của hợp hai vùng tâm ±5; kỳ vọng số vị trí trúng vùng nếu 26 vị trí độc lập đều trên 00–99 là 26 × tỷ lệ độ phủ.
- So sánh chênh lệch theo từng kỳ bằng moving-block bootstrap vòng tròn, khối 30 kỳ, 10.000 lần lặp.

### Kết quả holdout
- Ngoại suy hướng chuyển động: trung bình 5,154 vị trí/kỳ.
- Giữ hai tâm đứng yên: 5,238 vị trí/kỳ.
- Kỳ vọng đều theo độ phủ vùng dự phóng: 5,207 vị trí/kỳ.
- Chênh lệch ngoại suy trừ baseline đứng yên: −0,0836 vị trí/kỳ.
- Khoảng 95% bootstrap khối 30 kỳ cho chênh lệch: [−0,1849; +0,0157].
- Ngoại suy tốt hơn ở 1.460 kỳ, kém hơn ở 1.555 kỳ, hòa ở 549 kỳ; tổng 3.564 kỳ.
- Kết quả không cho thấy lợi thế của việc kéo dài hướng dịch chuyển. Ước lượng điểm còn thấp hơn baseline giữ tâm đứng yên và thấp hơn nhẹ cả kỳ vọng đều theo độ phủ vùng.

### Diễn giải và giới hạn
- Không có bằng chứng rằng hướng dịch chuyển gần nhất của hai tâm cải thiện khả năng bao phủ các số ở kỳ t+2.
- Đây là kiểm định hồi cứu theo mốc thời gian, không phải thử nghiệm tiền đăng ký hoàn toàn độc lập: ý tưởng và họ phương pháp đã được khảo sát trước khi chính thức khóa mốc chia này. Do đó không được gọi đây là xác nhận prospective hay dùng làm tín hiệu chọn số.
- Bước xác nhận sạch tiếp theo: giữ nguyên mã, ngưỡng ±5, baseline và tiêu chí; không tinh chỉnh theo kết quả mới. Chỉ đánh giá các kỳ phát sinh sau 05/12/2026 trong một đợt cập nhật tương lai, ghi lại trước mỗi lần xem kết quả.
- Không dùng giải Đặc biệt trong phân cụm hoặc điểm đánh giá.
- Mã tái lập: `research/temporal-holdout-center-motion.js`; chạy `node research/temporal-holdout-center-motion.js path/to/xsmb-2-digits.csv 10000`.
- Commit mã kiểm định: `e4c4698d28364ea2b890987ded4013fe25221999`.
- Trang nghiên cứu trong ứng dụng được bổ sung thẻ kết quả holdout và mốc dữ liệu mới nhất; README cũng cập nhật 7.635 kỳ đến 05/12/2026.
- Commit trang nghiên cứu: `b07d9dc78960f6b1b50c92f0f0ec4d0e3caf5e90`; commit README: `d70b01013f431571181f66fdfffb5180f343e68c`.

### Trạng thái khi tạm dừng
- [x] Phân tích độ nhạy cách gán nhãn tâm.
- [x] Đối chứng tráo khối cặp dịch chuyển.
- [x] Kiểm định hồi cứu theo thời gian 2017–2026.
- [x] Đưa kết quả tóm tắt lên trang Nhật ký nghiên cứu trong ứng dụng.
- [ ] Chờ dữ liệu sau 05/12/2026 để chạy xác nhận prospective, không thay đổi phương pháp đã khóa.
- [ ] Khi cập nhật dữ liệu mới, chạy script holdout, so sánh với baseline đứng yên và ghi kết quả mới vào nhật ký trước khi cân nhắc thay đổi mô hình.


## 2026-12-06 — Cải thiện hiển thị mục Dự đoán
- Yêu cầu giao diện: các số ứng viên phải lớn, rõ và tạo điểm nhấn trực quan.
- Đã thay lưới tần suất nhỏ bằng thẻ số riêng, hiển thị số hai chữ số cỡ lớn, thứ hạng TOP và điểm xếp hạng.
- Nhóm 5 số đứng đầu được nhấn bằng tông vàng nhạt; các số còn lại dùng nền xanh dịu, tương phản cao.
- Bố cục responsive: 5 cột trên màn hình lớn, 4 cột trên tablet và 2 cột trên điện thoại.
- Chỉ thay đổi cách trình bày; không thay thuật toán xếp hạng, dữ liệu, ngưỡng hay ý nghĩa thống kê. Thứ hạng không đồng nghĩa xác suất trúng cao hơn.
- Tệp cập nhật: `index.html`; commit giao diện: `32dea8e9e9ffe9cf79499cd93f76a91b3dd979d6`.


## 2026-12-06 — Tinh chỉnh phân cấp màu mục Dự đoán
- Phản hồi giao diện: phiên bản số quá lớn; cần tạo cảm giác hấp dẫn bằng phân cấp màu theo thứ hạng.
- Đã thu gọn thẻ số (khoảng 78–88 px), tăng mật độ lưới; số đứng đầu có màu xanh ngọc nổi bật, nhóm giữa xanh lam nhẹ, nhóm cuối giảm độ đậm/mờ hơn.
- Phân cấp dựa trên thứ hạng điểm tổng hợp tương đối: khoảng 20% đầu / 40% tiếp theo / phần còn lại. Không đổi dữ liệu, mô hình hoặc điểm xếp hạng.
- Lưu ý: điểm xếp hạng hiện tại không phải xác suất trúng đã hiệu chuẩn; màu chỉ biểu thị mức ưu tiên tương đối trong danh sách ứng viên.
- Commit giao diện: `d110194fa5e06ff5dce1547f0b3f7419e00a7b6c`.


## 2026-12-06 — Tối giản mục Dự đoán: chỉ hiển thị con số
- Theo yêu cầu giao diện, mục Dự đoán đã bỏ thông báo, ngày cập nhật, nhãn trạng thái, số lượng ứng viên, điểm tổng hợp, tâm tham chiếu, độ ổn định và phần giải thích.
- Mỗi ô chỉ còn hai chữ số; giữ phân cấp màu xanh ngọc / xanh lam / xám theo thứ hạng tương đối để danh sách dễ quan sát. Không hiển thị thứ hạng hoặc điểm trên từng ô.
- Không thay đổi thuật toán, dữ liệu, thứ tự hoặc nội dung bộ số đã khóa trong ngày.
- Commit giao diện: c94f856318d1426c92785b3c38a5f401d08dcb81.


## 2026-12-06 — Thu nhỏ ô số dự đoán thành hình vuông bo góc
- Điều chỉnh ô số trong mục Dự đoán thành dạng vuông theo tỷ lệ 1:1, bo góc nhẹ; giảm cỡ chữ và khoảng cách để danh sách gọn hơn.
- Số cột thích ứng: 10 cột màn hình lớn, 7 cột tablet, 5 cột điện thoại và 4 cột màn hình rất nhỏ.
- Giữ nguyên thứ tự số, phân cấp màu và toàn bộ thuật toán/dữ liệu.
- Commit giao diện: efe5389bb57071746e992fcf56ea7fc1dfaa025b.


## 2026-12-06 — Bootstrap theo khối cho độ bền sau chuyển cụm

- Chạy lại trên CSV nguồn SHA `d8025bab3bb3ab8854fd21cb6ea1411bc242eda6`, 7.635 kỳ từ 01/10/2005 đến 05/12/2026; 26 vị trí G1–G7, loại giải Đặc biệt. Giữ nguyên cách fit hai đoạn liên tiếp trên vòng 00–99, tối thiểu 2 quan sát mỗi cụm, ghép nhãn hai tâm giữa kỳ bằng tổng khoảng cách vòng tròn nhỏ nhất.
- Định nghĩa quan sát: số xuất hiện ở cả t và t+1; phân loại chuyển/không chuyển nhãn; chỉ tính kết quả nếu số đó xuất hiện ở kỳ đánh giá t+2 hoặc t+3; “ở lại cụm mới” nếu nhãn tại kỳ đánh giá bằng nhãn ở t+1.
- Kết quả toàn chuỗi, chân trời +2: chuyển cụm 70,51% (n=1.770); không chuyển 83,77% (n=7.713); chênh lệch -13,26 điểm phần trăm.
- Kết quả toàn chuỗi, chân trời +3: chuyển cụm 64,20% (n=1.623); không chuyển 72,02% (n=7.717); chênh lệch -7,82 điểm phần trăm.
- Giai đoạn giữ lại từ 01/01/2017, +2: chuyển 70,26% (n=844); không chuyển 83,90% (n=3.552); chênh lệch -13,64 điểm phần trăm.
- Giai đoạn giữ lại từ 01/01/2017, +3: chuyển 64,48% (n=746); không chuyển 72,30% (n=3.617); chênh lệch -7,82 điểm phần trăm.
- Bootstrap vòng tròn theo khối ngày, 1.000 lần mỗi cấu hình, CI percentile 95%, khối 7/14/30 ngày. Với +2, CI toàn chuỗi lần lượt [-15,95; -10,59], [-15,67; -10,59], [-15,70; -10,83] điểm phần trăm; holdout lần lượt [-17,36; -9,89], [-17,23; -9,94], [-17,35; -10,09].
- Với +3, CI toàn chuỗi lần lượt [-10,68; -4,84], [-10,90; -4,73], [-10,77; -4,74] điểm phần trăm; holdout lần lượt [-12,41; -3,36], [-12,42; -3,32], [-12,31; -3,46]. Trong 1.000 bootstrap replicates, chênh lệch không dương ở mọi cấu hình, ngoại trừ holdout +3, block 7 có 99,8%.
- Diễn giải: kết quả mô tả rằng nhóm chuyển cụm ít có khả năng giữ nhãn ở kỳ đánh giá hơn nhóm không chuyển; chênh lệch còn hiện diện trong giai đoạn 2017+. Tuy nhiên đây không phải bằng chứng một số sẽ “quay lại cụm cũ” hay dự báo được kỳ tiếp theo. Việc fit hai cụm tạo ranh giới và nhãn phụ thuộc toàn bộ tập số mỗi ngày; điều kiện số phải xuất hiện ở kỳ t, t+1 và kỳ đánh giá cũng tạo chọn lọc. Bootstrap theo khối xử lý một phần phụ thuộc thời gian nhưng không loại bỏ thiên lệch định nghĩa/điều kiện quan sát.
- Chênh lệch nhỏ về mẫu số so với bảng thăm dò trước đó là do lần chạy này tính lại trực tiếp toàn bộ CSV 7.635 kỳ và ghi mẫu số chính xác ở đây; không thay đổi quy tắc chọn quan sát.
- Mã tái lập: `research/cluster-membership-switch-block-bootstrap.js`; chạy `node research/cluster-membership-switch-block-bootstrap.js path/to/xsmb-2-digits.csv 1000`.
- Commit mã: `97fd87ba426feeb697c5c1be555927864eac5625`.


## 2026-12-06 — Kiểm tra số chuyển cụm có quay lại cụm cũ sau 4/5/7/10 kỳ không

- Dữ liệu: CSV XSMB SHA `d8025bab3bb3ab8854fd21cb6ea1411bc242eda6`, 7.635 kỳ 01/10/2005–05/12/2026; 26 vị trí G1–G7, không dùng giải Đặc biệt.
- Giữ nguyên fit hai đoạn liên tiếp trên vòng 00–99 (mỗi cụm tối thiểu 2 vị trí) và ghép nhãn hai cụm giữa hai kỳ liên tiếp bằng tổng khoảng cách vòng tròn nhỏ nhất.
- Định nghĩa: một số phải xuất hiện ở kỳ t và t+1. Nếu nhãn thay đổi từ t sang t+1, đo tỷ lệ nhãn ở t+h quay lại nhãn cũ tại t. Đối chứng là số không đổi nhãn từ t sang t+1; đo tỷ lệ giữ nhãn ở t+h bằng nhãn t+1. Chỉ tính nếu số xuất hiện ở kỳ t+h.
- Holdout từ 01/01/2017. Bootstrap vòng tròn theo khối ngày 7/14/30, 2.000 lần mỗi cấu hình.
- Toàn chuỗi, h=4: nhóm chuyển quay về nhãn cũ 40,77% (n=1.685); nhóm ổn định giữ nhãn 64,48% (n=7.688); chênh -23,71 điểm %.
- Holdout h=4: 40,43% (n=799) so với 64,81% (n=3.558); chênh -24,39 điểm %. CI95 bootstrap block 7/14/30 lần lượt [-28,96; -20,02], [-28,99; -19,90], [-28,68; -20,20].
- Toàn chuỗi, h=5: 44,24% (n=1.754) so với 59,14% (n=7.706); chênh -14,89 điểm %.
- Holdout h=5: 44,10% (n=839) so với 59,69% (n=3.535); chênh -15,59 điểm %. CI95 lần lượt [-20,01; -11,34], [-20,04; -11,08], [-19,68; -11,50].
- Toàn chuỗi, h=7: 45,73% (n=1.758) so với 52,93% (n=7.582); chênh -7,19 điểm %.
- Holdout h=7: 45,81% (n=836) so với 53,04% (n=3.535); chênh -7,23 điểm %. CI95 lần lượt [-11,89; -2,95], [-11,72; -3,00], [-11,33; -3,06].
- Toàn chuỗi, h=10: 46,85% (n=1.761) so với 50,59% (n=7.575); chênh -3,74 điểm %.
- Holdout h=10: 46,08% (n=779) so với 49,84% (n=3.497); chênh -3,76 điểm %. CI95 lần lượt [-8,21; +0,82], [-8,14; +0,47], [-8,06; +0,40]; các khoảng đều chạm/cắt 0, chưa đủ bằng chứng chênh lệch ở mốc 10 kỳ.
- Kết luận thận trọng: trong số các quan sát có xuất hiện ở kỳ đánh giá, nhóm vừa chuyển cụm ít quay lại nhãn cũ hơn đối chứng ổn định ở các mốc 4/5/7 kỳ; đến 10 kỳ, khác biệt suy yếu và không còn rõ theo bootstrap. Đây là độ bền nhãn phân cụm có điều kiện, không phải xác suất một số xuất hiện hay dự báo kết quả xổ số. Nhãn cụm tại các ngày tương lai được ghép tuần tự theo cặp kỳ liền trước; kết quả dài hạn có thể chịu ảnh hưởng của việc hai cụm đổi hình dạng/ý nghĩa theo thời gian.
- Mã tái lập: `research/cluster-switch-return-old.js`; chạy `node research/cluster-switch-return-old.js path/to/xsmb-2-digits.csv 2000`.
- Commit mã: `e07cf05e34f660062a5440badba93df82327333d`.


## 2026-12-06 — Phân tích chuyển cụm theo nhóm giải G1–G7

- Dữ liệu: CSV nguồn SHA `d8025bab3bb3ab8854fd21cb6ea1411bc242eda6`, 7.635 kỳ từ 01/10/2005 đến 05/12/2026; 26 vị trí G1–G7, loại giải Đặc biệt. Giai đoạn holdout bắt đầu 01/01/2017.
- Giữ nguyên thuật toán hai cụm: mỗi kỳ chia 26 số thành hai đoạn liên tiếp trên vòng 00–99, tối thiểu 2 quan sát/cụm; ghép nhãn hai tâm qua các kỳ liên tiếp bằng tổng khoảng cách vòng tròn nhỏ nhất.
- Định nghĩa: số phải xuất hiện ở cả t và t+1. Trạng thái chuyển/ổn định được xác định từ nhãn ở t và t+1. Sau đó gán số vào từng nhóm giải G1–G7 nơi số xuất hiện ở kỳ t+1 (mỗi cặp số–nhóm giải chỉ tính một lần trong một kỳ). Chỉ đánh giá nếu số tái xuất hiện ở t+h; nhóm chuyển đo tỷ lệ trở lại nhãn ở t, nhóm ổn định đo tỷ lệ giữ nhãn ở t+1.
- Holdout 2017+, chênh lệch tỷ lệ (nhóm chuyển quay lại nhãn cũ trừ nhóm ổn định giữ nhãn), bootstrap khối ngày 7/14/30, 2.000 lần:
  - G1: h=4 −23,73 đpt (n chuyển=39; đối chứng=164), CI95 khối 7: [−39,58; −7,06]; h=5 −37,21 đpt (36;146), CI [−54,66; −19,59]. h=7 và h=10 CI cắt 0.
  - G2: h=4 −16,11 đpt (72;289), CI [−29,10; −2,84]; h=5 −19,25 đpt (80;300), CI [−31,47; −6,98]. h=7 và h=10 CI cắt 0.
  - G3: h=4 −24,39 đpt (191;912), CI [−32,79; −15,87]; h=5 −15,33 đpt (203;889), CI [−23,02; −7,72]; h=7 −9,15 đpt (172;943), CI [−17,31; −1,16]. h=10 CI cắt 0.
  - G4: h=4 −22,51 đpt (129;621), CI [−31,89; −12,77]; h=5 −19,79 đpt (137;624), CI [−29,11; −10,65]. h=7 và h=10 CI cắt 0.
  - G5: h=4 −27,62 đpt (203;903), CI [−35,50; −19,86]; h=5 −14,08 đpt (211;920), CI [−22,11; −6,01]. h=7 và h=10 CI cắt 0.
  - G6: h=4 −25,75 đpt (96;449), CI [−36,25; −15,20]; h=5 −10,75 đpt (100;445), CI khối 7 cắt 0 nhẹ [−21,38; +0,20] (khối 14/30 âm); h=7 −12,37 đpt (120;438), CI [−22,45; −2,03]. h=10 CI cắt 0.
  - G7: h=4 −26,34 đpt (132;624), CI [−35,72; −17,19]; h=5 −11,19 đpt (144;612), CI [−20,09; −1,88]. h=7 và h=10 CI cắt 0.
- Các CI trên là CI chưa hiệu chỉnh cho 28 phép so sánh (7 nhóm × 4 chân trời). Không được xem các kết quả riêng lẻ là xác nhận độc lập; nguy cơ dương tính giả do thử nhiều nhóm/chân trời vẫn còn. Các nhóm giải cũng có thể cùng chứa một số ở kỳ t+1 nên quan sát giữa nhóm không hoàn toàn độc lập.
- Diễn giải thận trọng: khác biệt âm xuất hiện khá nhất quán ở các nhóm giải tại 4 kỳ; ở 5 kỳ vẫn thấy tại phần lớn nhóm; hiệu ứng yếu/không rõ ở 7–10 kỳ. Đây là độ bền nhãn cụm có điều kiện trên số tái xuất hiện, không phải xác suất xuất hiện số hoặc tín hiệu chọn số. Cần tiền đăng ký một giả thuyết tổng thể hoặc hiệu chỉnh đa kiểm định và xác nhận trên dữ liệu phát sinh sau 05/12/2026.
- Mã tái lập: `research/cluster-switch-by-prize-group.js`; chạy `node research/cluster-switch-by-prize-group.js path/to/xsmb-2-digits.csv 2000`.
- Commit mã: `86826be7195d7653ceef5bceea77f10ccdb5f915`.


## 2026-12-06 — Ghi nhận nguyên tắc cốt lõi của mô hình dự đoán

Theo thống nhất của chủ dự án, mô hình dự đoán LotoLab phải tổng hợp toàn bộ kết quả nghiên cứu đã được kiểm định. Mỗi nghiên cứu mới đều phải được đánh giá khả năng tác động đến mô hình; chỉ cập nhật quy tắc/trọng số khi có bằng chứng đủ tốt. Kết quả yếu hoặc không vượt đối chứng không được tự động biến thành tín hiệu dự đoán.

Mọi thay đổi mô hình phải có kiểm định ngoài mẫu, đối chứng phù hợp, xem xét đa kiểm định/overfitting, lưu phiên bản, ghi rõ nghiên cứu làm căn cứ, trọng số trước–sau và kết quả kiểm thử trước–sau. Không được âm thầm thay đổi thuật toán. Điểm dự đoán không được gọi là xác suất thực tế nếu chưa hiệu chuẩn và kiểm chứng.

Tài liệu chuẩn bắt buộc: `MODEL_CORE_PRINCIPLES.md` (ở thư mục gốc repository). Áp dụng cho tất cả nghiên cứu, thuật toán dự đoán và cập nhật giao diện LotoLab.


## 2026-12-06 — Hiệu chỉnh đa kiểm định cho phân tích chuyển cụm theo G1–G7

- Dữ liệu: CSV nguồn SHA `d8025bab3bb3ab8854fd21cb6ea1411bc242eda6`, 7.635 kỳ từ 01/10/2005 đến 05/12/2026; holdout từ 01/01/2017; 26 vị trí G1–G7, loại giải Đặc biệt.
- Giữ nguyên định nghĩa sự kiện và cách phân cụm của nghiên cứu trước. Kiểm tra đồng thời 28 so sánh (7 nhóm giải × 4 chân trời 4/5/7/10 kỳ).
- Chạy bootstrap vòng tròn theo khối ngày 7/14/30, 5.000 lần mỗi cấu hình. Mỗi lần lấy mẫu giữ đúng độ dài chuỗi holdout. Với mỗi so sánh, dùng tail proportion lớn nhất trong ba độ dài khối như thước đo bảo thủ, sau đó hiệu chỉnh Holm trên toàn bộ 28 so sánh.
- Lưu ý phương pháp quan trọng: tail proportion từ phân bố bootstrap percentile không phải p-value hoán vị chính xác dưới giả thuyết không. Vì vậy kết quả Holm dưới đây chỉ là sàng lọc thăm dò, không phải xác nhận thống kê cuối cùng.
- Sau hiệu chỉnh Holm, các so sánh có adjusted tail < 0,05:
  - Mốc +4: G3, G4, G5, G6, G7 (chênh lệch lần lượt −24,39; −22,51; −27,62; −25,75; −26,34 điểm phần trăm).
  - Mốc +5: G1, G3, G4, G5 (−37,21; −15,33; −19,79; −14,08 điểm phần trăm).
  - Không có so sánh nào ở +7 hoặc +10 còn dưới 0,05 sau hiệu chỉnh.
  - G1 +4 có chênh −23,73 điểm phần trăm nhưng adjusted tail 0,115; G2 +4 có −16,11 điểm phần trăm nhưng adjusted tail 0,299. Không vượt ngưỡng sau hiệu chỉnh.
- Kết luận: một phần khác biệt ở 4–5 kỳ vẫn nổi bật khi sàng lọc đa kiểm định; tín hiệu ở 7–10 kỳ không còn rõ. Tuy nhiên đây vẫn là tỷ lệ giữ/quay lại nhãn cụm trong nhóm số đã tái xuất hiện, không phải xác suất xuất hiện số và không chứng minh lợi thế dự đoán.
- Giới hạn còn lại: nhóm giải có thể chứa trùng cùng một số, các so sánh phụ thuộc nhau; điều kiện tái xuất hiện gây chọn lọc; bootstrap đếm theo ngày chưa mô hình hóa toàn bộ cấu trúc phụ thuộc của từng số. Cần kiểm định hoán vị theo khối bảo toàn cấu trúc chuỗi, một kiểm định tổng thể không trùng số và xác nhận prospective trước khi đưa bất kỳ tín hiệu nào vào mô hình dự đoán.
- Mã tái lập: `research/cluster-switch-prize-group-holm.js`; chạy `node research/cluster-switch-prize-group-holm.js path/to/xsmb-2-digits.csv 5000`.
- Commit mã: `f1ea6b38dba09b23c6a1f6fbc6e85e87d1cabcb6`.


## 2026-12-06 — Kiểm tra tổng thể không đếm trùng số giữa các nhóm giải

- Mục tiêu: kiểm tra xem khác biệt chuyển cụm có còn khi mỗi số chỉ được tính một lần trong mỗi kỳ, không phân bổ lặp vào nhiều nhóm G1–G7.
- Dữ liệu: CSV SHA `d8025bab3bb3ab8854fd21cb6ea1411bc242eda6`, 7.635 kỳ, 01/10/2005–05/12/2026; holdout từ 01/01/2017. Một số phải xuất hiện ở t và t+1; nhóm chuyển đo tỷ lệ quay về nhãn cũ tại t+h, nhóm ổn định đo tỷ lệ giữ nhãn tại t+1; chỉ tính khi số xuất hiện tại t+h.
- Bootstrap vòng tròn theo khối ngày 7/14/30, 5.000 lần; hiệu chỉnh Holm trên 4 chân trời. Tail proportion bootstrap là thước đo thăm dò, không phải p-value hoán vị chính xác.
- Holdout +4: nhóm chuyển quay về nhãn cũ 40,43% (n=799), nhóm ổn định giữ nhãn 64,81% (n=3.558), chênh −24,39 điểm %. CI95 theo khối 7/14/30 đều xấp xỉ [−28,7; −20,0] điểm %; Holm adjusted tail 0,0016.
- Holdout +5: 44,10% (n=839) so với 59,69% (n=3.535), chênh −15,59 điểm %. CI95 đều xấp xỉ [−20,0; −11,2] điểm %; Holm adjusted tail 0,0016.
- Holdout +7: 45,81% (n=836) so với 53,04% (n=3.535), chênh −7,23 điểm %. CI95 đều xấp xỉ [−11,6; −2,8] điểm %; Holm adjusted tail 0,0032.
- Holdout +10: 46,08% (n=779) so với 49,84% (n=3.497), chênh −3,76 điểm %. CI95 đều cắt 0; Holm adjusted tail 0,103.
- Kết luận: xu hướng chênh lệch vẫn tồn tại khi mỗi số chỉ được tính một lần, nên không chỉ do việc cùng một số xuất hiện ở nhiều nhóm giải. Khác biệt giảm dần theo chân trời và không còn rõ ở +10. Dù vậy, đây vẫn là độ bền nhãn cụm có điều kiện trên việc số tái xuất hiện; không phải xác suất xuất hiện và chưa phải tín hiệu dự báo.
- Mã tái lập: `research/cluster-switch-overall-unique-number.js`; chạy `node research/cluster-switch-overall-unique-number.js path/to/xsmb-2-digits.csv 5000`.
- Commit mã: `e8feb8f03a4cf9dd9de7820516e2703449c7667c`.


## 2026-12-06 — Đồng bộ kết quả nghiên cứu lên giao diện website và mục Dự đoán

- Cập nhật `index.html` để mục **Dự đoán thử nghiệm** công khai cấu trúc trọng số nền hiện tại: 40% khoảng cách tới hai tâm cụm; 25% vị trí tương đối với tâm ảo (có điều kiện theo độ mạnh kiểm định); 20% chỉ báo chu kỳ; 15% tần suất 30 kỳ gần nhất.
- Thêm thông báo rõ ràng rằng các nghiên cứu chuyển cụm/giữ cụm/quay lại cụm hiện chưa được đưa vào điểm xếp hạng, không thay đổi trọng số và không được diễn giải thành xác suất xuất hiện.
- Bổ sung bảng kết quả kiểm định tổng thể không đếm trùng và liên kết đến mã tái lập, nhật ký nghiên cứu.
- Không thay đổi hàm tính điểm, số lượng số được chọn, cách xếp hạng hoặc cơ chế khóa snapshot dự đoán hằng ngày. Mục tiêu là minh bạch hóa trạng thái nghiên cứu, không làm thay đổi dự đoán hiện hành khi chưa có bằng chứng đủ mạnh.
- Commit giao diện: `185b2c15a4ebb35d83761016bddd3ddaea4038c3`.
- Vercel production deployment: `dpl_CSj6UuLZDE29dKWL57Tov9GoxJaN`, trạng thái READY.


## 2026-12-07 — Đối chứng dịch vòng toàn chuỗi cho giả thuyết chuyển cụm

- Cập nhật dữ liệu nguồn: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`, blob SHA `7e924ed33c02c215ea2b46832e0c4465afde9b67`; 7.636 kỳ, từ 01/10/2005 đến 06/12/2026. Mỗi kỳ dùng 26 số G1–G7, bỏ giải Đặc biệt.
- Giữ nguyên cách fit hai đoạn liên tiếp trên vòng 00–99, tối thiểu hóa SSE, mỗi đoạn ít nhất 2 quan sát; ghép nhãn qua các kỳ bằng tổng khoảng cách vòng tròn nhỏ nhất.
- Tập giữ lại bắt đầu 01/01/2017, gồm 3.565 kỳ. Tại thời điểm t, chỉ xét số có mặt ở cả t và t+1; nhóm “chuyển” nếu nhãn thay đổi, nhóm “ổn định” nếu nhãn không đổi. Ở t+h, chỉ đánh giá nếu số xuất hiện lại; kết quả là tỷ lệ quay về nhãn cũ của nhóm chuyển trừ tỷ lệ ở lại nhãn mới của nhóm ổn định.
- Đối chứng mới: cố định các sự kiện dự báo ở giai đoạn giữ lại, sau đó dịch vòng toàn bộ chuỗi kết quả tương lai (vector hiện diện của 100 số và nhãn cụm của ngày đó) cùng nhau trong chính giai đoạn 2017+. Như vậy giữ nguyên cấu trúc chéo giữa các số trong từng ngày và thứ tự/tự tương quan thời gian của chuỗi kết quả; chỉ phá sự thẳng hàng giữa sự kiện chuyển cụm và kết quả tương lai. Lấy mẫu 2.500 độ dịch vòng, loại các độ dịch dưới 30 ngày; kiểm định một phía cho chênh lệch âm. Hiệu chỉnh Holm trên bốn chân trời +4/+5/+7/+10.
- Kết quả quan sát:
  - +4: nhóm chuyển quay về nhãn cũ 40,43% (n=799); nhóm ổn định ở lại nhãn mới 64,79% (n=3.559); chênh lệch −24,37 điểm phần trăm.
  - +5: 44,10% (n=839) so với 59,66% (n=3.537); chênh lệch −15,55 điểm phần trăm.
  - +7: 45,76% (n=837) so với 53,04% (n=3.537); chênh lệch −7,28 điểm phần trăm.
  - +10: 46,08% (n=779) so với 49,84% (n=3.497); chênh lệch −3,76 điểm phần trăm.
- Phân bố null dịch vòng (phân vị 2,5% / trung vị / 97,5% của chênh lệch):
  - +4: −4,36 / +0,11 / +4,51 điểm phần trăm; p một phía = 0,00040.
  - +5: −4,49 / +0,13 / +4,75 điểm phần trăm; p = 0,00040.
  - +7: −4,49 / +0,09 / +4,49 điểm phần trăm; p = 0,00120.
  - +10: −4,75 / +0,03 / +4,59 điểm phần trăm; p = 0,05918.
- Sau hiệu chỉnh Holm cho bốn chân trời: +4 khoảng 0,00160; +5 khoảng 0,00160; +7 khoảng 0,00240; +10 khoảng 0,05918. Kết quả cho thấy sự liên hệ thời gian rõ ở +4/+5/+7 trong phép đối chứng này; +10 không đạt ngưỡng 0,05.
- Diễn giải giới hạn: đây là kiểm định dịch vòng chẩn đoán, không phải thí nghiệm ngẫu nhiên và không chứng minh quan hệ nhân quả. Chỉ đánh giá nhãn cụm có điều kiện số tái xuất hiện ở ngày đánh giá; không đo xác suất số xuất hiện. Phân cụm có thể tự tạo biến động nhãn do hình học thuật toán. Giả thuyết đã được khám phá trên dữ liệu trước đó, nên giai đoạn 2017+ không còn là xác nhận hoàn toàn độc lập; cần xác nhận tiến cứu trên các kỳ tương lai chưa quan sát.
- Quyết định mô hình: **không thay đổi trọng số hoặc danh sách ứng viên của mục Dự đoán**. Hiệu ứng có ý nghĩa trong một phép đối chứng thời gian nhưng chưa chứng minh cải thiện dự báo việc số nào sẽ xuất hiện; không được chuyển trực tiếp thành điểm dự đoán.
- Mã tái lập: `research/cluster-switch-circular-shift-null.js`; chạy `node research/cluster-switch-circular-shift-null.js path/to/xsmb-2-digits.csv 2500`. Seed cố định 20261207.


## 2026-12-07 — Kiểm tra khả năng tái xuất hiện của số sau khi chuyển cụm

- Câu hỏi: số đã xuất hiện ở cả t và t+1, nếu nhãn cụm thay đổi từ t sang t+1, có xác suất xuất hiện lại ở t+h khác nhóm số giữ nguyên nhãn không?
- Dữ liệu: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`, blob SHA `7e924ed33c02c215ea2b46832e0c4465afde9b67`; 7.636 kỳ, 01/10/2005–06/12/2026. Tập giữ lại từ 01/01/2017 gồm 3.565 kỳ.
- Phân cụm: mỗi ngày fit hai đoạn liên tiếp trên vòng 00–99, tối thiểu 2 quan sát mỗi đoạn; ghép nhãn liên tiếp bằng tổng khoảng cách vòng tròn nhỏ nhất. Mỗi số được đếm tối đa một lần mỗi kỳ.
- Định nghĩa: số phải xuất hiện ở cả t và t+1; nhóm chuyển nếu nhãn thay đổi, nhóm ổn định nếu nhãn không đổi. Kết quả ở t+h là số đó có xuất hiện trong 26 vị trí hay không; **không yêu cầu số phải xuất hiện ở t+h** để được tính vào mẫu. Mốc +1 bị loại vì luôn đúng theo định nghĩa sự kiện.
- Có 18.957 sự kiện số-kỳ trong tập giữ lại: 3.556 sự kiện chuyển cụm và 15.401 sự kiện ổn định.
- Đối chứng: dịch vòng toàn bộ vector hiện diện 100 số của chuỗi kết quả trong riêng giai đoạn giữ lại; giữ nguyên cấu trúc chéo từng ngày và thứ tự thời gian; dịch ngẫu nhiên từ 30 ngày trở lên; 2.500 lần. Kiểm định hai phía, hiệu chỉnh Holm trên sáu chân trời +2/+3/+4/+5/+7/+10.
- Kết quả:
  - +2: nhóm chuyển xuất hiện 23,68% (n=3.556); nhóm ổn định 23,03% (n=15.401); chênh +0,65 điểm %, p hai phía ≈0,399; Holm p=1.
  - +3: 20,95% so với 23,44%; chênh −2,49 điểm %, null 95% khoảng [−1,60%; +1,59%]; p hai phía ≈0,0024; Holm p≈0,0144.
  - +4: 22,47% so với 23,11%; chênh −0,64 điểm %, p≈0,399; Holm p=1.
  - +5: 23,59% so với 22,97%; chênh +0,63 điểm %, p≈0,426; Holm p=1.
  - +7: 23,54% so với 22,97%; chênh +0,57 điểm %, p≈0,492; Holm p=1.
  - +10: 21,91% so với 22,71%; chênh −0,80 điểm %, p≈0,321; Holm p=1.
- Diễn giải: có một khác biệt giảm xuất hiện ở chân trời +3 trong phép kiểm định dịch vòng này; các chân trời còn lại không cho thấy khác biệt đáng tin cậy. Đây là một tín hiệu đơn lẻ, nhỏ (khoảng 2,5 điểm %) và chỉ xuất hiện ở một chân trời trong sáu phép thử. Kết quả chưa chứng minh tính ổn định theo giai đoạn, chưa hiệu chỉnh theo đặc tính riêng từng số/chuỗi tần suất nền và chưa cho thấy lợi ích dự báo ngoài mẫu tiến cứu.
- Quyết định mô hình: **không thay đổi trọng số, luật chọn số hoặc ảnh hưởng tới mục Dự đoán**. Không đưa kết quả +3 thành quy tắc loại số. Cần kiểm định thêm theo từng số với hiệu chỉnh nền, và xác nhận trên dữ liệu tương lai trước khi cân nhắc.
- Mã tái lập: `research/cluster-switch-reappearance.js`; chạy `node research/cluster-switch-reappearance.js path/to/xsmb-2-digits.csv 2500`.


## 2026-12-07 — Hiệu chỉnh theo từng số 00–99 và kiểm tra độ ổn định theo năm

- Mục tiêu: kiểm tra tín hiệu giảm tái xuất hiện tại +3 có còn tồn tại sau khi kiểm soát khác biệt tần suất nền giữa các số hay không.
- Dữ liệu: nguồn CSV blob SHA `7e924ed33c02c215ea2b46832e0c4465afde9b67`; 7.636 kỳ, 01/10/2005–06/12/2026. Tập giữ lại 01/01/2017–06/12/2026, 3.565 kỳ.
- Cách dựng sự kiện: mỗi số phải xuất hiện ở cả t và t+1; phân loại chuyển/ổn định theo nhãn của hai cụm tròn được ghép liên tiếp; kết quả là số đó có xuất hiện ở t+h hay không, không điều kiện hóa theo việc tái xuất hiện. Có 18.957 sự kiện: 3.556 chuyển và 15.401 ổn định.
- Hiệu chỉnh tần suất nền: với từng số 00–99, tính chênh lệch tỷ lệ xuất hiện tương lai giữa nhóm chuyển và ổn định của chính số đó; chỉ giữ số có cả hai loại sự kiện; lấy trung bình đều qua 100 số. Nhờ vậy, khác biệt nền cố hữu giữa số thường xuất hiện nhiều và số xuất hiện ít không chi phối kết quả.
- Đối chứng: dịch vòng toàn bộ vector hiện diện 100 số cùng nhau trong giai đoạn giữ lại; 3.000 lần, offset ít nhất 30 ngày; kiểm định hai phía; Holm trên sáu chân trời +2/+3/+4/+5/+7/+10.
- Kết quả hiệu chỉnh theo số:
  - +2: chênh lệch trung bình đều +0,49 điểm %, p≈0,5385; Holm p=1.
  - +3: −2,53 điểm %, p≈0,0020; Holm p≈0,0120.
  - +4: −0,84 điểm %, p≈0,2839; Holm p=1.
  - +5: +0,46 điểm %, p≈0,5798; Holm p=1.
  - +7: +0,66 điểm %, p≈0,4385; Holm p=1.
  - +10: −0,81 điểm %, p≈0,3192; Holm p=1.
- Tại +3, kết quả gộp tương ứng: nhóm chuyển 20,95% (n=3.556), nhóm ổn định 23,44% (n=15.401), chênh −2,49 điểm %. Hiệu chỉnh theo từng số cho kết quả −2,53 điểm %, cho thấy khác biệt tần suất nền cố hữu giữa các số không giải thích được tín hiệu +3 trong phép thử này.
- Kiểm tra mô tả theo năm tại +3 (không phải kiểm định độc lập, nhóm chuyển mỗi năm chỉ khoảng 80–125 sự kiện): 2017 −0,32 điểm %; 2018 +3,60; 2019 +5,10; 2020 +2,37; 2021 +3,52; 2022 −3,82; 2023 −1,57; 2024 −4,18; 2025 −6,11; 2026 −1,50. Hiệu ứng đổi dấu giữa các giai đoạn: 2018–2021 dương, 2022–2026 âm. Điều này cảnh báo tính không ổn định theo thời gian; không được xem kết quả toàn kỳ là quy luật bất biến.
- Diễn giải: bằng chứng thống kê tại +3 vẫn tồn tại sau hiệu chỉnh trung bình theo từng số, nhưng tín hiệu thay đổi theo năm và số lượng sự kiện chuyển mỗi năm tương đối nhỏ. Phép dịch vòng không loại trừ mọi yếu tố gây nhiễu thay đổi theo thời gian, và nghiên cứu được thực hiện sau khi đã khám phá dữ liệu lịch sử.
- Quyết định mô hình: **không thay đổi trọng số hay quy tắc chọn số trong Dự đoán**. Chênh lệch 2,5 điểm % ở một chân trời, không ổn định theo năm, chưa chứng minh tăng hiệu quả dự báo ngoài mẫu.
- Mã tái lập: `research/cluster-switch-number-adjusted.js`; chạy `node research/cluster-switch-number-adjusted.js path/to/xsmb-2-digits.csv 3000`.


## 2026-12-07 — Thăm dò điều kiện làm thay đổi tín hiệu chuyển cụm tại +3

- Dữ liệu: CSV blob SHA `7e924ed33c02c215ea2b46832e0c4465afde9b67`; holdout từ 01/01/2017; giữ cùng định nghĩa sự kiện và giới hạn sự kiện đủ thời gian quan sát tới +10. Có 18.957 sự kiện số-kỳ.
- Kết quả cần giải thích: số chuyển cụm so với số ổn định có chênh lệch xuất hiện tại +3; nghiên cứu này xem chênh lệch đó có thay đổi theo đặc điểm của kỳ t+1 không.
- Phương pháp: chia sự kiện thành hai nửa thấp/cao theo trung vị từng đặc điểm đo tại t+1; trong mỗi nửa, tính chênh lệch tỷ lệ xuất hiện ở +3 giữa nhóm chuyển và ổn định riêng từng số 00–99, sau đó lấy trung bình đều giữa các số có đủ cả hai nhóm. Đây là hiệu chỉnh khác biệt nền theo từng số. Không thực hiện kiểm định ý nghĩa hoặc hiệu chỉnh đa kiểm định cho sáu phép thăm dò.
- Kết quả (chênh lệch nhóm chuyển trừ nhóm ổn định; trung bình đều theo số):
  - Độ phân tán nội cụm (SSE): nửa thấp −1,55 điểm %; nửa cao −3,53; chênh tương tác cao-trừ-thấp −1,98.
  - Khoảng cách hai tâm: nửa thấp −2,20; nửa cao −2,89; tương tác −0,69.
  - Mức dịch chuyển trung bình hai tâm từ t sang t+1: nửa thấp −3,47 (98 số đủ hai nhóm); nửa cao −2,23 (100 số); tương tác +1,23.
  - Số lượng số chuyển cụm trong kỳ: nửa thấp −1,33; nửa cao −2,05; tương tác −0,71.
  - Tỷ lệ số chuyển cụm trong các số hiện diện ở cả t và t+1: nửa thấp +0,62 (82 số đủ hai nhóm); nửa cao −2,57 (100 số); tương tác −3,19.
- Gợi ý đáng kiểm tra tiếp: khi tỷ lệ chuyển cụm toàn kỳ thấp, chênh lệch +3 gần bằng 0 hoặc hơi dương; khi tỷ lệ chuyển cụm cao, chênh lệch âm khoảng 2,57 điểm %. Đây chỉ là khác biệt mô tả sau chia trung vị; không được kết luận tương tác có ý nghĩa thống kê.
- Các đặc điểm SSE và khoảng cách tâm cũng cho chênh lệch âm lớn hơn ở nửa cao, nhưng khác biệt nhỏ. Mức dịch chuyển tâm không cho thấy xu hướng làm tín hiệu mạnh hơn.
- Hạn chế: chia nhóm theo trung vị làm mất thông tin liên tục; các đặc điểm tương quan với nhau; hiệu chỉnh theo số chưa kiểm soát hoàn toàn xu hướng thời gian, lịch sử gần đây hoặc biến ẩn; phép thử là thăm dò trên dữ liệu đã xem.
- Quyết định mô hình: không thay đổi trọng số hay quy tắc chọn số trong Dự đoán. Cần kiểm định tương tác bằng mô hình liên tục/điều chỉnh thời gian, đối chứng dịch vòng có bảo toàn khối ngày và xác nhận tiền cứu trước khi xem đây là tín hiệu dự báo.
- Mã tái lập: `research/cluster-switch-moderators.js`; chạy `node research/cluster-switch-moderators.js path/to/xsmb-2-digits.csv`.


## 2026-12-07 — Kiểm tra độ nhạy ngưỡng tỷ lệ chuyển cụm (đính chính phép chia trung vị)

- Mục tiêu: kiểm tra liệu hiệu ứng tại +3 có bền vững khi thay ngưỡng phân loại tỷ lệ chuyển cụm trong ngày.
- Dữ liệu và định nghĩa: cùng nguồn CSV SHA `7e924ed33c02c215ea2b46832e0c4465afde9b67`; holdout 01/01/2017–06/12/2026; dùng sự kiện số có mặt ở cả t và t+1, kết quả có mặt ở t+3; tỷ lệ chuyển cụm ngày = số sự kiện chuyển / tổng sự kiện chuyển và ổn định trong các số có mặt ở cả hai kỳ. Có 18.957 sự kiện trên 3.555 ngày.
- Phát hiện kiểm tra chất lượng: 70,5% sự kiện rơi vào ngày có tỷ lệ chuyển cụm bằng 0; trung vị tỷ lệ ở cấp sự kiện bằng 0 (trung vị ở cấp ngày cũng bằng 0). Vì vậy phép chia trung vị theo tỷ lệ sự kiện không tạo ra hai nhóm có ý nghĩa như cách diễn giải ở mục thăm dò trước. Kết quả trước đó về median split (+0,62% và −2,57%) **không được dùng làm bằng chứng**; nó không tái lập được với định nghĩa sự kiện nhất quán.
- Phân tích ngưỡng thay thế, chênh lệch trung bình đều theo từng số trong nhóm có cả sự kiện chuyển và ổn định:
  - Ngưỡng 12,5%: dưới ngưỡng +4,14 điểm % (18 số đủ hai nhóm); từ ngưỡng trở lên −3,68 điểm % (28 số).
  - Ngưỡng 15%: dưới ngưỡng −6,73 điểm % (25 số); từ ngưỡng trở lên −0,34 điểm % (25 số).
  - Ngưỡng 17,5%: dưới ngưỡng −5,47 điểm % (25 số); từ ngưỡng trở lên +0,31 điểm % (25 số).
  - Ngưỡng 10% không đủ sự kiện chuyển trong nhóm dưới ngưỡng (chỉ 5 sự kiện chuyển), không thể diễn giải đáng tin cậy.
- Các ước lượng thay đổi mạnh khi thay ngưỡng; chiều và độ lớn không ổn định. Chúng là mô tả hậu nghiệm, không có p-value, không hiệu chỉnh đa kiểm định, và một số nhóm có ít số đủ cả hai loại sự kiện. Không chứng minh được tương tác dự báo.
- Kết luận: giả thuyết tỷ lệ chuyển cụm điều tiết hiệu ứng +3 hiện **chưa được xác nhận**. Không đưa ngưỡng 12,5%, 15% hay 17,5% vào dự đoán; không thay đổi trọng số.
- Mã tái lập: `research/cluster-switch-threshold-sensitivity.js`; chạy `node research/cluster-switch-threshold-sensitivity.js path/to/xsmb-2-digits.csv`.


## 2026-12-07 — Kiểm định ngưỡng tỷ lệ chuyển cụm và tương tác ghép cặp theo số

- Mục tiêu: kiểm tra lại gợi ý từ phép chia trung vị trước đó rằng tín hiệu +3 có thể mạnh hơn khi tỷ lệ số chuyển cụm toàn kỳ cao.
- Dữ liệu và định nghĩa: CSV blob SHA `7e924ed33c02c215ea2b46832e0c4465afde9b67`; 7.636 kỳ; tập giữ lại từ 01/01/2017; 18.957 sự kiện số-kỳ. Tỷ lệ chuyển cụm của ngày t→t+1 được tính bằng số số chuyển nhãn chia cho tổng số số xuất hiện ở cả hai kỳ và có nhãn cụm hợp lệ.
- Chia theo ngưỡng cố định, chênh lệch nhóm chuyển trừ nhóm ổn định tại +3 (trung bình đều theo số đủ cả hai loại sự kiện trong từng nhóm):
  - Ngưỡng 15%: dưới ngưỡng +0,62 điểm % (82 số đủ điều kiện); từ ngưỡng trở lên −2,57 điểm % (100 số).
  - Ngưỡng 20%: dưới ngưỡng +4,67 điểm % (96 số); từ ngưỡng trở lên −2,55 điểm % (100 số).
  - Ngưỡng 25%: dưới ngưỡng −0,70 điểm % (100 số); từ ngưỡng trở lên −2,05 điểm % (100 số).
  - Ngưỡng 10% không có đủ dữ liệu ở nhóm thấp: chỉ 5 sự kiện chuyển cụm; không diễn giải.
- Kiểm tra tương tác ghép cặp chặt hơn: chỉ giữ các số có đủ cả nhóm chuyển và ổn định ở cả hai chế độ thấp/cao; dùng cùng một tập số cho hai phía. Chỉ 22 số đáp ứng ở cả ba ngưỡng. Thống kê tương tác là (chênh lệch chuyển-trừ-ổn định ở chế độ cao) trừ (chênh lệch ở chế độ thấp):
  - Ngưỡng 15%: +7,52 điểm %; kiểm định dịch vòng p≈0,1833; Holm p≈0,3665.
  - Ngưỡng 20%: +6,39 điểm %; p≈0,2566; Holm p≈0,3665.
  - Ngưỡng 25%: +12,21 điểm %; p≈0,1093; Holm p≈0,3279.
- Đối chứng: dịch vòng đồng bộ toàn bộ vector hiện diện 100 số theo ngày trong holdout, offset ít nhất 30 ngày; 3.000 lần; kiểm định hai phía; Holm ba ngưỡng. Đây là kiểm định chẩn đoán, không phải thí nghiệm ngẫu nhiên hay chứng minh nhân quả.
- Điểm quan trọng: các chênh lệch riêng từng nhóm và tương tác ghép cặp không đồng nhất. Khi buộc so sánh cùng 22 số ở hai chế độ, tương tác không đạt ý nghĩa sau hiệu chỉnh; do đó không thể kết luận tỷ lệ chuyển cụm cao làm tín hiệu +3 mạnh lên. Kết quả phép chia trung vị trước đó có thể chịu ảnh hưởng của việc các nhóm có thành phần số khác nhau.
- Kiểm tra mô tả theo thời gian với ngưỡng 20%: 2017–2022, chế độ thấp +2,93 điểm % (91 số đủ hai nhóm), chế độ cao −3,82 (100 số); 2023–2026, chế độ thấp +4,95 (71 số), chế độ cao −0,23 (100 số). Hướng và độ lớn thay đổi theo giai đoạn; các nhóm thấp có ít sự kiện chuyển hơn và số đủ điều kiện ít hơn. Không coi đây là xác nhận độc lập.
- Kết luận: hiện chưa có bằng chứng vững chắc về một ngưỡng 10/15/20/25% có thể dùng làm quy tắc dự báo. Không cập nhật trọng số hay quy tắc chọn số trong Dự đoán.
- Mã tái lập: `research/cluster-switch-threshold-validation.js`; chạy `node research/cluster-switch-threshold-validation.js path/to/xsmb-2-digits.csv 3000`.


## 2026-12-07 — Công bố quy tắc quản trị mô hình ngay trên trang Dự đoán

- Theo yêu cầu của chủ dự án, bổ sung trên giao diện mục “Quy tắc dự đoán — nguyên tắc bắt buộc”, đặt cạnh mô hình dự đoán để luôn dễ tra cứu.
- Khẳng định nguyên tắc tổng hợp toàn bộ học thuật/kết quả đã kiểm chứng; nghiên cứu mới có thể ảnh hưởng mô hình nhưng phải qua đánh giá tái lập, holdout theo thời gian, baseline, độ lớn hiệu ứng, khoảng tin cậy, ổn định qua giai đoạn, kiểm soát đa kiểm định và so sánh hiệu quả với mô hình hiện tại.
- Công bố cách xử lý bốn mức bằng chứng: đã xác nhận độc lập; có tín hiệu nhưng chưa chắc; không hơn baseline; không tái lập/bị bác bỏ.
- Ghi rõ hai tầng cấu trúc của mô hình hiện tại: điểm quyết định số lượng ứng viên 40% tập trung + 35% hội tụ + 25% vị trí lịch sử; điểm xếp hạng từng số 40% gần hai tâm cụm + 25% tâm ảo có điều kiện + 20% chu kỳ + 15% tần suất 30 kỳ.
- Nêu rõ tâm ảo chỉ đóng góp khi cả Rayleigh và scan test đạt điều kiện; snapshot dự đoán trong ngày không tự ghi đè.
- Công khai các phát hiện chuyển cụm/tái xuất hiện và kiểm tra ngưỡng hiện chưa được tích hợp; tín hiệu +3 khoảng −2,5 điểm phần trăm không được dùng để loại số do chưa ổn định theo thời gian và chưa chứng minh lợi ích dự báo.
- Nhấn mạnh điểm/màu là thứ hạng tương đối, không phải xác suất trúng đã hiệu chuẩn; không thay đổi trọng số hoặc danh sách ứng viên theo một kết quả đơn lẻ.
- Quyết định mô hình: giữ nguyên logic và trọng số hiện hành; lần cập nhật này chỉ bổ sung minh bạch/quản trị mô hình trên giao diện, không thay đổi thuật toán dự đoán.

## 2026-12-07 — Vị trí của số sau khi chuyển cụm

- Câu hỏi: sau khi số xuất hiện ở cả kỳ t và t+1 rồi đổi nhãn cụm giữa hai kỳ, vị trí của số trong cụm mới tại t+1 (gần tâm hay xa tâm) có liên quan đến xác suất số xuất hiện lại ở +2, +3, +4, +5 hay không?
- Dữ liệu nguồn: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`, cập nhật đến 06/12/2026; 7.636 kỳ từ 01/10/2005 đến 06/12/2026; 26 vị trí G1–G7, không dùng giải Đặc biệt.
- Phân cụm giữ nguyên thuật toán hai đoạn liên tiếp tối thiểu SSE trên vòng 00–99 và ghép nhãn giữa kỳ bằng tổng khoảng cách vòng tròn nhỏ nhất. Sự kiện chỉ gồm số xuất hiện tại t và t+1, có nhãn hợp lệ ở cả hai kỳ.
- Định nghĩa vị trí: khoảng cách vòng tròn từ số đến tâm cụm được gán ở t+1, chia cho khoảng cách lớn nhất từ tâm đó đến một số bất kỳ thuộc cụm ở t+1. Chia thành bốn tứ phân vị theo các sự kiện chuyển cụm; dùng cùng ngưỡng để phân loại sự kiện ổn định. Chỉ số này đo gần/xa tâm, chưa đo trực tiếp khoảng cách tới ranh giới cụm.
- Holdout 2017–2026: 18.984 sự kiện, gồm 3.564 chuyển cụm và 15.420 ổn định. Mỗi tứ phân vị có 891 sự kiện chuyển cụm. Ngưỡng chuẩn hóa vị trí: Q1 ≤0,5111; Q2 ≤0,7239; Q3 ≤0,9205; Q4 >0,9205.
- Kết quả hồi cứu gộp, sau hiệu chỉnh theo từng số và kiểm định circular-shift:
  - +2: chênh lệch chuyển–ổn định theo Q1/Q2/Q3/Q4 lần lượt +0,66/+1,10/−1,22/−1,34 điểm phần trăm; Holm p lần lượt 1,00/1,00/1,00/1,00.
  - +3: −4,26/−0,90/−3,18/−2,62 điểm phần trăm; Holm p 0,140/1,00/1,00/1,00.
  - +4: −3,47/+0,38/−3,43/+1,49 điểm phần trăm; Holm p 0,261/1,00/1,00/1,00.
  - +5: −2,77/+0,02/+5,64/−0,01 điểm phần trăm; Holm p 0,606/1,00/0,043/1,00.
- Điểm đáng chú ý duy nhất trong hồi cứu là nhóm Q3 (vùng ngoài-trung tâm, nhưng chưa phải rìa xa nhất) ở +5 có chênh lệch +5,64 điểm phần trăm; circular-shift p≈0,0027, Holm≈0,0426 trong họ 16 phép thử theo chỉ số per-number. Tuy nhiên, đây là phát hiện sau khi đã khám phá dữ liệu, không phải kiểm định độc lập.
- Kiểm tra thời gian tách biệt: khóa ngưỡng Q1–Q4 bằng các sự kiện chuyển cụm 2017–2022 (2.165 sự kiện), sau đó kiểm tra 2023–06/12/2026 (7.437 sự kiện: 1.399 chuyển, 6.038 ổn định). Ở +5, Q3 cho chênh lệch +3,54 điểm phần trăm, nhưng circular-shift p≈0,258; Holm≈1,00. Không có phép thử nào trong 16 so sánh per-number vượt Holm 0,05 ở giai đoạn kiểm tra.
- Kiểm định: dịch vòng đồng bộ toàn bộ vector hiện diện 100 số theo ngày trong từng giai đoạn, offset tối thiểu 30 ngày; 1.500 lần cho hồi cứu và 1.000 lần cho giai đoạn kiểm tra. So sánh switched–stable trong từng tứ phân vị; chỉ số per-number lấy trung bình đều chênh lệch tỷ lệ xuất hiện của từng số có đủ cả hai nhóm. Holm được áp dụng riêng cho 16 tổ hợp vị trí × chân trời của mỗi chỉ số.
- Kết luận: hiệu ứng Q3 tại +5 không tái lập trên giai đoạn 2023–2026. Không có bằng chứng đủ bền để dùng vị trí sau chuyển cụm làm tín hiệu dự đoán; không thay đổi trọng số, số lượng ứng viên hoặc danh sách dự đoán.
- Mã tái lập: `research/cluster-switch-position-after-switch.js`; chạy `node research/cluster-switch-position-after-switch.js path/to/xsmb-2-digits.csv 1500`. Mã xuất cả phân tích hồi cứu và kiểm tra theo thời gian, pooled và per-number.
- Giới hạn: quartile là phân nhóm tương đối trên chính dữ liệu chuyển cụm; circular-shift chỉ là kiểm định chẩn đoán, không chứng minh quan hệ nhân quả; nghiên cứu vẫn có tính khám phá và cần theo dõi tiến cứu nếu muốn đánh giá lợi ích dự báo thực tế.


## 2026-12-07 — Vị trí gần ranh giới cụm sau khi chuyển cụm (kiểm tra thời gian)

- Mục tiêu: mở rộng phép đo vị trí sau chuyển cụm. Nghiên cứu trước đo khoảng cách tới tâm; lần này đo khoảng cách tới hai ranh giới của đoạn cụm tròn được khớp tại kỳ t+1.
- Dữ liệu nguồn: CSV công khai `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`; 7.636 kỳ, 01/10/2005–06/12/2026; mỗi kỳ 26 vị trí G1–G7, bỏ giải đặc biệt. Giai đoạn huấn luyện ngưỡng 2017–2022; giai đoạn kiểm tra 2023–06/12/2026.
- Sự kiện: số phải xuất hiện ở cả t và t+1, nhãn cụm hợp lệ ở hai kỳ. Giai đoạn kiểm tra có 7.437 sự kiện, gồm 1.399 chuyển cụm và 6.038 ổn định. Có 2.165 sự kiện chuyển cụm trong giai đoạn 2017–2022 để khóa ngưỡng phân vị.
- Định nghĩa: xác định hai ranh giới tại trung điểm vòng tròn giữa hai quan sát kề nhau nằm hai phía đường cắt của phân hoạch hai đoạn. Với mỗi số, lấy khoảng cách vòng tròn tới ranh giới gần nhất, chia cho khoảng cách lớn nhất tới ranh giới trong chính cụm được gán. Chia tứ phân vị theo các sự kiện chuyển cụm 2017–2022; cố định ngưỡng và áp dụng cho sự kiện chuyển/ổn định trong 2023+.
- Kết quả giai đoạn kiểm tra (chênh lệch tỷ lệ xuất hiện nhóm chuyển trừ nhóm ổn định; phép thử 500 lần, chưa phải độ phân giải cuối cùng):
  - +2: Q1 −1,49 điểm %; Q2 −0,09; Q3 +2,17; Q4 +0,46.
  - +3: Q1 −2,86 điểm %; Q2 −0,19; Q3 +2,58; Q4 −1,40.
  - +4: Q1 +4,40 điểm %; Q2 +3,87; Q3 −1,13; Q4 −4,01.
  - +5: Q1 +3,44 điểm %; Q2 −2,30; Q3 +0,52; Q4 −2,24.
- Kiểm định dịch vòng đồng bộ vector hiện diện 100 số trong giai đoạn 2023+, offset ít nhất 30 ngày; pooled và trung bình đều theo từng số; hai phía; Holm trên 16 phép thử cho từng chỉ số. Không có tổ hợp nào đạt Holm p<0,05. Giá trị p nhỏ nhất thô khoảng 0,072 (pooled Q4 ở +4) và 0,092 (per-number Q2 ở +4); sau Holm đều không có ý nghĩa.
- Diễn giải: các chênh lệch thay đổi dấu theo chân trời và tứ phân vị; không hình thành xu hướng gần ranh giới hay sâu trong cụm có tính ổn định. Với 500 lần dịch vòng, p-value chỉ có độ phân giải thô; kết quả âm tính hiện tại không phải chứng minh tuyệt đối không có hiệu ứng nhỏ.
- Quyết định mô hình: **không thay đổi trọng số, số lượng ứng viên hay quy tắc chọn số**. Không tích hợp khoảng cách ranh giới vào mô hình dự đoán.
- Mã tái lập: `research/cluster-switch-boundary-position.js`; chạy `node research/cluster-switch-boundary-position.js path/to/xsmb-2-digits.csv 500`. Nếu có tín hiệu mới ở nghiên cứu tiếp theo, tăng repetitions lên ít nhất 3.000 và xác nhận trên giai đoạn tương lai chưa xem.
- Hạn chế: ranh giới là trung điểm giữa các quan sát kề nhau qua đường cắt của phân hoạch; đây là phép đo hình học theo mô hình hai đoạn, không phải ranh giới vật lý. Circular-shift là đối chứng chẩn đoán, không chứng minh nhân quả.


## 2026-12-07 — Kiểm định độ cải thiện khoảng cách tới tâm cụm sau khi chuyển cụm (đã khóa thời gian)

- Mục tiêu: với số xuất hiện ở cả kỳ t và t+1, đo xem số đó có tiến gần tâm cụm mới hay không; kiểm tra chỉ số này có liên hệ với việc số xuất hiện lại ở +2, +3, +4, +5.
- Kiểm tra tính nhất quán trước khi phân tích: dùng đúng thuật toán fit hai đoạn tròn và ghép nhãn trong script đã lưu. Dữ liệu CSV có blob SHA `7e924ed33c02c215ea2b46832e0c4465afde9b67`, 7.636 kỳ, từ 01/10/2005 đến 06/12/2026. Khi giới hạn sự kiện đủ dữ liệu tới +5, holdout 2017+ có 18.984 sự kiện, 3.564 chuyển và 15.420 ổn định; giai đoạn huấn luyện ngưỡng 2017–2022 có 2.165 sự kiện chuyển; giai đoạn kiểm tra 2023+ có 7.437 sự kiện, gồm 1.399 chuyển và 6.038 ổn định. Các số này khớp phép dựng sự kiện của script ranh giới cụm đã lưu.
- Đính chính kiểm soát chất lượng: lần chạy inline trước đó báo 1.106 chuyển ở 2017–2022 và 747 ở 2023+ là lỗi khi chép lại thuật toán, không phải thay đổi dữ liệu. Loại bỏ hoàn toàn kết quả đó; không sử dụng trong bất kỳ kết luận nào. Script mới được tạo dựa trên đúng thuật toán đã kiểm tra.
- Định nghĩa chỉ số: `delta = khoảng cách vòng tròn từ số tới tâm cụm được gán ở t − khoảng cách tới tâm cụm được gán ở t+1`. Delta dương nghĩa là số gần tâm mới hơn; delta âm nghĩa là xa tâm mới hơn. Tính cùng một chỉ số cho sự kiện ổn định làm nhóm so sánh. Các ngưỡng Q1–Q4 được khóa theo phân vị 25/50/75 của delta trong các sự kiện chuyển cụm 2017–2022: −6,5167; +0,2625; +7,1538. Áp dụng nguyên trạng sang 2023+.
- Kết quả 2023+ (chênh lệch tỷ lệ xuất hiện ở t+h, nhóm chuyển trừ nhóm ổn định trong cùng tứ phân vị):
  - +2: pooled Q1/Q2/Q3/Q4 = −2,63 / +3,41 / −0,94 / +1,68 điểm %; không có p thô dưới 0,05.
  - +3: pooled = −3,66 / +6,59 / −3,37 / −0,87 điểm %; Q2 có p thô ≈0,0040. Chỉ số trung bình đều theo từng số ở Q2 là +8,09 điểm %, p thô ≈0,0040.
  - +4: pooled = +3,49 / −0,75 / +2,63 / −2,31 điểm %; không có p thô dưới 0,05.
  - +5: pooled = +1,80 / +1,75 / +2,16 / −4,85 điểm %; chỉ số per-number Q4 là −5,93 điểm %, p thô ≈0,0467. Các dấu hiệu này không bền sau hiệu chỉnh.
- Đối chứng: dịch vòng đồng bộ vector hiện diện 100 số theo ngày trong giai đoạn 2023+, offset tối thiểu 30 ngày; 3.000 lần, seed cố định 20261207; kiểm định hai phía. Có 32 phép thử (2 thước đo × 4 chân trời × 4 tứ phân vị). Sau Holm chung trên cả 32 phép thử, không phép thử nào đạt 0,05; Q2 ở +3 có Holm p≈0,128. Nếu tách riêng hai họ 16 phép thử theo thước đo, Q2 ở +3 có Holm p≈0,064, vẫn không đạt 0,05.
- Diễn giải: Q2 tại +3 là gợi ý đáng theo dõi, nhưng không được coi là tín hiệu đã xác nhận; các hiệu ứng khác đổi dấu theo chân trời/tứ phân vị và một số điểm biên biến mất sau hiệu chỉnh đa kiểm định. Circular-shift là kiểm định chẩn đoán, không phải thí nghiệm ngẫu nhiên hay chứng minh nhân quả; việc chia tứ phân vị và lựa chọn giả thuyết vẫn mang tính khám phá.
- Quyết định mô hình: **không thay đổi trọng số, không thêm/bớt số ứng viên, không đưa delta hoặc quy tắc chuyển cụm vào thuật toán dự đoán**. Cần tái kiểm tra tiến cứu trên dữ liệu tương lai chưa xem và đánh giá lợi ích ở toàn bộ danh sách dự đoán trước khi cân nhắc tích hợp.
- Mã tái lập: `research/cluster-switch-center-displacement.js`; chạy `node research/cluster-switch-center-displacement.js path/to/xsmb-2-digits.csv 3000`.


## 2026-12-07 — Kiểm định liên tục mức dịch chuyển về tâm cụm mới

- Tiếp nối phép thử Q1–Q4, bỏ chia tứ phân vị và kiểm tra trực tiếp độ dốc liên tục giữa delta và khả năng xuất hiện lại.
- Dữ liệu: CSV blob SHA `7e924ed33c02c215ea2b46832e0c4465afde9b67`, 7.636 kỳ, 01/10/2005–06/12/2026. Tập kiểm tra 2023+: 7.437 sự kiện đủ điều kiện, 1.399 chuyển cụm và 6.038 ổn định.
- Delta = khoảng cách tròn từ số tới tâm cụm được gán ở kỳ t trừ khoảng cách tới tâm cụm được gán ở t+1. Delta dương nghĩa là gần tâm mới hơn.
- Phương pháp: hồi quy xác suất tuyến tính theo độ dốc, loại trung bình riêng của từng số (number fixed effects) cho cả delta và kết quả; hiệu ứng báo cáo là thay đổi điểm phần trăm của tỷ lệ xuất hiện khi delta tăng 1 độ lệch chuẩn. Nhóm chuyển và ổn định phân tích riêng. Không thêm fixed effect theo năm trong mô hình này; cấu trúc thời gian được kiểm tra bằng circular-shift diagnostic.
- Null: dịch vòng đồng bộ vector hiện diện 100 số theo ngày trong giai đoạn 2023+, offset tối thiểu 30 ngày; 3.000 lần, seed 20261207; kiểm định hai phía. Holm correction chung 8 phép thử (2 nhóm × 4 chân trời).
- Nhóm chuyển cụm (n=1.399): +2 hiệu ứng +0,032 điểm %/SD, p=.960; +3 +0,409, p=.711; +4 −1,794, p=.098; +5 −2,977, p=.0093, Holm p=.0746.
- Nhóm ổn định (n=6.038): +2 −0,330 điểm %/SD, p=.527; +3 −0,116, p=.800; +4 −0,185, p=.726; +5 −0,593, p=.279. Không có kiểm định nào trong nhóm ổn định gần đạt ý nghĩa.
- Diễn giải: không thấy quan hệ liên tục ổn định giữa tiến gần tâm mới và tái xuất hiện ở +2/+3. Ở +5, nhóm chuyển có độ dốc âm (càng gần tâm mới, tỷ lệ xuất hiện lại có xu hướng thấp hơn), nhưng không qua Holm ở 8 phép thử. Kết quả Q2 dương tại +3 ở phép chia tứ phân vị trước đó không tái hiện thành xu hướng liên tục.
- Giới hạn: đây là phân tích khám phá, outcome nhị phân với hồi quy xác suất tuyến tính; fixed effects theo số không loại hết mọi biến động theo thời gian. Circular-shift là kiểm định chẩn đoán, không phải bằng chứng nhân quả. Cần đánh giá tiến cứu và kiểm tra độ bền với mô hình thời gian khác trước khi diễn giải mạnh.
- Quyết định mô hình: không tích hợp delta, không đổi trọng số, không thay đổi danh sách số dự đoán. Bằng chứng hiện tại không đạt ngưỡng xác nhận.
- Mã tái lập: `research/cluster-switch-center-displacement-continuous.js`; chạy `node research/cluster-switch-center-displacement-continuous.js path/to/xsmb-2-digits.csv 3000`.


## 2026-12-09 — Tương tác đồng thời và phụ thuộc trễ giữa hai tâm cụm

- Câu hỏi: vận tốc dịch chuyển của hai tâm cụm có đồng biến/đối biến trong cùng kỳ hay một tâm có thể dẫn dắt chuyển động của tâm còn lại ở các kỳ sau?
- Dữ liệu nguồn: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`, 7.638 kỳ hợp lệ từ 01/10/2005 đến 08/12/2026; mỗi kỳ 26 vị trí G1–G7, không dùng giải Đặc biệt.
- Phương pháp: giữ nguyên thuật toán chia hai đoạn liên tiếp trên vòng 00–99 bằng tối thiểu SSE; ghép nhãn hai tâm giữa kỳ theo tổng khoảng cách vòng tròn nhỏ nhất; vận tốc là độ dịch chuyển có dấu ngắn nhất trong [-50,50]. Kiểm tra tương quan vận tốc tâm 1 tại t với vận tốc tâm 2 tại t+lag, lag 0–5. Null dịch vòng chuỗi vận tốc tâm 2 với offset tối thiểu 30 ngày, 2.000 lần; hiệu chỉnh Holm chung 12 phép thử (6 lag × tương quan có dấu/độ lớn).
- Kết quả toàn kỳ:
  - Cùng kỳ (lag 0): tương quan vận tốc có dấu r=+0,8575; tương quan độ lớn r=+0,5516. Circular-shift p≈0,0005 cho cả hai.
  - Trễ 1 kỳ: tương quan có dấu r=+0,0352, p≈0,0045; tương quan độ lớn r=+0,0042, p≈0,724. Sau Holm trên 12 phép thử, p hiệu chỉnh của tương quan có dấu xấp xỉ 0,045; tuy vậy độ lớn hiệu ứng rất nhỏ.
  - Trễ 2 kỳ: r có dấu −0,0136 (p≈0,217); tương quan độ lớn +0,0149 (p≈0,205).
  - Trễ 3 kỳ: r có dấu +0,0126 (p≈0,278); tương quan độ lớn −0,0257 (p≈0,021), nhưng Holm p≈0,189.
  - Trễ 4 kỳ: r có dấu −0,0057 (p≈0,603); tương quan độ lớn +0,0121 (p≈0,280).
  - Trễ 5 kỳ: r có dấu −0,0031 (p≈0,793); tương quan độ lớn −0,0151 (p≈0,182).
- Kiểm tra giai đoạn 2023–08/12/2026 (1.422 chuyển động): tương quan cùng kỳ giữa hai tâm vẫn khoảng +0,854; tương quan trễ 1 kỳ chỉ khoảng +0,044. Phân rã thành chuyển động chung (v1+v2)/2 và chuyển động vi sai (v1−v2)/2 cho thấy tự tương quan lag 1 của chuyển động chung gần 0,009, còn chuyển động vi sai khoảng −0,524. Tín hiệu vi sai mạnh có khả năng chịu ảnh hưởng đáng kể từ quy tắc ghép nhãn tối thiểu khoảng cách, nên không diễn giải như quan hệ động lực học tự nhiên.
- Diễn giải: hai tâm có chuyển động đồng thời rất mạnh, nhưng đây có thể là hệ quả của cấu trúc dữ liệu chung, thuật toán phân cụm và ghép nhãn; không chứng minh tâm này dẫn dắt tâm kia. Các tương quan trễ đều gần 0; dấu hiệu lag 1 có ý nghĩa thống kê nhưng hiệu ứng r≈0,035 là rất nhỏ và không phải lợi ích dự báo.
- Quyết định mô hình: không thêm tương tác tâm, không thay đổi trọng số, số lượng ứng viên hoặc danh sách dự đoán. Không coi chuyển động đồng thời là tín hiệu độc lập.
- Mã tái lập: `research/cluster-center-cross-coupling.js`; chạy `node research/cluster-center-cross-coupling.js path/to/xsmb-2-digits.csv 2000`.
- Hạn chế: circular-shift là đối chứng chẩn đoán, không loại trừ mọi cấu trúc thời gian; dữ liệu nghiên cứu là hồi cứu; các phép thử vẫn mang tính khám phá. Cần kiểm định tiến cứu nếu sau này muốn dùng vận tốc tâm trong dự báo.


## 2026-12-09 — Thiết kế kiểm tra độ phân tán cụm và tái xuất hiện (chưa có kết luận)

- Câu hỏi: độ rộng của từng cụm, mức co/giãn so với kỳ trước và vị trí gần tâm/xa tâm có liên hệ với việc các số trong cụm xuất hiện lại ở kỳ kế tiếp hay không?
- Giữ nguyên dữ liệu đầu vào: 26 số G1–G7 mỗi kỳ, bỏ giải Đặc biệt; hai đoạn liên tiếp trên vòng 00–99 được tối thiểu hóa SSE.
- Định nghĩa độ rộng: RMS khoảng cách vòng tròn từ các số trong cụm tới tâm cụm. Độ co/giãn là thay đổi độ rộng so với kỳ trước. Vị trí trong cụm chuẩn hóa khoảng cách tới tâm bằng bán kính lớn nhất của cụm.
- Để tránh tráo nhãn cụm, sắp hai cụm theo độ rộng tăng dần ở từng kỳ trước khi tính thay đổi độ rộng; đây là thứ tự “cụm hẹp/cụm rộng”, không phải danh tính cụm xuyên thời gian.
- Thiết kế thời gian: dùng dữ liệu trước 2023 để khóa ngưỡng phân vị 25/75 cho độ rộng và thay đổi độ rộng; áp dụng nguyên trạng cho holdout từ 2023 trở đi. Outcome là số có xuất hiện ít nhất một lần trong 26 vị trí G1–G7 của kỳ kế tiếp.
- Đã thêm mã tái lập: `research/cluster-dispersion-recurrence.js`; chạy `node research/cluster-dispersion-recurrence.js path/to/xsmb-2-digits.csv`.
- Trạng thái: mới lưu thiết kế và mã tính thống kê mô tả; chưa chạy được kiểm định thống kê trên dữ liệu đầy đủ trong phiên này. Vì vậy **không công bố hiệu ứng, p-value hoặc kết luận dự báo** ở thời điểm hiện tại.
- Bước tiếp theo bắt buộc: chạy script trên đúng bản CSV đã khóa; sau đó kiểm định bằng bootstrap/block permutation theo ngày (không xáo trộn từng quan sát độc lập), so sánh baseline tần suất từng số và tỷ lệ nền, hiệu chỉnh đa kiểm định cho các chân trời +1 đến +5. Chỉ cân nhắc tích hợp nếu hiệu ứng có độ lớn thực tiễn và tái lập trên holdout/tiến cứu.
- Quyết định mô hình hiện tại: không thay đổi trọng số, số lượng ứng viên hoặc danh sách dự đoán.

## 2026-12-09 — Kết quả kiểm tra độ phân tán cụm và tái xuất hiện ở kỳ kế tiếp

- Dữ liệu: CSV công khai `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`, blob SHA `6748aab81aa4ce41a4854cf308ee37e2197659cc`; 7.638 kỳ, 01/10/2005–08/12/2026; 26 vị trí G1–G7, bỏ giải Đặc biệt.
- Mỗi kỳ fit hai đoạn liên tiếp trên vòng 00–99 bằng tối thiểu SSE. Hai cụm được sắp theo độ rộng tăng dần trong từng kỳ (hẹp/rộng), không gán danh tính xuyên thời gian. Độ rộng là RMS khoảng cách tròn tới tâm; thay đổi độ rộng so với kỳ trước; vị trí ngoài/ trong dựa trên khoảng cách tới tâm chia bán kính lớn nhất của cụm.
- Outcome: số thuộc cụm ở kỳ t có xuất hiện ít nhất một lần trong 26 số G1–G7 của kỳ t+1 hay không. Một số chỉ tính một lần trong mỗi cụm/kỳ.
- Chia thời gian: học ngưỡng phân vị 25/75 trên dữ liệu trước 2023; giữ nguyên ngưỡng khi kiểm tra từ 01/01/2023. Ngưỡng độ rộng: Q25=11,3032; Q75=13,3602. Ngưỡng thay đổi độ rộng: Q25=−1,0758; Q75=+1,1337.
- Tập huấn luyện có 143.461 quan sát số-cụm; holdout có 32.719 quan sát trên 1.422 kỳ.
- Tỷ lệ xuất hiện lại mô tả trên tập huấn luyện:
  - Độ rộng hẹp/trung bình/rộng: 23,40% / 23,29% / 22,95%.
  - Co lại/ổn định/giãn ra: 23,21% / 23,18% / 23,36%.
  - Gần tâm/vùng ngoài: 23,31% / 23,15%.
- Tỷ lệ xuất hiện lại mô tả trên holdout 2023–08/12/2026:
  - Độ rộng hẹp/trung bình/rộng: 22,40% / 22,79% / 23,32%.
  - Co lại/ổn định/giãn ra: 22,89% / 22,47% / 23,47%.
  - Gần tâm/vùng ngoài: 22,76% / 22,89%.
- Để giảm ảnh hưởng tần suất nền khác nhau giữa các số, tính chênh lệch tỷ lệ hit rộng trừ hẹp, giãn trừ co, ngoài trừ trong riêng từng số rồi lấy trung bình đều 100 số. Holdout:
  - Rộng − hẹp: +1,02 điểm phần trăm; moving-block bootstrap 30 ngày, 1.000 lần, CI 95% [−0,31; +2,47] điểm %.
  - Giãn − co: +0,49 điểm phần trăm; CI 95% [−0,73; +1,56] điểm %.
  - Ngoài − trong: +0,13 điểm phần trăm; CI 95% [−0,72; +1,00] điểm %.
- Diễn giải: holdout có xu hướng mô tả rằng cụm rộng/giãn có hit-rate cao hơn, nhưng sau điều chỉnh đều theo từng số, cả ba khoảng tin cậy đều chứa 0. Không có bằng chứng đủ chắc chắn rằng độ rộng, co/giãn hoặc vị trí gần tâm/ngoài cải thiện khả năng dự báo. Các quan sát cùng ngày và theo thời gian có phụ thuộc; moving-block bootstrap là ước lượng bất định chẩn đoán, không phải xác nhận độc lập cuối cùng.
- Quyết định mô hình: **không tích hợp độ rộng cụm, trạng thái co/giãn hoặc vị trí tâm vào mô hình dự đoán; không thay đổi trọng số, số lượng ứng viên hay danh sách số**.
- Mã tái lập: `research/cluster-dispersion-recurrence.js`; chạy `node research/cluster-dispersion-recurrence.js path/to/xsmb-2-digits.csv 1000`. Script xuất thống kê huấn luyện/holdout và moving-block bootstrap.
- Giới hạn: nghiên cứu chỉ đánh giá hit ở kỳ kế tiếp; chưa kiểm tra chân trời +2 đến +5 và chưa so sánh đầy đủ với baseline dự đoán top-k theo rolling-origin. Không diễn giải kết quả mô tả là xác suất trúng đã hiệu chuẩn.


## 2026-12-09 — Mở rộng độ phân tán cụm tới chân trời +1…+5

- Giữ nguyên dữ liệu, thuật toán hai cụm, ngưỡng huấn luyện trước 2023 và holdout 2023–08/12/2026 của thí nghiệm độ phân tán.
- Outcome được đo tại từng chân trời +1, +2, +3, +4, +5. Chỉ số so sánh là chênh lệch tỷ lệ xuất hiện của nhóm cao trừ nhóm thấp, tính riêng từng số rồi lấy trung bình đều theo số; yêu cầu mỗi số có ít nhất 10 quan sát ở cả hai nhóm.
- Dùng moving-block bootstrap theo ngày, block 30 ngày, 1.000 lần. Các khoảng dưới đây là CI 95% riêng lẻ, chưa hiệu chỉnh đồng thời cho 15 so sánh (3 đặc trưng × 5 chân trời):
  - Độ rộng rộng − hẹp: +1: +1,03 điểm % [−0,26; +2,39]; +2: −0,68 [−1,70; +0,41]; +3: +0,20 [−0,89; +1,25]; +4: +0,04 [−1,10; +1,25]; +5: +0,05 [−1,05; +1,06].
  - Độ rộng giãn − co: +1: +0,51 điểm % [−0,63; +1,64]; +2: −0,02 [−1,31; +1,33]; +3: +0,60 [−0,41; +1,54]; +4: +1,73 [+0,67; +2,86]; +5: −0,13 [−1,32; +0,99].
  - Vùng ngoài − gần tâm: +1: +0,10 điểm % [−0,83; +0,95]; +2: −0,06 [−0,83; +0,63]; +3: +0,20 [−0,61; +1,03]; +4: −0,05 [−1,07; +0,98]; +5: +0,05 [−0,91; +1,04].
- Điểm cần theo dõi: duy nhất phép đo giãn − co ở chân trời +4 có CI 95% riêng lẻ không chứa 0. Tuy nhiên đây là một trong 15 so sánh khám phá, nên không được xem là phát hiện xác nhận. Kiểm tra riêng +4 theo năm cho chênh lệch: 2023 +3,25 điểm %, 2024 −0,23, 2025 +1,62, 2026 +2,34; gộp 2023–2024 +1,68 và 2025–2026 +1,82 điểm %. Dấu dương ở nhiều giai đoạn là gợi ý, nhưng 2024 đổi dấu và việc chọn chân trời +4 sau khi quét nhiều phép thử vẫn tạo nguy cơ chọn lọc kết quả.
- Kiểm tra độ nhạy riêng cho +4, moving-block bootstrap 5.000 lần: CI 95% với block 30 ngày [+0,61; +2,83] điểm %; block 60 ngày [+0,69; +2,75]; block 90 ngày [+0,79; +2,67]. Các khoảng này vẫn là khoảng riêng lẻ sau khi đã khám phá nhiều chân trời, không thay thế kiểm định xác nhận đã định trước.
- Kết luận thận trọng: có một giả thuyết đáng theo dõi rằng cụm đang giãn có thể liên hệ với việc số xuất hiện lại sau 4 kỳ; chưa đủ điều kiện đưa vào mô hình. Cần khóa trước giả thuyết duy nhất “giãn so với co tại +4”, kiểm tra trên dữ liệu tương lai chưa xem, dùng baseline tần suất từng số và đánh giá cả lợi ích top-k/coverage. Không thay đổi trọng số, số lượng ứng viên hoặc danh sách dự đoán.
- Mã tái lập nhiều chân trời: `research/cluster-dispersion-horizons.js`; chạy `node research/cluster-dispersion-horizons.js path/to/xsmb-2-digits.csv 1000`. Mã báo CI riêng lẻ và cảnh báo rõ 15 so sánh chưa được điều chỉnh family-wise.


## 2026-12-09 — Khóa trước kiểm định tiến cứu giả thuyết co/giãn tại +4

- Đăng ký trước giả thuyết duy nhất: số thuộc cụm đang giãn có xác suất xuất hiện ở đúng kỳ +4 cao hơn số thuộc cụm đang co.
- Khóa nguyên trạng thuật toán hai đoạn liên tiếp tối thiểu SSE, xếp cụm theo độ rộng hẹp/rộng từng kỳ và so sánh cùng thứ hạng với kỳ trước. Độ rộng là RMS khoảng cách vòng tròn tới tâm.
- Ngưỡng không tái ước lượng: Δwidth ≤ −1,0758 là co; Δwidth ≥ +1,1337 là giãn; vùng giữa là trung tính và loại khỏi đối chiếu chính. Đây là ngưỡng Q25/Q75 đã học trước 2023 trong nghiên cứu trước.
- Outcome: một số được tính một lần trong mỗi cụm/ngày; hit nếu xuất hiện ít nhất một lần trong 26 vị trí G1–G7 đúng bốn kỳ sau. Không dùng giải Đặc biệt.
- Thiết kế tiến cứu: lấy 500 kỳ neo hợp lệ tiếp theo sau mốc dữ liệu lịch sử 08/12/2026; 200 kỳ đầu chỉ dùng hiệu chỉnh mô hình baseline, 300 kỳ tiếp theo là tập xác nhận khóa kín; không xem giữa kỳ, không dừng sớm.
- Endpoint chính: trung bình đều theo từng số của chênh lệch hit-rate (giãn − co), chỉ giữ số có tối thiểu 10 quan sát ở mỗi nhóm trong 300 kỳ xác nhận. Bootstrap block theo ngày neo, block chính 30 kỳ, 5.000 lần; độ nhạy 60/90 kỳ.
- Baseline dự báo: tần suất riêng từng số trong 365 kỳ hoàn tất ngay trước mỗi kỳ neo. Trên 200 kỳ hiệu chỉnh, fit logistic với fixed effect theo số, tần suất 365 kỳ và chỉ báo giãn so với co; khóa hệ số rồi so Brier score, log loss và top-10 coverage trên 300 kỳ xác nhận.
- Điều kiện cân nhắc tích hợp được khóa: CI 95% block-bootstrap của hiệu ứng chính nằm hoàn toàn trên 0; hiệu ứng ít nhất +1,0 điểm %; mô hình thêm tín hiệu cải thiện Brier có CI paired nằm dưới 0, log loss không xấu đi đáng kể; top-10 coverage không giảm; kết quả không bị chi phối bởi vài số hoặc một đoạn thời gian ngắn. Nếu thiếu bất kỳ điều kiện nào, giữ nghiên cứu ở trạng thái thử nghiệm.
- Đây là preregistration, chưa phải kết quả tiến cứu. Dữ liệu đã có chỉ đến 08/12/2026 nên chưa có outcome tương lai để kiểm định. Không sử dụng lại các kỳ lịch sử đã xem làm xác nhận độc lập.
- Quyết định mô hình: không thay đổi thuật toán dự đoán, trọng số, số lượng ứng viên hoặc danh sách số. Ngay cả khi kiểm định đạt, cần đánh giá shadow-mode riêng trước khi tích hợp.
- Tài liệu giao thức: `research/cluster-dispersion-plus4-preregistered.md`.


## 2026-12-09 — Mô phỏng null IID cho tín hiệu co/giãn tại +4

- Mục tiêu: kiểm tra xem quy trình tự tạo hai cụm, sắp theo độ rộng, đo co/giãn và kiểm tra tái xuất hiện ở +4 có tự sinh ra chênh lệch dương lớn chỉ do cơ chế phân cụm hay không.
- Mô phỏng 500 chuỗi độc lập; mỗi chuỗi có 1.427 kỳ, mỗi kỳ gồm 26 số sinh độc lập đều trên 00–99. Mỗi chuỗi có 1.422 kỳ neo đủ outcome +4. Dùng đúng thuật toán chia hai đoạn liên tiếp tối thiểu SSE trên vòng 00–99, sắp hẹp/rộng, ngưỡng khóa Δwidth co ≤ −1,0758 và giãn ≥ +1,1337, loại trung tính, khử trùng lặp số trong từng cụm/kỳ, outcome một số xuất hiện ít nhất một lần trong 26 số của kỳ t+4. Tính chênh lệch hit-rate giãn − co riêng từng số rồi trung bình đều, chỉ giữ số có tối thiểu 10 quan sát ở mỗi trạng thái.
- So với mức lịch sử đã quan sát +1,73 điểm phần trăm tại +4: chỉ 1/500 mô phỏng đạt hoặc vượt; Monte Carlo một phía có hiệu chỉnh +1 là (1+1)/(500+1)=0,00399.
- Phân bố null: trung bình +0,0516 điểm %, độ lệch chuẩn 0,6175 điểm %; phân vị 2,5/50/97,5 lần lượt −1,1227 / +0,0286 / +1,2042 điểm %. Có đủ 100 số đạt điều kiện tối thiểu trong mỗi lần mô phỏng.
- Diễn giải giới hạn: dưới null IID đều, mức +1,73 điểm % khá hiếm; điều này cho thấy hiệu ứng không dễ xuất hiện chỉ từ thuật toán phân cụm trên các số đều ngẫu nhiên. Tuy nhiên đây **không phải p-value xác nhận cho dữ liệu xổ số**: null không giữ phân bố tần suất riêng của 100 số, không giữ phụ thuộc thời gian/cấu trúc thực tế; hơn nữa +4 được chọn sau khi quét 15 phép so sánh khám phá nên có selection bias chưa được hiệu chỉnh trong mô phỏng này. Không dùng kết quả để tích hợp mô hình.
- Quyết định: giữ nguyên preregistration tiến cứu đã khóa; không thay đổi dự đoán, trọng số, số lượng ứng viên hay danh sách số. Bước kiểm tra null tiếp theo có giá trị hơn là mô phỏng bảo toàn tần suất biên của từng số và/hoặc block-resampling chuỗi thực, sau đó vẫn chờ xác nhận tiến cứu.
- Mã tái lập: `research/cluster-dispersion-iid-null.py`; chạy `python research/cluster-dispersion-iid-null.py 500 1427 404000`; yêu cầu NumPy và Numba. Seed bắt đầu 404000.


## 2026-12-11 — Thêm bảng ước tính xác suất nền theo ngày

- Bổ sung riêng trên trang “Dự đoán thử nghiệm” bảng top 10 số có xác suất nền ước tính cao nhất cho kỳ tiếp theo.
- Định nghĩa hit: một số xuất hiện ít nhất một lần trong 27 kết quả hai số cuối của kỳ (Đặc biệt + G1–G7); mỗi số chỉ được tính một lần trong mỗi kỳ.
- Cửa sổ tối đa 365 kỳ hoàn tất gần nhất. Dùng tỷ lệ hit gộp của 100 số làm prior, co rút với strength cố định 30 kỳ: p_j = (h_j + 30 × p_pool)/(n + 30). Bảng hiển thị xác suất ước tính, số kỳ hit và tỷ lệ quan sát.
- Đây là baseline Bayes co rút theo tần suất gần đây, **chưa được hiệu chuẩn/kiểm định rolling-origin**, không chứng minh số đứng đầu có lợi thế dự báo. Giao diện ghi rõ giới hạn và tách biệt khỏi điểm mô hình tổng hợp.
- Quyết định: không thay đổi thuật toán, trọng số, số lượng ứng viên, snapshot dự đoán hiện tại hoặc các nghiên cứu chưa xác nhận. Tín hiệu cụm giãn/co tại +4 tiếp tục ở chế độ nghiên cứu, không được đưa vào xác suất.
- Đặc tả và kế hoạch kiểm định: `research/daily-probability-baseline.md`. Cần thực hiện rolling-origin backtest, Brier score, log loss, reliability bins và block bootstrap trước khi nâng cấp thành xác suất dự báo chính thức.


## 2026-12-11 — Đưa bảng xác suất nền vào trang Dự đoán chính (phương án 1)

- Theo xác nhận của người dùng, đổi nhãn menu từ “Dự đoán thử nghiệm” thành “Dự đoán”; bảng xác suất được đặt tên rõ là “Top 10 xác suất nền tham khảo cho kỳ kế tiếp”.
- Giữ nguyên công thức baseline Bayes co rút: cửa sổ tối đa 365 kỳ hoàn tất, outcome một số xuất hiện ít nhất một lần trong 27 kết quả/kỳ, prior strength 30 kỳ.
- Bảng chỉ xếp hạng Top 10 và hiển thị xác suất nền ước tính, số kỳ có xuất hiện, tỷ lệ quan sát. Vẫn ghi rõ chưa phải xác suất đã hiệu chuẩn/được chứng minh có lợi thế dự báo.
- Tách biệt hoàn toàn với mô hình dự đoán tổng hợp: không thay đổi trọng số, số lượng ứng viên, snapshot hằng ngày hoặc quy tắc hiện hành; không đưa nghiên cứu co/giãn cụm +4 chưa xác nhận vào bảng.
- Kiểm tra mã hiện hữu: hàm `renderProbabilityForecast()` chạy khi mở trang Dự đoán và tính từ `draws`; chỉ thay đổi nhãn điều hướng/tiêu đề và cập nhật tài liệu, không sửa thuật toán.
- Kiểm định rolling-origin, Brier, log loss và calibration vẫn là điều kiện cần trước khi tuyên bố xác suất có lợi thế.


## 2026-12-11 — Mở rộng xác suất nền sang toàn bộ lịch sử và ba cửa sổ

- Theo yêu cầu người dùng, bảng xác suất nền có ba cửa sổ lựa chọn: toàn bộ lịch sử đang tải trong hệ thống, 365 kỳ gần nhất và 30 kỳ gần nhất. Mặc định mở ở toàn bộ lịch sử.
- Không cố định số kỳ là 7.326 nếu số bản ghi thực tế khác; giao diện lấy đúng `draws.length`, hiển thị số kỳ thực tế cùng ngày đầu/cuối của cửa sổ. Điều này tránh tuyên bố sai khi nguồn dữ liệu được cập nhật hoặc có bản ghi thiếu.
- Outcome giữ nguyên: với từng số 00–99, hit=1 nếu xuất hiện ít nhất một lần trong 27 kết quả hai chữ số cuối của kỳ (Đặc biệt + G1–G7); trùng lặp trong một kỳ chỉ tính một lần.
- Công thức giữ nguyên ở cả ba cửa sổ: `p_j=(h_j+30×p_pool)/(n+30)`, với `p_pool` là tỷ lệ hit gộp trên 100 số-kỳ. Hiển thị Top 10, xác suất Bayes làm trơn, hit-count và tỷ lệ quan sát thô.
- Đây là ba góc nhìn lịch sử, không phải ba mô hình đã được xác nhận dự báo. Không thay đổi mô hình dự đoán tổng hợp, trọng số, số lượng ứng viên, snapshot hay các nghiên cứu thử nghiệm.


## 2026-12-11 — Đưa bảng xác suất nền lên trang Dự đoán chính thức
- Đưa khối “Top 10 xác suất nền tham khảo cho kỳ kế tiếp” lên đầu trang Dự đoán để người dùng nhìn thấy ngay khi mở mục này.
- Đổi nhãn tiêu đề trang từ “Dự đoán thử nghiệm” thành “Dự đoán” ở tiêu đề trang và sự kiện page_view.
- Giữ nguyên thuật toán dự đoán tổng hợp, trọng số, số lượng ứng viên và snapshot theo ngày; bảng xác suất nền vẫn là chỉ báo tham khảo độc lập, không tác động thứ hạng mô hình chính.
- Phương pháp xác suất, cửa sổ dữ liệu và giới hạn diễn giải giữ nguyên theo `research/daily-probability-baseline.md`. Không có nghiên cứu mới nào được tích hợp vào mô hình chính trong thay đổi giao diện này.
- Commit giao diện: `c6ff2d8b7f6bdc983eaf623f37707a51e37e82ce`.


## 2026-12-11 — Kiểm định ba cửa sổ xác suất và tinh gọn giao diện

- Rolling-origin backtest trên 1.424 kỳ 2023-01-01 đến 2026-12-10; nguồn CSV có 7.640 kỳ 2005-10-01 → 2026-12-10. Mỗi dự báo chỉ dùng dữ liệu trước kỳ đó; 27 kết quả/kỳ, mỗi số tối đa một hit/kỳ.
- Brier/log loss (thấp tốt): 30 kỳ 0.182811/0.552877; 365 kỳ 0.181760/0.549891; toàn bộ 0.181380/0.548837; global 0.181341/0.548730.
- Top-10 coverage: 30 kỳ 24.38%; 365 kỳ 23.79%; toàn bộ 23.31%; global 23.19%.
- Moving-block bootstrap 30 kỳ, 5.000 lần: 30 kỳ cải thiện top-10 coverage +1.19 điểm % [0.13,2.22] nhưng Brier/log loss kém hơn global; 365 kỳ và toàn bộ không cho thấy cải thiện top-10 chắc chắn và đều kém hơn global ở Brier/log loss.
- Quyết định: giữ nguyên ba cửa sổ, không thay prior 30, không hiệu chỉnh theo holdout, không đưa vào mô hình tổng hợp. Nhấn mạnh 30 kỳ có thể hữu ích cho xếp hạng top-10 nhưng xác suất hiển thị chưa được hiệu chuẩn.
- Tinh gọn mục Dự đoán: bỏ đoạn giải thích dài, rút ngắn nhãn bộ lọc và tiêu đề cột; chỉ giữ khoảng dữ liệu, bảng và một lưu ý ngắn. Chi tiết học thuật giữ trong hồ sơ nghiên cứu, không đưa lên giao diện người xem.


## 2026-12-12 — Bộ kiểm tra dữ liệu và theo dõi mức sẵn sàng của thử nghiệm tiến cứu +4

- Thêm `research/prospective-data-audit.js`, công cụ chỉ đọc để rà soát CSV trước khi chạy nghiên cứu: đúng 28 cột theo schema đã khóa; ngày hợp lệ; 27 giá trị hai chữ số trong miền 00–99; dòng lỗi; ngày trùng; ngày bị thiếu; SHA-256 của nội dung CSV.
- Công cụ cũng đếm số kỳ sau mốc neo đã khóa 2026-12-09 có đủ bốn kỳ quay tiếp theo theo thứ tự các kỳ hoàn tất (không phải bốn ngày lịch). Nó **không đọc giá trị kết quả +4, không tính hit, không mở tập xác nhận**, không thay đổi ngưỡng hay mô hình.
- Kiểm tra nguồn dữ liệu công khai: blob SHA `3456911ab4fbb6482e2531aa82140228819cb46b`, 7641 dòng dữ liệu 28 cột, kỳ mới nhất 2026-12-11. Nguồn đang có dữ liệu đến 2026-12-11; do mốc neo phải sau 2026-12-09 và dữ liệu mới nhất chỉ đến 2026-12-11, hiện chưa có kỳ neo nào đủ bốn kỳ quay tiếp theo để hoàn tất outcome +4. Các khoảng cách ngày lịch trong CSV chỉ được báo cáo riêng; +4 luôn tính theo thứ tự kỳ quay. Vì vậy chưa có kết quả tiến cứu để phân tích; không được suy diễn từ dữ liệu lịch sử.
- Lệnh chạy: `node research/prospective-data-audit.js path/to/xsmb-2-digits.csv`.
- Quyết định: đây là công cụ kiểm soát chất lượng và tiến độ, không phải thay đổi mô hình. Giữ nguyên toàn bộ trọng số, danh sách dự đoán, baseline xác suất và giao thức +4 đã đăng ký trước.

- Làm rõ định nghĩa vận hành trong mã: +4 là bốn kỳ quay hoàn tất tiếp theo, không phải bốn ngày lịch; các ngày nghỉ/khoảng trống lịch không tự động làm hỏng chuỗi quan sát. Khoảng trống ngày lịch được báo cáo để rà soát, không dùng làm điều kiện loại kỳ.


## 2026-12-12 — Khóa giao thức nghiên cứu động học hội tụ / phân kỳ

- Trọng tâm mới: kiểm tra riêng hướng vận động của khoảng cách hai tâm (hội tụ khi dS3<0, phân kỳ khi dS3>0), thay vì chỉ phân tích độ rộng từng cụm.
- Đã khóa trước định nghĩa S, dS3, ngưỡng Q25/Q75 lấy từ giai đoạn trước 2023, outcome động học chính ở +1 và outcome phụ +3/+5, độ bền hướng, cùng outcome hit số ở kỳ kế tiếp.
- Thiết kế holdout theo thời gian; matching theo decile S ban đầu; moving-block bootstrap 30 kỳ; null phải chạy lại toàn bộ pipeline, có các mức bảo toàn tần suất biên và phụ thuộc ngắn hạn.
- Các chân trời phụ phải hiệu chỉnh Holm. Không chọn chân trời sau khi xem kết quả.
- Quyết định: đây là giao thức nghiên cứu mới, chưa có kết quả thực nghiệm và chưa tác động đến dự đoán. Nếu chỉ xác nhận động học khoảng cách mà không xác nhận outcome số, chỉ giữ làm mô tả cấu trúc.
- Tài liệu: `research/convergence-divergence-dynamics-preregistered.md`.
- Commit tài liệu: `6af05a47ad26bc1c1a42b3abd962d2c144122f4f`.


## 2026-12-12 — Kết quả vòng 1: động học hội tụ / phân kỳ

- Nguồn CSV blob SHA `3456911ab4fbb6482e2531aa82140228819cb46b`, 7.641 kỳ hợp lệ từ 01/10/2005 đến 11/12/2026; 26 số G1–G7, bỏ ĐB.
- Tín hiệu dS3 = S(t)−S(t−3), ngưỡng học trước 2023: Q25 −2.95693; Q75 +2.94940. Holdout từ 2023: 369 mốc hội tụ, 362 phân kỳ, 689 trung tính.
- ΔS(+1) trung bình: hội tụ +4.01 (chỉ 18.16% tiếp tục giảm S); phân kỳ −2.07 (33.98% tiếp tục tăng S); trung tính −1.04.
- Chênh lệch ΔS(+1) hội tụ−phân kỳ +6.0717; moving-block bootstrap 30 kỳ, 2.000 lần, seed 20261212: CI 95% [+5.4567,+6.7060].
- +3 và +5 cũng cho hướng đảo chiều trung bình. Mẫu hình phù hợp hồi quy về trung bình sau khi chọn biến động cực trị.
- Cảnh báo quan trọng: S ban đầu nhóm hội tụ thấp hơn nhóm phân kỳ 6.09 đơn vị; phân tầng decile thô có overlap kém. CI không loại bỏ confounding, selection bias hay ảnh hưởng thuật toán. Chưa chạy null bảo toàn biên và phụ thuộc chuỗi.
- Kết luận: chưa xác nhận tín hiệu dự báo số; không tích hợp, không thay đổi trọng số hoặc giao diện. Bước tiếp: null mô phỏng và kiểm soát S ban đầu chặt hơn.
- Báo cáo: `research/convergence-divergence-round1-results.md`; giao thức khóa trước: `research/convergence-divergence-dynamics-preregistered.md`.
- Commit báo cáo: `737d4ca27b9d6a182982464c02a869b5e2e3ba5b`.


## 2026-12-12 — Vòng 2: điều chỉnh theo khoảng cách ban đầu S(t)

- Trên cùng holdout, ghép mỗi mốc hội tụ với mốc phân kỳ có S(t) gần nhất (đối chứng có thể tái sử dụng). Chênh lệch ΔS(+1) giảm từ +6.07 thô xuống +0.59 với caliper 1; +0.60 ở caliper 0.5; +0.96 ở caliper 2; kết quả nhạy theo caliper.
- Hồi quy ΔS(+1) theo đa thức S(t) trên holdout: chênh lệch phần dư hội tụ−phân kỳ gần 0 ở bậc 1/2/3 lần lượt −0.0144, +0.0335, +0.0104.
- Diễn giải: khác biệt thô vòng 1 phần lớn bị giải thích bởi mức S ban đầu khác nhau/hồi quy về trung bình; chưa thấy hiệu ứng độc lập ổn định của hướng dS3.
- Giới hạn: matching có tái sử dụng đối chứng, các mốc thời gian chồng lấp; chưa bootstrap CI cho ước lượng điều chỉnh; chưa chạy null bảo toàn tần suất/phụ thuộc.
- Kết luận: không xác nhận lợi thế dự báo; không tích hợp và không đổi mô hình chính. Bước tiếp là thiết kế null theo từng số và chạy lại toàn bộ pipeline.
- Báo cáo: `research/convergence-divergence-round2-adjustment.md`.
- Commit báo cáo: `3ac722ee2cb7edaae51c0ab551ebee5056133db6`.


## 2026-12-12 — Tạm dừng phiên nghiên cứu, lưu mốc tiếp tục

- Đã rà soát lại trạng thái nhật ký sau các nghiên cứu ngày 12/12: giao thức tiến cứu co/giãn cụm tại +4 vẫn đang khóa; dữ liệu công khai được ghi nhận mới nhất đến 11/12/2026 và chưa có kỳ neo nào đủ bốn kỳ quay tiếp theo để đánh giá outcome +4.
- Công cụ kiểm tra dữ liệu `research/prospective-data-audit.js` là công cụ chỉ đọc, dùng để kiểm tra schema, ngày, giá trị, trùng lặp/khoảng trống và tiến độ đủ kỳ; không tính hit, không mở tập xác nhận và không sửa mô hình.
- Nghiên cứu hội tụ/phân kỳ: vòng 1 cho thấy khác biệt động học thô lớn nhưng có dấu hiệu hồi quy về trung bình; vòng 2 điều chỉnh theo S(t) làm hiệu ứng giảm mạnh/không ổn định. Chưa có bằng chứng độc lập đủ mạnh để dùng làm tín hiệu dự báo số.
- Việc tiếp theo khi mở lại: (1) xác minh trạng thái commit và chạy lại audit trên CSV mới nhất; (2) xây dựng null bảo toàn tần suất biên từng số và phụ thuộc ngắn hạn, chạy lại toàn bộ pipeline hội tụ/phân kỳ; (3) tiếp tục chờ các kỳ tương lai đủ điều kiện cho thử nghiệm +4; (4) chỉ báo cáo kết quả, chưa tích hợp khi chưa đạt tiêu chí đã khóa.
- Quyết định bảo toàn mô hình: không thay đổi trọng số tổng hợp, công thức, số lượng ứng viên, danh sách dự đoán hay bảng xác suất nền. Không triển khai thay đổi giao diện trong phiên lưu nhật ký này.
- Trạng thái phiên: tạm dừng theo yêu cầu người dùng; giữ nguyên các giao thức và mốc nghiên cứu để tiếp tục ở phiên sau.



## 2026-12-15 — Cập nhật dữ liệu, kiểm tra tiến cứu và snapshot dự đoán

- Nguồn CSV công khai: `https://github.com/khiemdoan/vietnam-lottery-xsmb-analysis/blob/main/data/xsmb-2-digits.csv`; kiểm tra ngày 15/12/2026, có 7.644 kỳ từ 01/10/2005 đến 14/12/2026.
- Audit schema: đúng 28 cột; 7.644 dòng hợp lệ; 0 dòng lỗi; 0 ngày trùng. Có 24 khoảng trống ngày lịch (được báo cáo riêng, không coi là lỗi vì +4 tính theo thứ tự kỳ quay hoàn tất).
- Giao thức tiến cứu +4 đã khóa với mốc sau 09/12/2026: hiện có 5 kỳ sau mốc; mới có 1 mốc neo đủ bốn kỳ tương lai là 10/12/2026 (các kỳ tiếp theo đến 14/12). Chưa đạt 200 mốc hiệu chuẩn và 300 mốc xác nhận; không mở outcome +4, không chạy kiểm định kết quả và không thay đổi mô hình.
- Chạy lại đúng thuật toán hai cụm và ghép nhãn liên tiếp trên toàn bộ 7.644 kỳ, dùng 26 số G1–G7, không gồm ĐB. Hai tâm kỳ 14/12: 84 và 28; bán kính trung bình tương ứng 11,64 và 11,00; khoảng cách hai tâm 44. Trung bình khoảng cách toàn chuỗi 44,945; bán kính trung bình toàn chuỗi 10,423.
- So sánh cửa sổ 7 kỳ mới nhất với 7 kỳ liền trước: khoảng cách hai tâm thay đổi -0,571 (có co lại nhẹ theo mô tả). Điểm co cụm 0,583; điểm hội tụ 0,511; vị trí lịch sử 0,519; điểm tổng hợp điều chỉnh số lượng 0,542, cho 15 ứng viên. Đây là điểm quy mô danh sách, không phải xác suất.
- Tâm ảo 7 kỳ = 32, nhưng kiểm định hướng tâm Rayleigh p=0,587 và quét mật độ sau hiệu chỉnh p=0,906; không đạt. Do đó virtualStrength=0 và thành phần tâm ảo 25% không đóng góp vào điểm số lần này.
- Snapshot mô hình tổng hợp cho kỳ 15/12/2026 (điểm giảm dần): 29, 84, 32, 78, 92, 26, 30, 83, 80, 35, 82, 85, 86, 24, 31.
- Bảng xác suất nền tham khảo 365 kỳ, theo định nghĩa một số có ít nhất một lần xuất hiện trong 27 kết quả mỗi kỳ và prior co rút strength 30: top 10 là 52 (29,91%), 91 (28,90%), 14 (28,39%), 83 (27,63%), 94 (27,38%), 17 (27,13%), 95 (27,13%), 13 (26,62%), 48 (26,37%), 09 (26,11%). Đây là ước tính tần suất co rút chưa hiệu chuẩn; không nhập chung với điểm mô hình tổng hợp.
- Quyết định: không thay đổi trọng số 40/25/20/15, ngưỡng, số lượng ứng viên, baseline hoặc giao diện. Không đưa các nghiên cứu co/giãn và chuyển cụm chưa xác nhận vào dự đoán. Tiếp tục thu thập các kỳ mới để tăng số mốc tiến cứu; chỉ mở phân tích +4 khi đủ cỡ mẫu theo giao thức.


## 2026-12-15 — Bổ sung phiên kiểm tra 10 vòng độc lập

Nguồn CSV được tải lại từ nhánh main của kho khiemdoan; 7.644 kỳ, 01/10/2005–14/12/2026. Dữ liệu có 28 cột đúng cấu trúc, 0 dòng không hợp lệ, 0 ngày trùng và 24 khoảng nghỉ ngày lịch. Kết quả 15/12 chưa có trong CSV nên không tự thêm.

1. **Audit dữ liệu:** cấu trúc và miền 00–99 đạt; ghi nhận riêng 24 khoảng nghỉ lịch.
2. **Cửa sổ 365 kỳ:** top 10: 52, 91, 14, 83, 94, 17, 95, 13, 48, 09. Ước tính co rút lần lượt 29,91%; 28,90%; 28,39%; 27,63%; 27,38%; 27,13%; 27,13%; 26,62%; 26,37%; 26,11%.
3. **Cửa sổ 30 kỳ:** top đầu 04 (13/30), 61 (12/30), 19/32/92/95 (11/30); biến động mạnh so với cửa sổ dài, chỉ dùng tham khảo.
4. **Hai tâm gần nhất:** 84,18 và 28,33; khoảng cách vòng tròn 44,15 (làm tròn tâm theo thuật toán đang chạy).
5. **Hội tụ/phân kỳ:** khoảng cách 10 kỳ cuối: 42,40; 48,42; 49,84; 41,21; 48,95; 43,69; 42,64; 40,69; 47,75; 44,15. Thay đổi đầu-cuối +1,75; không cho thấy chuỗi co liên tục.
6. **Chuyển động có hướng:** 5 bước cuối của hai tâm lần lượt (-7,98;-2,72), (-4,63;-3,58), (+27,50;+10,83), (+7,90;+19,47), (-12,36;-20,47). Hướng thay đổi; không ngoại suy thành tín hiệu.
7. **Turnover cụm:** trung bình 21,30% trên 39 cặp kỳ gần nhất (chỉ tính số hiện diện ở cả hai kỳ); 5 cặp cuối 0%, 20%, 50%, 0%, 16,67%. Chỉ là chẩn đoán phụ thuộc quy tắc gán nhãn.
8. **Null hình học:** 1.200 cặp mô phỏng độc lập đồng đều, seed 20261215; khoảng cách quan sát 44,15, trung vị null 46,03, phân vị dưới 32,64%. Đây là so sánh mô tả một kỳ, không phải p-value xác nhận; null không bảo toàn phụ thuộc thời gian hay tần suất biên.
9. **Rolling-origin 365 mục tiêu:** giai đoạn 11/12/2025–14/12/2026. Brier cửa sổ 365 = 0,181828 so với global = 0,181457; log loss 0,550021 so với 0,548988; số hit trung bình trong top-10 là 2,4575 so với 2,2767. Brier/log loss kém hơn baseline global; top-10 hit cao hơn nhưng chưa có CI/bootstrap trong phiên này, không đủ kết luận lợi thế.
10. **Tổng hợp:** không thay trọng số, thuật toán, ngưỡng, số ứng viên hoặc UI; không tích hợp tín hiệu tâm/hội tụ/turnover. Giữ top 365 kỳ là bảng nền tham khảo, không phải xác suất dự báo đã hiệu chuẩn.

**Giới hạn:** chưa chạy lại full holdout lịch sử và block bootstrap 5.000 lần trong phiên bổ sung; chưa đối chiếu từng bản ghi với nguồn kết quả chính thức. Tiếp tục theo dõi prospective +4 đã khóa và kiểm định block-preserving trước mọi thay đổi mô hình.


## 2026-12-15 — Phiên nghiên cứu 100 vòng (đang thực hiện, tiến độ xác minh 30/100)

### Nguồn và kiểm tra dữ liệu
- Nguồn CSV: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`, nhánh `main`; commit nguồn dữ liệu được xác định: `be0cb4da49c0d86ac09799705f46f27c73e4ee67` (commit ngày 15/12/2026).
- Bản CSV đọc được: 7.644 kỳ, từ 01/10/2005 đến 14/12/2026; 28 cột theo schema dự kiến; 0 dòng sai schema/giá trị, 0 ngày trùng. Có 24 khoảng cách ngày lịch dài hơn 1 ngày, phù hợp các ngày nghỉ/không có kỳ; không coi đó là kỳ bị thiếu khi tính theo thứ tự kỳ quay.
- Phân tích lô tô dùng 26 số G1–G7; giải Đặc biệt không đưa vào phân cụm và tần suất 26 vị trí. Nguồn cập nhật 15/12 nhưng kỳ cuối cùng trong CSV là 14/12.

### 30 vòng đã thực sự chạy
- Vòng 01: kiểm tra schema, giá trị 00–99, ngày, trùng lặp và khoảng cách lịch.
- Vòng 02–08: xếp hạng tần suất 30, 60, 120, 365, 730, 1.825 và toàn bộ 7.644 kỳ.
- Vòng 09–10: fit hai cụm tròn trên 365 kỳ gần nhất; đo tâm, khoảng cách, hướng dịch chuyển và biến thiên khoảng cách.
- Vòng 11–17: thống kê độ lệch tần suất dạng chi-square mô tả trên 7 cửa sổ nêu trên. Không diễn giải p-value iid vì phụ thuộc trong kỳ và giữa các vị trí chưa được xử lý.
- Vòng 18: giao nhau top 10 giữa cửa sổ 30/365 và 365/toàn lịch sử.
- Vòng 19: tương quan thứ hạng Spearman giữa 30/365 và 365/toàn lịch sử.
- Vòng 20: walk-forward top 10 trên 365 kỳ 11/12/2025–14/12/2026, mỗi ngày chỉ dùng dữ liệu trước ngày dự báo, so sánh 6 cửa sổ lịch sử.
- Vòng 21–30: hình học hai cụm trên 365 kỳ: khoảng cách hai tâm, độ rộng, cân bằng kích thước, dịch chuyển, tương quan dịch chuyển, tự tương quan thay đổi khoảng cách, turnover và Jaccard.

### Kết quả tần suất
- Top 10 trong 365 kỳ gần nhất: 52, 91, 14, 92, 17, 94, 13, 34, 09, 32.
- Top 10 trong toàn bộ 7.644 kỳ: 62, 52, 38, 92, 59, 79, 44, 64, 72, 54.
- Top 10 cửa sổ 30 và 365 chỉ trùng 2 số; top 10 cửa sổ 365 và toàn lịch sử cũng trùng 2 số. Spearman thứ hạng 30/365 = 0,322; 365/toàn lịch sử = 0,134. Đây là biến động thứ hạng, không phải bằng chứng dự báo.

### Kết quả walk-forward top 10
- Giai đoạn: 365 kỳ, 11/12/2025–14/12/2026; 9.490 vị trí G1–G7.
- Số hit trung bình/kỳ và đối chiếu mốc đều 2,60 hit/kỳ: cửa sổ 30 = 2,605; 60 = 2,641; 120 = 2,699; 365 = 2,732; 730 = 2,638; 1.825 = 2,652.
- Với cửa sổ 365, chênh so mốc đều = +0,132 hit/kỳ; moving-block bootstrap 30 kỳ, 10.000 lần, seed 20261215 cho CI 95% của chênh lệch [-0,049; +0,312], xác suất bootstrap chênh lệch không dương 0,0792.
- Diễn giải: chưa đủ bằng chứng để xác nhận lợi thế top 10; CI còn chứa 0, lựa chọn cửa sổ không được preregister riêng cho phép thử này. Không thay đổi bảng xác suất nền hoặc trọng số mô hình.

### Kết quả hai tâm và hội tụ/phân kỳ (365 kỳ, 11/12/2025–14/12/2026)
- Tâm cuối kỳ: 28,33 và 84,18; khoảng cách tròn 44,15. Khoảng cách trung vị 46,22; trung bình 45,39; min 33,49; max 50.
- Độ rộng RMS trung bình cụm hẹp/rộng: 11,30 / 13,25; tỷ lệ 0,853. Kích thước cụm nhỏ/lớn trung bình 11,33 / 14,67; tỷ lệ cân bằng trung bình 0,436.
- Dịch chuyển có dấu trung bình mỗi kỳ: +0,529 / +0,521; dịch chuyển tuyệt đối trung bình: 13,01 / 13,03. Tương quan dịch chuyển hai tâm: 0,860.
- Thay đổi khoảng cách hai tâm: 187 ngày/kỳ hội tụ, 177 phân kỳ; xu hướng trung bình +0,0085 mỗi kỳ. Tự tương quan bậc 1 của thay đổi khoảng cách -0,549; các độ trễ 2–7 gần 0 (0,013–0,060, ngoại trừ lag 2 = 0,041).
- Turnover nhãn thành viên trong các số xuất hiện ở hai kỳ liên tiếp: trung bình 20,51%, trung vị 16,67%; Jaccard trung bình của cụm 1 giữa hai kỳ 0,102, trung vị 0,095.
- Cụm được tối ưu hóa thành hai đoạn liên tiếp trên vòng 00–99 nên tâm/khoảng cách/turnover một phần phản ánh cấu trúc do thuật toán tạo ra. Chưa có đối chứng block-null toàn quy trình trong phiên này; các thống kê trên chỉ mô tả, không phải tín hiệu dự báo.

### Kết luận và trạng thái
- Đã hoàn thành 30/100 vòng có phép tính thực tế; 70 vòng còn lại chưa chạy trong phiên này.
- Không có kết quả nào đủ xác nhận lợi thế dự báo hoặc hiệu chuẩn xác suất. Giữ nguyên toàn bộ thuật toán, trọng số, giao diện và quy tắc dự đoán.
- Phiên này không thay đổi mã dự đoán. Các vòng 31–100 tiếp tục tập trung kiểm định dịch chuyển có hướng, hội tụ/phân kỳ đa cửa sổ, độ bền/turnover, block permutation bảo toàn phụ thuộc và holdout đã khóa trước.


## 2026-12-15 — Hoàn tất phiên nghiên cứu 100 vòng

- Đã chạy bổ sung các vòng 31–100 bằng snapshot CSV 7.644 kỳ đến 14/12/2026; hoàn tất 100/100 vòng (30 vòng đã ghi trước đó + 70 vòng bổ sung). Chi tiết từng vòng, phương pháp và số liệu: `research/session-2026-12-15-100-rounds-complete.md`.
- Các phân tích bổ sung gồm: dịch chuyển có hướng hai tâm; hội tụ/phân kỳ đa cửa sổ; bán kính/cân bằng cụm; giữ lại thành viên qua nhiều độ trễ; tần suất theo thứ trong tuần; phân bố Đặc biệt; đối chứng permutation/bootstrap; walk-forward top-10 trên 365 kỳ.
- Kết quả nổi bật: tương quan dịch chuyển hai tâm 0,848; hướng ΔS cùng dấu liên tiếp 34,5%; trung bình ΔS 730 kỳ −0,0013; moving-block bootstrap block 5/10 đều có CI chứa 0. Walk-forward top-10 cửa sổ 365 đạt 2,732 hit/kỳ so với mốc đều 2,60, nhưng CI bootstrap đã ghi nhận trước đó [−0,049; +0,312] chứa 0; chưa xác nhận lợi thế ổn định.
- Một số phép thử null chỉ là kiểm tra bất biến toán học hoặc hoán vị phá phụ thuộc; không được diễn giải như kiểm định xác nhận toàn pipeline. Phân tầng thứ trong tuần chỉ mang tính mô tả.
- Kết luận: hoàn tất 100 vòng không đồng nghĩa có 100 phát hiện. Chưa có bằng chứng đủ mạnh để thay đổi mô hình. Giữ nguyên trọng số 40/25/20/15, thuật toán, ngưỡng, số ứng viên, UI và production.


## 2026-12-15 — Phiên nghiên cứu bổ sung 100 vòng

- Đã thực thi 100/100 phép kiểm tra/diagnostic trên snapshot 7.644 kỳ đến 14/12/2026; dữ liệu nguồn commit `a957444a2ccf431934900bc4cda8ccd0cf9e5079`. Chi tiết phương pháp, danh mục 100 vòng và kết quả: `research/session-2026-12-15-next-100-rounds.md`.
- Walk-forward top-10 trên 365 kỳ cuối: cửa sổ 30/60/120/365/730/1.825 lần lượt đạt 2,663 / 2,729 / 2,693 / 2,693 / 2,567 / 2,627 lượt/kỳ; mốc tham chiếu đơn giản 2,60. Cửa sổ 60 kỳ đứng đầu nhưng CI bootstrap block10 95% [-0,016; +0,271] chứa 0; cửa sổ 365 kỳ CI block30 [-0,063; +0,288] cũng chứa 0.
- Gap/streak không cho thấy quy luật gan tăng đều; nhóm gap đủ mẫu dao động khoảng 22,9–23,5%. Hai cụm trên 730 kỳ có tâm mới nhất 28,33 và 84,18; Δ khoảng cách lag1 = -0,522, nhưng đây là đặc tính hình học, chưa chứng minh dự báo kết quả.
- Kết luận: có tín hiệu thăm dò để tiếp tục theo dõi cửa sổ 60 kỳ; chưa xác nhận lợi thế dự báo ổn định. Không thay đổi thuật toán, trọng số 40/25/20/15, ngưỡng hoặc số ứng viên. Đã cập nhật thẻ kiểm định ở mục Dự đoán trên website để phản ánh kết quả mới và khoảng bất định.


## 2026-12-16 — Phiên nghiên cứu 100 vòng (90 thực thi, 10 bị chặn)

- Báo cáo tái lập: `research/session-2026-12-16-100-rounds.md`.
- Nguồn CSV main cập nhật đến 2026-12-15; 7.645 kỳ từ 2005-10-01, Git blob SHA `734c8a6f263de0e21f1a50991a039a8dbd4b2074`, 683.016 byte. Kiểm tra 7.645/7.645 dòng hợp lệ, 0 ngày trùng, 24 khoảng trống lịch, 26 vị trí G1–G7/kỳ.
- Fit hai cung tròn trên 730 kỳ gần nhất: tâm mới nhất 21,87 và 76,09; độ tách S trung bình 45,32 (SD 3,45; min 32,63; max 50). Tương quan dịch chuyển có dấu giữa hai tâm ở các lag 1–30 gần 0 (−0,069 đến +0,038). ACF của ΔS lag 1 = −0,523; lag 2–60 gần 0.
- Turnover tập số giữa hai kỳ dao động 67,86–69,42% theo các cửa sổ. Đây là mô tả biến động, không phải tín hiệu dự báo.
- Walk-forward top-10 trên 365 kỳ cuối (2025-12-12–2026-12-15): cửa sổ 30/60/120/365/730/1.825 lần lượt 2,616 / 2,658 / 2,707 / 2,740 / 2,644 / 2,652 lượt/kỳ, mốc đều 2,60. Block bootstrap 30 kỳ, 10.000 lần cho các cửa sổ 30/60/120/365 có CI 95% lần lượt [−0,173;+0,205], [−0,088;+0,192], [−0,058;+0,271], [−0,044;+0,323] cho phần vượt mốc; tất cả chứa 0.
- 10 vòng 81–90 bị chặn: IID/circular-shift/block permutation và bootstrap cho cụm/turnover, null bảo toàn biên, Holm và kiểm định end-to-end chưa chạy. Không báo p-value.
- Giao thức prospective +4 khóa 09/12/2026 mới có tối đa 2 anchor đủ outcome +4; chưa đủ 200 calibration + 300 confirmation, vì vậy không mở phân tích.
- Quyết định: không có bằng chứng holdout xác nhận; giữ nguyên trọng số 40/25/20/15, thuật toán, ngưỡng và số ứng viên. Không sửa web/production. 90 phép thực thi là các diagnostic có phụ thuộc, không phải 90 giả thuyết độc lập.


## 2026-12-17 — Phiên kiểm tra tiếp theo (nguồn đến 16/12/2026)

- Đọc lại MODEL_CORE_PRINCIPLES.md, preregistration +4 và động học ΔS, cùng các script directed-center-motion.js, temporal-holdout-center-motion.js, prospective-data-audit.js.
- Tải trực tiếp CSV nguồn: 7.646 kỳ, 2005-10-01–2026-12-16, 28 cột, 26 vị trí G1–G7; 0 ngày trùng, 24 khoảng trống lịch. Nội dung 683.107 ký tự; lần lấy dữ liệu này không trả blob SHA/ETag, nên không ghi SHA giả.
- Chạy lại fit hai cụm vòng tròn cho chuỗi dữ liệu và tính: tâm kỳ cuối 92,846/35,385; S trung bình 730 kỳ 45,309 (min 32,630; max 50); ACF ΔS lag1 −0,523; tương quan chuyển động hai tâm 0,848; turnover unique-set trung bình 77,40%.
- Walk-forward tần suất top-10 trên 365 kỳ cuối, chỉ dùng dữ liệu trước kỳ mục tiêu: cửa sổ 30/60/120/365/730/1.825 đạt 2,614/2,666/2,701/2,732/2,641/2,649 hits/kỳ; mốc đều 2,600. Chưa chạy null/bootstrap/hiệu chỉnh đa kiểm định trong phiên này, nên không kết luận lợi thế.
- Phân biệt rõ phép tính đã chạy với các nhóm chưa chạy: chuyển cụm/giữ cụm/tái xuất hiện; phân tầng giải/vị trí/thứ; IID, circular shift, block permutation/bootstrap, Holm; calibration và prospective +4. Không báo p-value hoặc CI mới.
- Không thay đổi thuật toán, trọng số 40/25/20/15, giao diện hoặc production; không phát hành bộ số dự đoán vì chưa có bằng chứng xác nhận và điểm tần suất chưa hiệu chuẩn.
- Báo cáo tái lập: research/session-2026-12-17-100-rounds.md. Repository head khi bắt đầu: f28f08717731c11c59bf3a927c79aeca36e05d17.


## 2026-12-17 — Tiếp tục kiểm định hai tâm và holdout dự báo

- Nguồn CSV: 7.646 kỳ, 2005-10-01–2026-12-16; 28 cột, 26 vị trí G1–G7; 0 ngày trùng, 24 khoảng trống lịch. Nguồn commit `3ba2baa9f070fc6f8da2217ab638b8208c540056`; CSV blob SHA `5073e2e414fd3199158dff865c9dc3c17892d45e`; 683.108 byte.
- Đếm lại baseline tần suất trên 30/60/120/365/730/1.825/toàn bộ kỳ; thứ hạng thay đổi theo cửa sổ. Đây là tần suất thực nghiệm, không phải xác suất dự báo.
- Fit hai đoạn vòng tròn tối thiểu SSE trên toàn bộ chuỗi; tâm kỳ cuối 92,8462 và 35,3846; S trung bình 730 kỳ 45,3092; ACF ΔS lag1 −0,5032 (tính lại trên snapshot này; khác −0,523 ở báo cáo trước).
- Tương quan dịch chuyển có dấu hai tâm r=0,85745 trên 7.645 chuyển tiếp; cùng chiều 87,25%. Circular-shift null 2.000 lần (seed 121217): p hai phía Monte Carlo 0,00050. Block permutation block 7/14/30, 500 lần mỗi cấu hình: p xấp xỉ 0,001996. Hai null này cho thấy đồng bộ cùng kỳ khác null dịch pha/thứ tự block; không chứng minh khả năng dự báo số trúng.
- Temporal holdout dự báo tâm t+2 bằng cách ngoại suy dịch chuyển t→t+1, bán kính 5, 3.575 kỳ đích từ 2017-01-01 đến 2026-12-16: 5,151 hits/kỳ; tâm đứng yên 5,238; mốc đều theo độ phủ 5,207. Chênh lệch chuyển động−đứng yên −0,0867 hits/kỳ; 1.463 ngày tốt hơn, 1.561 ngày kém hơn, 551 hòa. Moving-block bootstrap 30 kỳ, 5.000 lần: CI95% [−0,1885;+0,0134], chứa 0. Không có cải thiện holdout.
- Preregistration +4: chỉ có 3 anchor đủ outcome sau ranh giới 09/12 (10→14, 11→15, 12→16), chưa đạt 500 anchor (200 calibration + 300 confirmation); không mở kiểm định.
- Quyết định: giữ nguyên trọng số 40/25/20/15 và logic dự đoán; không cập nhật danh sách ứng viên, không sửa web/production. Tín hiệu đồng chuyển động là mô tả đặc trưng, không vượt cổng dự báo.
- Tệp tái lập: `research/continuation-audit-2026-12-17.js` (đóng gói để chạy Node cục bộ; các phép tính phiên này đã chạy trực tiếp trong môi trường JavaScript công cụ, không tuyên bố đã chạy Node CLI nguyên trạng).
- Báo cáo: `research/session-2026-12-17-continuation.md`.


## 2026-12-17 — Bổ sung kiểm định các vòng 19–38 và 59–68

- Báo cáo chi tiết: `research/session-2026-12-17-research-update.md`.
- Thực thi 10 cửa sổ pooled-cluster (7/14/30/60/120/365/730/1.825/3.650/toàn bộ), 10 độ trễ chuyển động hai tâm (+1 đến +10), và 10 kiểm tra membership switch (horizon +2/+3, holdout, block bootstrap 7/14/30/60, hoán vị trong ngày, kiểm tra xung đột nhãn).
- Tương quan chuyển động cùng kỳ r=0,85740; các lag +1..+10 gần 0, không có bằng chứng dẫn dắt dự báo.
- Membership holdout: +2 chênh lệch giữ nhãn −13,51 đpt; +3 −7,72 đpt. Đây là độ bền nhãn có điều kiện số tái xuất hiện, không phải xác suất số xuất hiện; null hoán vị trong ngày chưa bảo toàn phụ thuộc theo số.
- Hội tụ–phân kỳ: hiệu ứng thô ΔS(+1)=+6,06 sau hội tụ so với phân kỳ, nhưng common-support theo decile S chỉ còn bốn strata và chênh lệch gộp khoảng +0,23; chưa chạy null toàn pipeline. Không xác nhận tín hiệu dự báo.
- Tiến độ hành chính cập nhật 55/100 (25 trước đó + 30 mục mới); không phải số giả thuyết độc lập. Không thay đổi mô hình, trọng số 40/25/20/15 hoặc bộ số dự đoán.


## 2026-12-17 — Bổ sung tần suất, hội tụ–phân kỳ và đối chứng hình thái

- Snapshot CSV: 7.646 kỳ, 01/10/2005–16/12/2026; 26 vị trí G1–G7; blob SHA `5073e2e414fd3199158d8ff865c9dc3c17892d45e`.
- Tính lại top-10 cho cửa sổ 730, 1.825 và toàn bộ lịch sử. Danh sách top-10 phụ thuộc cửa sổ; giao giữa hai cửa sổ chỉ 0–6 số. Tần suất là thống kê mô tả, không phải xác suất.
- Đo hình thái hai cụm trên toàn bộ lịch sử: S mean 45,449; bán kính nhỏ/lớn mean 11,213/13,248; chênh bán kính mean 2,035; mất cân bằng cụm mean 0,1355; turnover mean 76,85%.
- Null IID 4.000 kỳ (26 số/kỳ, đều 00–99, seed 20261217) cho S mean 45,421; chênh bán kính 2,072; mất cân bằng 0,1364; turnover 76,94%. Các đại lượng quan sát gần null. Null này chỉ kiểm tra hình học thuật toán, chưa giữ phân bố theo vị trí hoặc phụ thuộc chuỗi.
- Hội tụ/phân kỳ với ngưỡng dS3 Q25/Q75 học trước 2023: holdout hội tụ tăng S +4,00 ở +1; phân kỳ giảm −2,07. Khi xét common support theo decile S, chỉ decile 3–6 có cả hai nhóm và chênh lệch gộp theo trọng số min(n) khoảng +0,228; kết quả phù hợp hồi quy về trung bình hơn là tín hiệu dự báo.
- Độ nhạy Q10/Q90 đến Q40/Q60 vẫn cho dấu hồi giãn, nhưng không khắc phục khác biệt S ban đầu/common support.
- Quyết định: không cập nhật thuật toán hoặc trọng số dự đoán. Các kết quả chỉ được đưa vào trang Nghiên cứu.
- Tệp: `research/session-2026-12-17-frequency-shape-followup.md`; mã tái lập: `research/frequency-shape-null-2026-12-17.js`; sổ 100 vòng cập nhật tiến độ 74/100.


## 2026-12-17 — Phân tầng tần suất theo nhóm giải và vị trí (vòng 69–78)

- Phân tích 7.646 kỳ, 26 vị trí G1–G7, bỏ giải Đặc biệt. Kiểm định Pearson χ² goodness-of-fit với phân bố đều 00–99 (df=99); Holm correction riêng cho 7 nhóm giải và 26 vị trí.
- G4 toàn lịch sử: χ²=143,165; p=0,00247; Holm 7 nhóm=0,01729. G5 p=0,03869 nhưng Holm=0,23216; các nhóm khác không khác phân bố đều sau hiệu chỉnh.
- Kiểm tra thời gian: G4 trước 2023 p=0,00710 (Holm≈0,04971), nhưng từ 2023 trở đi p=0,5921 và 365 kỳ gần nhất p=0,6163. Dấu hiệu lịch sử không tái lập.
- 26 vị trí riêng: không vị trí nào qua Holm; p nhỏ nhất prize4_4=0,00918 nhưng Holm=0,23868.
- Giới hạn: Pearson nominal giả định độc lập; các vị trí trong cùng kỳ có thể phụ thuộc. Đây là kiểm tra phân bố, không phải kiểm tra lợi thế dự báo.
- Quyết định: không dùng top riêng theo giải/vị trí, không thay đổi trọng số 40/25/20/15 hay logic dự đoán.
- Báo cáo: `research/session-2026-12-17-stratified-prize-position.md`; script: `research/stratified-prize-position-2026-12-17.js`. Sổ 100 vòng: 84/100; còn 79–88 và 95–100 chưa đủ điều kiện/chưa chạy.

## 2026-12-17 — Phương pháp EGM (EWM–Gap–Momentum) và tích hợp thử nghiệm vào Dự đoán

- Câu hỏi: tổ hợp tần suất suy giảm theo thời gian, nhịp ngắn và áp lực gan có chọn được Top 10 số tốt hơn mốc đều không?
- Dữ liệu: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`, 7.646 kỳ, 01/10/2005–16/12/2026, 26 vị trí G1–G7 (không gồm giải Đặc biệt).
- Định nghĩa điểm EGM cho từng số 00–99: 60% tần suất xuất hiện có trọng số suy giảm theo thời gian (EWM, bán rã 45 kỳ, cửa sổ 365 kỳ) + 20% tỉ lệ xuất hiện trong 10 kỳ gần nhất + 20% áp lực gan (số kỳ chưa xuất hiện chia cho 3 lần gan trung bình, giới hạn 0–1).
- Kiểm định walk-forward 1.000 kỳ (14/03/2024–16/12/2026), mỗi kỳ chỉ dùng dữ liệu có trước ngày dự đoán; mỗi kỳ chọn Top 10 số theo điểm EGM; so sánh với mốc đều 26 × 10 / 100 = 2,60 lượt/kỳ.
- Kết quả (lượt trúng Top 10 trung bình mỗi kỳ, khoảng tin cậy 95% xấp xỉ):
  - EWM 100%: 2,318 (2,235–2,401).
  - Áp lực gan 100%: 2,315 (2,235–2,395).
  - Nhịp ngắn 100%: 2,328 (2,247–2,409).
  - EGM 50/25/25: 2,334 (2,255–2,413).
  - EGM 60/20/20: 2,380 (2,301–2,459) — cấu hình tốt nhất, vẫn thấp hơn mốc đều 2,60.
- Kết luận: EGM không vượt đối chứng trong kiểm định này. Đây là kết quả âm tính, phù hợp với các nghiên cứu trước rằng chưa có tín hiệu dự báo ổn định.
- Quyết định mô hình: giữ nguyên bộ số gốc; đưa EGM vào trang Dự đoán ở chế độ shadow/thử nghiệm với trọng số thấp 15% (85% điểm gốc + 15% điểm EGM), hiển thị công khai Top 10 EGM và kết quả kiểm định 2,38 so với mốc 2,60. Phiên bản ghi nhãn 2.1. Không coi điểm EGM là xác suất hay lợi thế đã xác nhận.
- Mã tái lập: `research/ewm-gap-backtest.js`; chạy `node research/ewm-gap-backtest.js /tmp/xsmb.csv 1000`.
- Giao diện: thêm tệp `lotolab-nocturne.css` (giao diện Nocturne Aurum) và nạp sau `lotolab-luxury.css`; sửa lỗi hiển thị tổng lượt loto và thẻ cảnh báo mẫu.


## 2026-12-18 — maxT đa kiểm định phân tầng (vòng 79)

- Snapshot nguồn main: 7.647 kỳ, 2005-10-01–2026-12-17; 28 cột; blob SHA `c7b3a4f3046c5465cc56e07b243760e7f7b8c914`.
- MaxT 33 thống kê (7 tier + 26 vị trí), 3.000 mô phỏng χ²(99) độc lập, seed 20261218: max quan sát 143,091 (G4); null Q95=145,744; 236 exceed; pMC=0,07897. Không còn family-wise ý nghĩa 0,05.
- Đây là xấp xỉ asymptotic, không phải row-level permutation và không bảo toàn phụ thuộc giữa các vị trí. Vòng 80–88 chưa chạy hợp lệ; circular shift không đổi tần suất biên, block bootstrap không phải null uniform.
- Mã/báo cáo: `research/maxT-stratified-null-2026-12-18.js`, `research/session-2026-12-18-maxT-stratified-null.md`. Tiến độ có kết quả 85/100.
- Giữ nguyên thuật toán, trọng số 40/25/20/15; không cập nhật UI/production; không phát hành bộ số thử nghiệm do chưa có bằng chứng holdout và calibration.


## Bổ sung 18/12/2026 — kiểm định holdout và walk-forward tiếp nối

- Nguồn CSV main: 7.647 kỳ, 01/10/2005–17/12/2026; blob SHA `c7b3a4f3046c5465cc56e07b243760e7f7b8c914`.
- Tái thực thi temporal holdout chuyển động hai tâm từ 2017-01-01: 3.576 kỳ mục tiêu; dự phóng 5,1504 hit/kỳ, tâm đứng yên 5,2385, kỳ vọng đều theo độ phủ 5,2071. Chênh lệch dự phóng − đứng yên = −0,0881; block bootstrap 30 ngày, 10.000 lần, CI95% [−0,1896; +0,0112]. Không xác nhận lợi thế.
- Walk-forward top-10 trên 365 kỳ cuối, cửa sổ 30/60/120/365/730/1.825: 2,6082 / 2,6630 / 2,6986 / 2,7233 / 2,6411 / 2,6466 hit/kỳ; mọi CI95% block bootstrap đều chứa 0. Hit-count không phải xác suất hiệu chuẩn.
- Prospective +4: sau mốc 09/12 mới có 8 kỳ; chỉ 4 anchor đủ +4. Chưa đáp ứng 200 calibration + 300 confirmation; không mở outcome confirmation.
- Tiến độ tally từ 85 lên 86/100 mục có kết quả thực thi; phần còn lại bị chặn/chưa đủ điều kiện, không tính giả là hoàn thành.
- Không thay đổi thuật toán, trọng số 40/25/20/15, giao diện Dự đoán hoặc production. Không phát hành bộ số mới.
- Báo cáo: `research/session-2026-12-18-holdout-walkforward-followup.md`; mã tái lập: `research/temporal-holdout-walkforward-followup-2026-12-18.js`.


## 2026-12-19 — Phiên nghiên cứu 100 vòng trên snapshot đến 18/12/2026

- Báo cáo đầy đủ 100 vòng (từng vòng có câu hỏi, cửa sổ/phương pháp, kết quả hoặc lý do bị chặn): `research/session-2026-12-19-100-rounds.md`.
- Nguồn CSV: `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; blob SHA `1f4ad399d91d071a76e6c76f2049725211168642`; 683.284 ký tự; 7.648 kỳ, 2005-10-01–2026-12-18; 28 cột; 26 vị trí G1–G7.
- Audit dữ liệu: 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống lịch; không nội suy. Snapshot tăng một kỳ so với bản 7.647 kỳ đến 17/12.
- Thực thi 75/100 vòng; 25 vòng bị chặn/chưa thực thi. Vòng 61–70 thiếu pipeline membership/reappearance trên snapshot mới; 81–90 thiếu null bảo toàn phụ thuộc/khóa family; vòng 98–99 thiếu calibration và prospective sample. Không đánh dấu hoàn tất các vòng bị chặn.
- Baseline top-10 walk-forward trên 365 kỳ cuối: 2,6110 / 2,6658 / 2,6986 / 2,7233 / 2,6438 / 2,6384 hits/kỳ cho cửa sổ 30/60/120/365/730/1.825; mốc đều 2,60. Chưa có CI mới/hiệu chỉnh đa cửa sổ trong phiên; hit-count không phải xác suất.
- Tương quan dịch chuyển có dấu hai tâm cùng kỳ r=0,85733; lag +1…+10 gần 0 (−0,028 đến +0,035). S mean 45,4485; ACF ΔS lag1 −0,50322. G4 χ² mô tả 143,218; chưa chạy maxT mới.
- Không có bằng chứng mới đủ xác nhận cải thiện holdout. Giữ nguyên logic dự đoán, trọng số 40/25/20/15, ngưỡng và số ứng viên; không sửa giao diện/production; không phát hành bộ số kỳ kế tiếp.
- Các phép tính đã thực thi trong JavaScript tool runtime trên nội dung CSV đã fetch; chưa tuyên bố đã chạy Node CLI. Script tái lập: `research/session-2026-12-19-100-rounds.js`.


## 2026-12-20 — Phiên nghiên cứu 100 vòng trên snapshot đến 19/12/2026

- Báo cáo từng vòng: `research/session-2026-12-20-100-rounds.md`; script tái lập: `research/session-2026-12-20-100-rounds.js`.
- Đã đọc `MODEL_CORE_PRINCIPLES.md` và hai giao thức khóa trước: `research/cluster-dispersion-plus4-preregistered.md` (09/12) và `research/convergence-divergence-dynamics-preregistered.md` (12/12). Không thay đổi định nghĩa, ngưỡng hay split.
- Nguồn CSV main: 7.649 kỳ, 2005-10-01–2026-12-19, 28 cột, 26 vị trí G1–G7; blob SHA `6c8ce3430e5cad28a9596446a9ca3b8055efbebe`; 683.373 byte. Audit: 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống lịch.
- Thực thi 49/100 vòng; 51 vòng bị chặn/chưa chạy. Các nhóm bị chặn chủ yếu là fit/ghép tâm, chuyển động, hình thái cụm, membership và null bảo toàn phụ thuộc; không ghi kết quả từ snapshot cũ như kết quả mới.
- Baseline top-10 walk-forward trên 365 kỳ cuối: 2,61096 / 2,67123 / 2,69589 / 2,72329 / 2,64110 / 2,64110 hits/kỳ cho cửa sổ 30/60/120/365/730/1.825; mốc đều 2,60. Moving-block bootstrap 30 kỳ, 10.000 lần, seed 20261220: CI95% phần vượt mốc lần lượt [-0,1753;+0,1973], [-0,0767;+0,2192], [-0,0630;+0,2630], [-0,0575;+0,3123], [-0,1123;+0,2082], [-0,1315;+0,2027]; tất cả chứa 0.
- χ² mô tả G1–G7 lần lượt 87,397; 67,355; 78,397; 143,783; 125,379; 118,355; 99,228. Theo thứ trong tuần 74,922; 116,016; 124,199; 100,932; 96,951; 84,709; 104,548. Chưa chạy Holm/maxT mới; không kết luận khác biệt có ý nghĩa.
- Preregistration +4: 10 kỳ sau cutoff 09/12, 6 anchor có đủ bốn kết quả tiếp theo; còn thiếu 494/500. Confirmation không mở, outcome không kiểm định.
- Quyết định: không có bằng chứng holdout cải thiện rõ. Giữ nguyên thuật toán, trọng số 40/25/20/15, ngưỡng, số ứng viên và giao diện; không triển khai production; không phát hành bộ số dự đoán. Hit-count không phải xác suất hiệu chuẩn.

- Đính chính sau khi chạy bổ sung overlap Top-10 liên tiếp giữa các cửa sổ: 30/60 giao 7 (Jaccard 0,5385); 60/120 giao 6 (0,4286); 120/365 giao 4 (0,2500); 365/730 giao 6 (0,4286); 730/1.825 giao 5 (0,3333); 1.825/toàn lịch sử giao 3 (0,1765). Vòng 46 được chuyển từ bị chặn sang đã chạy; tally phiên là 50/100, 50/100 bị chặn/chưa chạy.


## 2026-12-21 — nghiên cứu 100 vòng, snapshot đến 20/12/2026

- Báo cáo từng vòng: `research/session-2026-12-21-100-rounds.md`; script tái lập: `research/session-2026-12-21-100-rounds.js`.
- Nguồn CSV fetch trực tiếp: `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`; 683.459 ký tự; 7.650 kỳ hợp lệ; 2005-10-01–2026-12-20; 28 cột (date, special, 26 vị trí G1–G7). Audit: 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống lịch, tổng 101 ngày lịch bị khuyết; không nội suy. Phản hồi API lần này không cung cấp blob SHA riêng, nên ghi URL + kích thước + phạm vi thay vì tự tạo SHA.
- Thực thi **47/100** vòng; **53/100** vòng bị chặn/chưa chạy. Hai tâm, chuyển động/độ trễ, hình thái cụm và membership vẫn bị chặn vì chưa chạy pipeline fit/ghép nhãn mới; null circular-shift/block permutation end-to-end, Holm/maxT family-wide và calibration cũng chưa chạy.
- Baseline Top-10 walk-forward trên 1.000 kỳ cuối (2024-03-18–2026-12-20), mốc đều 2,60 hits/kỳ: cửa sổ 30/60/120/365/730/1.825 đạt 2,637 / 2,696 / 2,655 / 2,689 / 2,628 / 2,595. Circular moving-block bootstrap 30 kỳ, 10.000 lần, seed 20261221: CI95% excess so với 2,60 lần lượt [-0,070;+0,145], [-0,011;+0,209], [-0,048;+0,162], [-0,014;+0,195], [-0,063;+0,119], [-0,100;+0,088]; tất cả chứa 0. Baseline đếm đủ từng vị trí (26/kỳ), không deduplicate.
- EGM (60% EWM half-life 45, 20% recent 10, 20% gap pressure) walk-forward đúng cửa sổ 365 kỳ gần nhất đạt 2,687 hits/kỳ trên 1.000 kỳ; excess +0,087; CI95% block bootstrap [-0,015;+0,192], chứa 0. Kết quả là khám phá, chưa xác nhận lợi thế.
- Phát hiện lỗi trong `research/ewm-gap-backtest.js`: hàm `scoreAll(history)` lấy `m=min(365,history.length)` nhưng duyệt `history[i]` từ đầu mảng, nên khi history dài hơn 365 kỳ, backtest dùng 365 kỳ cũ nhất thay vì 365 kỳ gần nhất. Điều này không khớp EGM trong UI (danh sách draws mới→cũ, lấy 365 kỳ đầu của danh sách mới nhất). Kết quả cũ 2,38 không phải backtest hợp lệ của logic UI; chưa sửa script cũ trong phiên này để giữ nguyên lịch sử. Script phiên mới dùng đúng 365 kỳ gần nhất.
- Top-10 EGM hiện tại theo công thức đúng và dữ liệu đến 20/12: **53, 31, 99, 61, 97, 12, 26, 68, 52, 70**. Đây là điểm xếp hạng nghiên cứu, không phải xác suất. Đã truy vấn `public.lotolab_daily_predictions`: ngày 2026-12-21 chưa có bản ghi. Không tạo bản ghi thủ công bằng riêng EGM; để ứng dụng tự tính/lưu dự đoán tổng hợp theo logic hiện hành khi mở trang.
- Quyết định: giữ nguyên mô hình gốc 40/25/20/15 và EGM shadow 15%; không có bằng chứng holdout đã hiệu chỉnh đa kiểm định đủ mạnh để thay đổi dự đoán. Không phát hành danh sách EGM thử nghiệm như dự đoán chính thức.


- Bổ sung kiểm tra Supabase sau khi hoàn tất báo cáo: project LotoLab `dwugmvuzmsclqxqlsldz` đang ACTIVE_HEALTHY; bảng `public.lotolab_daily_predictions` có 15 dòng tổng cộng nhưng truy vấn ngày `2026-12-21` trả về 0 dòng. Vì vậy chưa có prediction row hôm nay để ghi đè. Theo mã `index.html`, khi trang Dự đoán được mở và không có row hôm nay, ứng dụng sẽ tính/lưu bộ tổng hợp theo logic hiện hành. Không tạo row thủ công bằng riêng danh sách EGM; cần để ứng dụng chạy đúng pipeline hai tâm và phần blend hiện hành.


- Đính chính phương pháp baseline trong báo cáo phiên 21/12: mã ứng dụng `freqFor()` đếm từng vị trí kết quả, bao gồm trường hợp một số lặp lại trong cùng kỳ; EGM hiện hành lại dùng Set/unique mỗi kỳ. Script nghiên cứu phiên 21/12 ban đầu đã deduplicate baseline sai khác với ứng dụng; đã sửa script và báo cáo để baseline đếm đủ 26 vị trí/kỳ, giữ EGM unique đúng như UI. Kết quả baseline walk-forward 1.000 kỳ sau sửa: 30/60/120/365/730/1.825 = 2,637 / 2,696 / 2,655 / 2,689 / 2,628 / 2,595 hits/kỳ. CI95% circular moving-block bootstrap 30 kỳ, 10.000 lần, seed 20261221 lần lượt [-0,070;+0,145], [-0,011;+0,209], [-0,048;+0,162], [-0,014;+0,195], [-0,063;+0,119], [-0,100;+0,088]; tất cả chứa 0. Top-10 và overlap cửa sổ trong báo cáo đã được thay bằng kết quả đếm theo đúng 26 vị trí. EGM 2,687 và CI [-0,015;+0,192] không đổi.


## 2026-12-21 — tái kiểm tra nghiên cứu 100 vòng (snapshot xác minh SHA)

- Báo cáo bổ sung: `research/session-2026-12-21-100-rounds-refresh.md`.
- Đọc lại nguyên tắc lõi, nhật ký, preregistration +4 ngày 09/12 và hội tụ–phân kỳ ngày 12/12; giữ nguyên giao thức.
- Fetch lại CSV nguồn; xác minh blob SHA `dc60231bb2013286a0758001ce34fe5d59ffcfcb`, 683.459 byte, 7.650 kỳ, 2005-10-01–2026-12-20, 28 cột/26 vị trí G1–G7. Audit chạy thực tế: 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống, 101 ngày lịch khuyết.
- Đọc mã `research/session-2026-12-21-100-rounds.js` (blob SHA `fd020d29de3e5153d78726a478dbc8c5b0f75cec`) và tái thực thi logic baseline/EGM trong JavaScript tool runtime. Không tuyên bố đã chạy Node CLI.
- Xác nhận tally **47/100 đã chạy, 53/100 bị chặn/chưa chạy**; các vòng bị chặn vẫn là 21–40, 47–50, 51–80, 88–90, 98–100. Sổ từng vòng gốc được giữ nguyên, báo cáo bổ sung nêu trạng thái và kết quả tái kiểm tra.
- Walk-forward 1.000 kỳ 2024-03-18–2026-12-20, Top-10 đếm đủ 26 vị trí, baseline 2,60 hits/kỳ; block bootstrap 10.000, block 30, seed 20261221. Cửa sổ 30/60/120/365/730/1.825 đạt 2,637/2,696/2,655/2,689/2,628/2,595; CI95% excess lần lượt [-0,070;+0,145], [-0,011;+0,209], [-0,049;+0,162], [-0,014;+0,195], [-0,064;+0,119], [-0,100;+0,088]. EGM 2,687; CI [-0,015;+0,192]. Tất cả chứa 0.
- Top-10 EGM tính lại: **53, 31, 99, 61, 97, 12, 26, 68, 52, 70**; chỉ là thứ hạng shadow, không phải xác suất.
- Kết luận: không có bằng chứng holdout/calibration mới đủ mạnh. Không phát hành bộ số kế tiếp, không sửa thuật toán, trọng số, UI hoặc production, không ghi bản dự đoán thủ công vào Supabase.


## 2026-12-21 — bổ sung fit hai tâm, động học và membership trên snapshot đã xác minh

- Nguồn CSV fetch lại từ GitHub; blob SHA `dc60231bb2013286a0758001ce34fe5d59ffcfcb`; 7.650 kỳ, 2005-10-01–2026-12-20, 28 cột/26 vị trí G1–G7. Audit lần chạy: 0 dòng sai schema/giá trị, 0 ngày trùng, 24 khoảng trống lịch/101 ngày lịch khuyết; không nội suy.
- Đọc lại `MODEL_CORE_PRINCIPLES.md`, nhật ký và preregistration +4 (09/12), hội tụ–phân kỳ (12/12). Không thay ngưỡng/split/logic.
- Thực thi fit hai cung tròn SSE trên 7.650 kỳ và ghép nhãn tối thiểu trong JS tool runtime; tâm cuối không thứ tự 41,90/98,00; S mean 45,4485, SD 3,4355. Bán kính RMS hẹp/rộng 11,2123/13,2478; chênh 2,0355; imbalance theo 26 vị trí 0,13551; unique-set turnover 77,666%; ΔS mean −0,00012, SD 4,89617, ACF lag-1 −0,50323.
- Chuyển động tâm: r cùng kỳ 0,857415, cùng chiều 87,593%; lag +1 0,03577, lag +2…+10 gần 0. Đối chứng IID thuật toán 1.000 cặp độc lập, seed 20261221, chạy cùng fit/ghép nhãn: r=0,856185, cùng chiều 88,30%. Mức quan sát gần như trùng null hình học; không diễn giải là quan hệ dự báo.
- Hội tụ–phân kỳ: training trước 2023, holdout từ 2023; dS3 Q25/Q75 −2,95693/+2,94940; 371 ngày hội tụ, 364 phân kỳ. ΔS(+1) chênh +6,0737, block bootstrap ngày 30, 5.000 lần CI [+5,4358;+6,6890]; +3 chênh +6,3841 CI [+5,6942;+7,0754]; +5 chênh +5,9737 CI [+5,5065;+6,4776]. Sau common-support matching theo decile S training, chỉ decile 2–5 có cả hai nhóm; chênh gộp min(n) +0,375. Outcome số thành viên trúng ở kỳ kế tiếp chênh −0,00810, CI [−0,01812;+0,00193] chứa 0; number-adjusted mean −0,00852. Động học S không phải cải thiện dự báo số.
- Membership: +2 n=9.501, switched=1.773, giữ nhãn mới 70,56%, quay nhãn cũ 29,44%; +3 n=9.361, switched=1.625, giữ mới 64,25%, quay cũ 35,75%; +4 n=9.400, switched=1.687, giữ mới 59,28%, quay cũ 40,72%; +5 n=9.491, switched=1.760, giữ mới 55,74%, quay cũ 44,26%; +10 n=9.355, switched=1.768, giữ mới 53,11%, quay cũ 46,89%. Chưa có block-permutation mới bảo toàn phụ thuộc nên chỉ là mô tả.
- Tally cập nhật từ 47 lên **75/100 đã chạy**, **25/100 bị chặn/chưa chạy**. Vòng mới thực thi: 21–23, 26; 31–40; 51–56, 58–60; 61, 63–66. Vẫn chặn: 24–25, 27–30, 47–50, 57, 62 (bỏ qua vì +1 là tautology), 67, 70, 78–80, 88–90, 98–100. Lý do: ổn định tâm nhiều cửa sổ/leave-one-out/medoid, turnover theo 26 vị trí, frequency model, holdout membership riêng, phân tầng mới, null phụ thuộc end-to-end/Holm/maxT và calibration/prospective confirmation.
- Preregistration +4: 7 anchor sau cutoff (10/12–16/12) có +4 outcome; còn 493/500. Không mở confirmation hoặc xem outcome confirmation.
- Báo cáo: `research/session-2026-12-21-two-center-followup.md`; script tái lập: `research/session-2026-12-21-two-center-followup.js`. Phép tính phiên này chạy trong JS tool runtime; chưa tuyên bố đã chạy Node CLI.
- Quyết định: không có bằng chứng holdout dự báo mới. Giữ nguyên thuật toán, trọng số 40/25/20/15 và EGM shadow 15%; không sửa UI/production, không ghi đè Supabase, không phát hành số shadow thành dự đoán chính thức.


## 2026-12-21 — bổ sung circular-shift null membership và phân tầng (snapshot 20/12)

- Nguồn CSV SHA `dc60231bb2013286a0758001ce34fe5d59ffcfcb`, 7.650 kỳ 2005-10-01–2026-12-20; schema 28 cột.
- Holdout membership 2017-01-01–2026-12-20: 3.579 kỳ, 19.031 sự kiện số hiện diện tại t và t+1. Circular-shift null dịch chuỗi outcome/membership tương lai theo offset >=30 kỳ, giữ cấu trúc chéo trong ngày và trật tự thời gian; 1.000 lần, seed 20261223. Chênh switched-return trừ stable-stay tại +2/+3/+4/+5/+7/+10 lần lượt −0,4280/−0,4692/−0,4384/−0,4617/−0,4840/−0,4611; null median khoảng −0,47; p lower-tail 0,325–0,907; Holm-adjusted đều 1,000. Không có khác biệt vượt null.
- Phân tầng mới: Pearson χ² G4=143,706 p=0,00225, Holm family 33 tests p_adj=0,07418; G5 p=0,03699 không qua Holm. Vị trí nhỏ nhất prize4_4 χ²=135,778 p=0,00838, Holm=0,26805. Theo thứ, thứ Ba p danh nghĩa=0,04414; Holm trong 7 thứ xấp xỉ 0,309; không còn ý nghĩa.
- Tally từ 75 lên **81/100 đã chạy; 19/100 bị chặn/chưa chạy**. Vòng mới: 68,69,78,79,88,90. Vòng 89 vẫn bị chặn do chưa chạy block permutation bảo toàn vector kỳ end-to-end; còn 24–25,27–30,47–50,57,62 (bỏ qua vì +1 là tautology),67,70,80,89,98–100.
- Báo cáo: `research/session-2026-12-21-null-stratified-followup.md`; mã tái lập: `research/session-2026-12-21-null-stratified-followup.js`. Phép tính chạy trong JS tool runtime; chưa tuyên bố Node CLI.
- Không thay đổi thuật toán/trọng số 40/25/20/15, EGM shadow 15%, UI hay production; không ghi đè Supabase, không phát hành dự đoán shadow.


## 2026-12-21 — block permutation membership null, vector ngày (vòng 89)

- Holdout 2017-01-01–2026-12-20: 3.579 kỳ, 19.031 predictor events; fit hai cụm SSE và ghép nhãn tối thiểu. Null hoán vị các block 30 ngày của vector membership/presence tương lai, giữ nguyên cấu trúc chéo trong ngày và trật tự nội block; 500 lần, seed 20261224.
- Chênh switched-return trừ stable-stay tại +2/+3/+4/+5/+7/+10: −0,4280/−0,4692/−0,4384/−0,4617/−0,4840/−0,4611; null median −0,4698/−0,4681/−0,4713/−0,4699/−0,4688/−0,4762. p lower-tail 0,305–0,906; Holm p đều 1,000. Không chân trời nào vượt null.
- Vòng 89 chuyển từ bị chặn sang đã chạy. Tally **82/100 đã chạy; 18/100 bị chặn/chưa chạy**. Còn 24–25,27–30,47–50,57,62 (bỏ qua vì +1 là tautology),67,70,80,98–100.
- Báo cáo: `research/session-2026-12-21-block-permutation-followup.md`; script: `research/session-2026-12-21-block-permutation-followup.js`. Thực thi trong JS tool runtime, chưa tuyên bố Node CLI.
- Không thay đổi mô hình, trọng số 40/25/20/15, EGM shadow 15%, UI/production hoặc dữ liệu Supabase.


## 2026-12-21 — turnover theo vị trí và membership điều chỉnh tần suất (vòng 57, 67, 70)

- CSV nguồn fetch trực tiếp lại: blob SHA `dc60231bb2013286a0758001ce34fe5d59ffcfcb`; 7.650 kỳ 2005-10-01–2026-12-20, 28 cột; nội dung UTF-8 683.459 byte. SHA không đổi so snapshot trước.
- Vòng 57: theo dõi nhãn cụm ở cùng một trong 26 cột giải giữa hai kỳ liên tiếp; đếm cả duplicate slots, không deduplicate. 7.649 transitions × 26 = 198.874 slot observations; 99.169 đổi nhãn, turnover 49,8652%; từng cột có 7.649 cặp hợp lệ, tỷ lệ vị trí 48,0455%–51,0001%.
- Vòng 67: holdout 2023-01-01–2026-12-20, 1.434 kỳ, 7.484 events (số có mặt tại t và t+1). Frequency 365 kỳ trước anchor, decile cuts đóng băng từ training pre-2023. Chênh switched-return trừ stable-stay sau decile standardization: +2 −12,5523 điểm %, +3 −8,9243, +4 −4,8705, +5 −2,6561, +7 −2,0674, +10 −1,5915. Block bootstrap circular 30 kỳ, 5.000 lần, seed 20261225; CI95% lần lượt [−14,4157;−10,6576], [−10,6120;−7,2248], [−6,6381;−3,0813], [−4,4071;−0,9385], [−3,8884;−0,2266], [−3,4711;+0,2992] điểm %. Bootstrap tail sau Holm: 0,0024;0,0024;0,0024;0,0072;0,0520;0,0960. Đây là persistence của membership, không phải hit-rate dự báo; không dùng làm feature.
- Vòng 70: đánh giá tổng hợp theo nguyên tắc lõi; holdout/null hiện có không chứng minh cải thiện dự báo, do đó giữ nguyên thuật toán và trọng số. Đây là review quyết định, không phải phép thử thống kê độc lập.
- Tally được chuẩn hóa: **85/100 vòng có kiểm tra/đánh giá thực tế; 14 vòng bị chặn; vòng 62 không áp dụng** vì +1 là tautology theo định nghĩa switched/stable. Còn chặn: 24–25,27–30,47–50,80,98–100.
- Báo cáo: `research/session-2026-12-21-turnover-frequency-adjustment.md`; script tái lập: `research/session-2026-12-21-turnover-frequency-adjustment.js`. Phép tính đã thực thi trong JavaScript tool runtime; chưa tuyên bố đã chạy Node CLI.
- Master ledger đã đối chiếu và cập nhật: `research/session-2026-12-21-100-rounds.md`. Không thay đổi mô hình, trọng số 40/25/20/15, EGM shadow 15%, UI, production hay Supabase.

## 2026-12-22 — Độ chính xác thực tế của bộ số dự đoán đã khóa

- Theo yêu cầu bổ sung độ chính xác dự đoán vào mục Dự đoán: đối chiếu các bộ số đã khóa trong bảng `lotolab_daily_predictions` (chỉ đọc) với 27 kết quả (ĐB + G1–G7) của kỳ cùng ngày từ CSV nguồn (7.652 kỳ, 2005-10-01–2026-12-22).
- Kết quả 17 kỳ đã đối chiếu (2026-12-05 → 2026-12-22): trung bình 14,41 số dự đoán/kỳ; trúng trung bình 2,94 số/kỳ; kỳ vọng ngẫu nhiên 3,43 số/kỳ (mỗi số 23,8% xuất hiện trong 27 kết quả); chênh lệch −0,48 số/kỳ, CI 95% xấp xỉ [−1,46; +0,49]; tỷ lệ số dự đoán trúng 20,4%; 16/17 kỳ có ít nhất 1 số trúng. Mẫu ngắn, dao động lớn (0–8 số trúng/kỳ), chưa kết luận tốt hơn hay kém hơn ngẫu nhiên.
- Walk-forward Top 10 tần suất trên 1.000 kỳ gần nhất (2024-03-20–2026-12-22, chỉ dùng kỳ trước kỳ mục tiêu): toàn bộ 2,327 số trúng/kỳ (CI chênh so ngẫu nhiên [−0,131; +0,032]); cửa sổ 365 kỳ 2,407 ([−0,046; +0,107]); cửa sổ 30 kỳ 2,469 ([+0,016; +0,169]). Cửa sổ 30 có chênh dương nhẹ trong giai đoạn này nhưng là so sánh nhiều cửa sổ, hiệu ứng nhỏ; không dùng để đổi thuật toán.
- Giao diện: thêm thẻ “Độ chính xác dự đoán” trong mục Dự đoán, tự đối chiếu phía trình duyệt (4 chỉ số, bảng 10 kỳ gần nhất, dòng đối chiếu Top 10 tần suất cửa sổ 365 kỳ), kèm ghi rõ giới hạn. Không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, dữ liệu Supabase hay bộ số hôm nay.
- Mã tái lập: `research/prediction-accuracy-2026-12-22.js`; báo cáo: `research/session-2026-12-22-prediction-accuracy.md`.

## 2026-12-22 — audit nguồn mới và tiến độ prospective +4

- Fetch trực tiếp CSV nguồn: 7.651 kỳ, 2005-10-01–2026-12-21, 28 cột, 683.548 ký tự UTF-8; modified timestamp 2026-12-21T20:24:58Z. Audit: 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống, 101 ngày lịch không có bản ghi. Phản hồi không cung cấp blob SHA nên không ghi SHA suy đoán.
- Protocol +4 đã khóa 09/12: hiện có 8/500 anchor đủ outcome +4 (10/12→14/12 đến 17/12→21/12); calibration 8/200, confirmation 0/300. Chỉ đếm tiến độ; chưa mở outcome, chưa fit hoặc kiểm định.
- Tally 100 vòng giữ nguyên 85 đã chạy/đánh giá, 14 bị chặn, vòng 62 không áp dụng. Không phát sinh kết quả dự báo mới.
- Báo cáo và mã audit tái lập: `research/session-2026-12-22-source-and-prospective-progress.md`, `.js`. Không thay đổi thuật toán, trọng số 40/25/20/15, EGM shadow 15%, UI, Supabase hoặc production.

## 2026-12-22 — Tiếp nối độ chính xác dự đoán và ghi chú preview

- Ghi nhớ giao diện: màu chuẩn là nền tối Nocturne Aurum, vàng champagne và tím, từ `/lotolab-luxury.css` + `/lotolab-nocturne.css`. Preview cục bộ phải chạy máy chủ tĩnh từ thư mục dự án (đã dùng http://127.0.0.1:53999/index.html); chỉ nạp riêng `index.html` làm CSS 404 và hiện màu xanh mặc định.
- Đối chứng ngẫu nhiên cho 17 bộ số đã khóa (mô phỏng 10.000 lần, seed 20261222): quan sát 50 số trúng/245 số dự đoán; trung bình ngẫu nhiên 57,93; khoảng 95% ngẫu nhiên 46–70; p một phía tốt hơn ngẫu nhiên 0,914; p hai phía 0,228. Chưa có bằng chứng tốt hơn hay kém hơn chọn ngẫu nhiên.
- Walk-forward Top-10 tần suất tách hai nửa 500 kỳ: cửa sổ 30 kỳ nửa đầu +0,131 số/kỳ (CI [+0,018; +0,245]), nửa cuối +0,053 (CI [−0,050; +0,157]); toàn bộ và 365 kỳ gần mốc ngẫu nhiên ở cả hai nửa. Chênh lệch dương nhẹ của cửa sổ 30 không ổn định ngoài mẫu.
- Theo nhóm thứ hạng (17 kỳ): hạng 1–5 trúng 21,2%, hạng 6–10 trúng 23,5%, hạng 11 trở đi trúng 16,0% (mốc ngẫu nhiên 23,8%). Không thấy thứ hạng cao trúng nhiều hơn; mẫu nhỏ, chưa kết luận.
- Không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện dự đoán hay Supabase. Mã tái lập: `research/prediction-accuracy-followup-2026-12-22.js`; báo cáo: `research/session-2026-12-22-prediction-accuracy-followup.md`.

## 2026-12-22 — Tìm mô hình xếp hạng 10 số chính xác hơn (train/holdout theo thời gian)

- Theo yêu cầu cải thiện độ chính xác dự đoán: so sánh 22 mô hình xếp hạng 10 số (tần suất cửa sổ 10/20/30/60/90/120/180/365/730/1825/toàn bộ, đối nghịch 30/365, EWM bán rã 10/20/45/90/180 trên cửa sổ 365, tần suất 365 cộng áp lực gan λ 0,02/0,05/0,1, EGM 60/20/20) trên CSV 7.652 kỳ đến 2026-12-22.
- Chia thời gian: train 2017-01-01–2022-12-31 (2.145 kỳ), holdout 2023-01-01–2026-12-22 (1.436 kỳ); chỉ dùng kỳ trước kỳ mục tiêu. Outcome 27 kết quả, mốc ngẫu nhiên 2,377 số/kỳ.
- Tốt nhất trên train: freq_180 +0,048 số/kỳ (CI95% [-0,008; 0,103]); trên holdout chỉ +0,007 ([-0,061; 0,075]). Không mô hình nào có CI95% nằm hoàn toàn trên 0 ở holdout. freq_730 −0,063, freq_1825 −0,070 ở holdout (CI trên dưới 0, tức kém mốc ngẫu nhiên nhẹ). EGM hiện hành +0,018 ở holdout ([-0,050; 0,086]).
- Kết quả phù hợp với kỳ quay gần như ngẫu nhiên đều; không có bằng chứng để đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase. Giới hạn: chưa walk-forward mô hình tổng hợp đầy đủ vì chi phí fit lại hai cụm mỗi ngày.
- Mã tái lập: `research/accuracy-search-2026-12-22.js`; báo cáo: `research/session-2026-12-22-accuracy-model-search.md`.

## 2026-12-22 — Walk-forward mô hình tổng hợp phiên bản 2.1

- Theo yêu cầu tiếp tục nghiên cứu: mô phỏng lại đúng logic mục Dự đoán (hai cụm SSE + tâm ảo + nhịp chu kỳ + tần suất 30 kỳ, trộn 85/15 với EGM, số lượng theo điểm tổng hợp) và chạy walk-forward trên CSV 7.652 kỳ đến 2026-12-22; mỗi ngày chỉ dùng dữ liệu trước ngày đó.
- Train 2017–2022 (2.145 kỳ): 14,72 số dự đoán/kỳ, trúng 3,502 số/kỳ; mốc ngẫu nhiên 3,498; chênh +0,004 (CI95% [-0,062; 0,070]).
- Holdout 2023–2026 (1.436 kỳ): 14,72 số/kỳ, trúng 3,555 số/kỳ; mốc 3,499; chênh +0,056 (CI95% [-0,025; 0,136]); tỷ lệ trúng 24,1%; 98,7% kỳ có ít nhất 1 số trúng; dao động 0–9 số trúng/kỳ.
- 365 kỳ gần nhất: trúng 3,485 so với mốc 3,501; chênh -0,016 (CI95% [-0,175; 0,142]).
- Kết luận: mô hình tổng hợp đang hiển thị có độ chính xác ngang chọn ngẫu nhiên cùng số lượng số; không có bằng chứng lợi thế. Không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Tái lập: ngày 2026-12-23 trùng tâm cụm, số lượng 15, điểm 52 và tập số với bản ghi máy chủ (chỉ khác thứ tự); các ngày 12–14/12 trùng tâm cụm và tập số. Một số ngày khác lệch tâm cụm, có thể do ứng dụng gộp dữ liệu API trực tiếp (API hiện lỗi 502).
- Mã: `research/model-walkforward-2026-12-22.js` (khoảng 20 giây); báo cáo: `research/session-2026-12-22-model-walkforward.md`.

## 2026-12-22 — Kiểm tra học máy và tính đều dữ liệu nguồn

- Theo yêu cầu tìm cách dự đoán chính xác hơn: chạy hồi quy logistic 16 đặc trưng (tần suất 10/30/90/365 kỳ, độ gan, EWM bán rã 45, xuất hiện kỳ trước, thứ trong tuần, bậc hai) dự đoán từng số 00–99 xuất hiện trong 27 kết quả kỳ sau; train 2017–2022 (2.145 kỳ), holdout 2023–2026 (1.436 kỳ).
- Holdout: Brier 0,181387 so với hằng số 0,181346 (kém hơn 0,000041); log loss 0,548853 so với hằng số 0,549127; Top 10 trúng 2,365 số/kỳ so với mốc ngẫu nhiên 2,377, chênh −0,012 (CI95% [-0,079; 0,055]). Train tương tự: Top 10 chênh +0,010 ([-0,046; 0,066]).
- Kiểm tra tính đều nguồn: χ² tổng lượt xuất hiện 108,2 (df 99), thấp nhất 1.935, cao nhất 2.206 trên kỳ vọng 2.066,04; χ² số ngày có xuất hiện 76,9 (df 99). Phù hợp phân bố đều.
- Kết luận: không có cách nào trong các hướng đã thử (tần suất, đối nghịch, EWM, áp lực gan, EGM, mô hình tổng hợp hai tâm, hồi quy logistic) dự đoán tốt hơn ngẫu nhiên ổn định. Giữ nguyên thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện và Supabase; khuyến nghị không hứa hẹn độ chính xác cao hơn.
- Mã: `research/ml-predictability-2026-12-22.js` (khoảng 9 giây); báo cáo: `research/session-2026-12-22-ml-predictability.md`.

## 2026-12-22 — Hướng nghiên cứu khác: quan hệ số đi kèm và mẫu liền kề

- Theo yêu cầu thử hướng khác: kiểm tra 7 mô hình dựa trên kỳ ngay trước (CSV 7.652 kỳ đến 2026-12-22); học ma trận chuyển tiếp trên 2005–2016, kiểm tra 2017–2022, holdout 2023–2026 (1.436 kỳ). Outcome 27 kết quả, mốc ngẫu nhiên 2,377 số/kỳ.
- Holdout: transition_sum 2,373 (−0,004; CI [-0,071; 0,063]); transition_max 2,373 (−0,003; CI [-0,071; 0,064]); position_transition 2,313 (−0,063; CI [-0,128; 0,001]); neighbor_pm1 2,336 (−0,041); same_last_digit 2,330 (−0,047); repeat_prev 2,334 (−0,042); đối chứng 00–09 cố định 2,322 (−0,054). Giai đoạn kiểm tra 2017–2022 cũng không mô hình nào có CI vượt 0; transition_max +0,035 ở kiểm tra nhưng mất ở holdout.
- Kết luận: quan hệ số đi kèm, số kề, cùng hàng đơn vị, lặp lại và chuyển tiếp theo vị trí giải không có thông tin dự báo; phù hợp kỳ quay độc lập giữa các kỳ. Không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Mã: `research/companion-pattern-2026-12-22.js`; báo cáo: `research/session-2026-12-22-companion-pattern.md`.

## 2026-12-22 — Nghiên cứu sâu hội tụ–phân kỳ và kiểm tra độ bền tín hiệu

- Theo yêu cầu đi sâu hội tụ–phân kỳ: fit hai cụm SSE toàn bộ 7.652 kỳ; ΔS3 = S(i)−S(i−3); ngưỡng khóa từ trước 2017: q25=−3, q75=+3; đo vùng ±5 quanh hai tâm ở +1/+2/+3 kỳ và Top 10 số gần hai tâm nhất.
- Vùng ±5: không khác mốc ngẫu nhiên (phần vượt +0,027; 95% ±0,040); hiệu hội tụ − phân kỳ ở +1/+2/+3 kỳ lần lượt −0,086 (p 0,073), −0,016 (p 0,786), −0,030 (p 0,573); vùng ±8 ở +1: −0,045 (p 0,453).
- Top 10 gần hai tâm: hội tụ 2,378 (n=2.350) so với phân kỳ 2,494 (n=2.322); chênh +0,117, CI95% block bootstrap khối 30 [0,047; 0,182], p hai phía 0,0027; hoán vị xoay vòng trạng thái 1.000 lần p một phía 0,001.
- Kiểm tra độ bền: cùng dấu ở 6/6 cửa sổ ΔS (1–10 kỳ), cùng dấu ở 3 giai đoạn (+0,072 học; +0,209 kiểm tra; +0,099 holdout); nhưng holdout riêng lẻ không đạt ý nghĩa (CI95% xấp xỉ [−0,07; +0,27]); chênh dương ở 14/22 năm, âm/gần 0 ở 8 năm; hiệu ứng mức S không ổn định (S cao − S thấp 2017+ +0,038, p hoán vị 0,188; holdout −0,016); tín hiệu tập trung ở ΔS3–ΔS5.
- Kết luận: tín hiệu danh nghĩa nhưng chưa đủ chuẩn xác nhận sau đa kiểm định và kiểm tra độ bền; không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase. Đề nghị xác nhận tiến cứu khóa trước: ΔS3 ≥ +3 → Top 10 gần hai tâm, tối thiểu 300 kỳ sau 22/12/2026, so với mốc 2,377.
- Mã: `research/convergence-predictive-deep-2026-12-22.js`, `research/convergence-robustness-2026-12-22.js`; báo cáo: `research/session-2026-12-22-convergence-deep.md`.

## 2026-12-22 — Cơ chế tín hiệu phân kỳ và sổ theo dõi tiến cứu (khóa trước)

- Phân tích cơ chế tín hiệu Top 10 gần hai tâm sau phân kỳ trên CSV 7.652 kỳ đến 2026-12-22; ngưỡng ΔS3 ≤ −3 hội tụ, ≥ +3 phân kỳ (khóa từ trước 2017).
- Phần vượt theo bán kính: chênh phân kỳ − hội tụ dương ở mọi r = 1..8, đỉnh tại r = 3 (+0,143; 2017+ +0,189; holdout 2023+ +0,150); tại r = 5–6 holdout hơi âm (−0,037; −0,001). Theo cụm tại r = 3: cụm hẹp +0,090 (2017+ +0,150), cụm rộng +0,053 (2017+ +0,040).
- Ngưỡng phân vị liên tục (tránh hiệu ứng biên): hội tụ 2,381 so với phân kỳ 2,494; chênh +0,113, block bootstrap khối 30 CI95% [0,037; 0,187]. Trong nhóm phân kỳ: S ≤ 46 đạt 2,448; S > 46 đạt 2,514; lệch bán kính nhỏ 2,483; lớn 2,506. Cả hai trạng thái đều chọn đủ 10 số trong ±2 quanh một tâm.
- Đã tạo sổ tiến cứu khóa trước: `research/convergence-prospective-ledger.json` và mã cập nhật `research/convergence-prospective-tracker.js`. Quy tắc: ΔS3 ≥ +3 → 10 số gần một trong hai tâm nhất; đo số khác nhau trúng trong 27 kết quả kỳ kế tiếp; mốc 2,3766; mục tiêu ≥ 300 kỳ phân kỳ sau 22/12/2026; chấp nhận khi CI95% phần chênh nằm trên 0. Hiện 0 bản ghi vì chưa có kỳ sau 22/12/2026.
- Không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase. Báo cáo: `research/session-2026-12-22-convergence-mechanism.md`.

## 2026-12-23 — Dự báo bậc hai, cặp số cùng kỳ và cấu trúc chữ số

- Tiếp tục nghiên cứu hướng mới: trạng thái xuất hiện 2 kỳ liên tiếp, chuyển tiếp theo cặp số cùng xuất hiện trong kỳ trước, và cấu trúc chữ số. CSV 7.652 kỳ đến 2026-12-22; học 2005–2016, kiểm tra 2017–2022 (2.145 kỳ), holdout 2023–2026 (1.436 kỳ); mốc ngẫu nhiên 2,377 số/kỳ.
- Cấu trúc chữ số: hàng đơn vị χ²=16,84 (df 9; p≈0,05), hàng chục χ²=5,92; giải ĐB đơn vị χ²=4,52, hàng chục χ²=9,68: đều phù hợp phân bố đều. Tự tương quan bậc 1 của số lượt mỗi chữ số: đơn vị +0,0058, hàng chục +0,0107 (SE 0,0114).
- Mô hình: order2_state holdout 2,376 (−0,001; CI [-0,066; 0,065]); pair_transition_sum 2,361 (−0,016; CI [-0,082; 0,050]); pair_transition_max 2,378 (+0,002; CI [-0,065; 0,068]); đối chứng 00–09 2,322 (−0,054). Giai đoạn kiểm tra cũng không mô hình nào có CI vượt 0.
- Xác suất trúng kỳ sau theo 4 trạng thái 2 kỳ liên tiếp gần như trùng nhau (0,2408; 0,2391; 0,2383; 0,2384 so với nền 0,2377).
- Nguồn trực tiếp hôm 23/12 vẫn dừng ở 2026-12-22 (683.638 ký tự); sổ tiến cứu hội tụ–phân kỳ giữ 0 bản ghi.
- Kết luận: không hướng nào vượt ngẫu nhiên; không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Mã: `research/second-order-and-digit-2026-12-23.js`; báo cáo: `research/session-2026-12-23-second-order-digit.md`.
## 2026-12-23 — Quy tắc từ giải ĐB kỳ trước, tần suất theo thứ × từng số và kNN trạng thái

- Tiếp tục nghiên cứu hướng mới: (1) quy tắc dân gian từ số đề kỳ trước (đề, đảo, bóng số); (2) tần suất từng số theo từng thứ, học 2005–2016; (3) kNN trạng thái: 100 kỳ quá khứ giống kỳ trước nhất theo Jaccard tập 27 số, lấy tần suất kỳ kế tiếp của các láng giềng; (4) kiểm tra số kép. CSV 7.652 kỳ đến 2026-12-22; kiểm tra 2017–2022 (2.145 kỳ), holdout 2023–2026 (1.436 kỳ); mốc ngẫu nhiên 2,377 số/kỳ; mỗi kỳ chỉ dùng dữ liệu trước kỳ mục tiêu.
- Holdout: special_rule10 2,371 (−0,006; CI [-0,072; 0,059]); weekday_number 2,416 (+0,040; CI [-0,027; 0,106]; p 0,24); knn_state 2,370 (−0,007; CI [-0,073; 0,060]); đối chứng 00–09 2,322 (−0,054). Giai đoạn kiểm tra: special_rule10 +0,046 (p 0,10) nhưng đổi dấu ở holdout; các mô hình còn lại gần 0. Không mô hình nào có CI vượt 0 ở cả hai giai đoạn.
- Số kép: tỷ lệ mỗi số kép 23,95% so với số thường 23,83% (z = 0,25); kỳ trước có kép thì kỳ sau có kép 94,22% so với mốc 94,26%. Số kỳ theo thứ chia đều (χ² = 0,00, df 6).
- Nguồn CSV vẫn dừng ở 2026-12-22; sổ tiến cứu hội tụ–phân kỳ giữ 0 bản ghi.
- Kết luận: không có bằng chứng mới đủ chuẩn để thay đổi dự đoán; giữ nguyên thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện và Supabase.
- Mã: `research/special-state-knn-2026-12-23.js` (khoảng 7 giây); báo cáo: `research/session-2026-12-23-special-state-knn.md`.
## 2026-12-23 — Cây tăng cường độ dốc, chuyển tiếp từ giải ĐB và trạng thái "nháy"

- Tiếp tục hướng mới: (1) cây tăng cường độ dốc (60 cây, sâu 2, học suất 0,1, tối thiểu 500 dòng/lá, L2 = 1, 16 mức phân vị) trên 15 đặc trưng quá khứ; (2) chuyển tiếp thực nghiệm từ giải ĐB kỳ trước sang từng số kỳ sau, làm trơn 50; (3) trạng thái "nháy" (số xuất hiện 0/1/≥2 lần ở kỳ trước), làm trơn 200. CSV 7.652 kỳ đến 2026-12-22; học 2005–2016 (3.706 kỳ), kiểm tra 2017–2022 (2.145 kỳ), chốt 2023–2026 (1.436 kỳ); mốc ngẫu nhiên 2,377 số/kỳ.
- Chốt: gbm_trees 2,339 (−0,037; CI [-0,103; +0,028]; p 0,26); special_transition 2,330 (−0,047; CI [-0,115; +0,022]; p 0,19); multiplicity 2,376 (−0,001; CI [-0,067; +0,066]; p 0,99); đối chứng 00–09 2,322 (−0,054). Kiểm tra: gbm −0,006; special_transition +0,012; multiplicity +0,032, đều có CI chứa 0.
- Brier của cây ở giai đoạn chốt 0,181362 so với hằng số 0,181649 (nhỉnh hơn 0,000287) nhưng Top 10 vẫn thấp hơn mốc ngẫu nhiên: mô hình chỉ làm mịn xác suất quanh nền, không xếp hạng tốt hơn.
- Tỷ lệ trúng kỳ sau ở giai đoạn học theo số lần xuất hiện kỳ trước: 0 lần 23,84%; 1 lần 23,91%; ≥ 2 lần 24,24% (mốc 23,77%).
- Nguồn CSV vẫn dừng ở 2026-12-22; sổ tiến cứu hội tụ–phân kỳ giữ 0 bản ghi.
- Kết luận: không hướng nào vượt ngẫu nhiên ổn định; không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Mã: `research/nonlinear-special-2026-12-23.js` (khoảng 18 giây); báo cáo: `research/session-2026-12-23-nonlinear-special.md`.
## 2026-12-24 — Số rơi theo mốc kỳ cố định (lag k) và yếu tố âm lịch

- Hướng mới: (A) Top 10 gồm các số khác nhau đã xuất hiện đúng k kỳ trước với k = 2, 3, 4, 5, 7, 10, 14, 30, 60, 365; (B) âm lịch (thuật toán Hồ Ngọc Đức, múi giờ +7; kiểm chứng Tết 2022–2026 đều đúng mùng 1 tháng Giêng): lunar_group (mùng 1 / rằm / ngày khác) và lunar_day (30 ngày), học trên 2005–2016. CSV 7.652 kỳ đến 2026-12-22; học 2005–2016 (3.706 kỳ), kiểm tra 2017–2022 (2.145 kỳ), chốt 2023–2026 (1.436 kỳ); mốc ngẫu nhiên 2,377 số/kỳ; bỏ 365 kỳ đầu.
- Kết quả các mốc k (kiểm tra / chốt): lag_2 +0,049 / −0,015; lag_3 +0,001 / +0,009; lag_4 +0,036 / +0,036; lag_5 +0,039 / +0,005; lag_7 +0,002 / +0,013; lag_10 −0,021 / +0,080; lag_14 +0,016 / −0,012; lag_30 +0,021 / −0,021; lag_60 +0,032 / −0,004; lag_365 +0,014 / −0,005. Chọn k tốt nhất trên mẫu học (lag_30, +0,050) không giữ được ngoài mẫu.
- Tín hiệu danh nghĩa duy nhất: lag_10 ở giai đoạn chốt 2,456 so với 2,377 (chênh +0,080; CI [0,013; 0,146]; z 2,35; p 0,019; block bootstrap khối 30 CI [+0,020; +0,135]). Không ổn định: giai đoạn kiểm tra 2,356 (p 0,44), 4/6 năm 2017–2022 dưới mốc; chốt cả 4 năm trên mốc; thử 12 so sánh nên p Bonferroni = 0,224. Chưa đủ chuẩn cập nhật dự đoán; đã mở sổ tiến cứu khóa trước `research/lag10-prospective-ledger.json` với mã `research/lag10-prospective-tracker.js` (≥ 300 kỳ sau 2026-12-22, chấp nhận khi CI95% > 0). Hiện 0 bản ghi.
- Âm lịch: lunar_group kiểm tra −0,030, chốt +0,002; lunar_day kiểm tra −0,006, chốt +0,021 (CI chứa 0). Trong mẫu học lunar_day đạt 3,070 và lunar_group 2,568 do khớp quá mức trong mẫu, không phải tín hiệu. Mô tả toàn bộ: mùng 1 23,851; rằm 23,874; ngày khác 23,841; z = 0,11.
- Không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase. Nguồn CSV vẫn dừng ở 2026-12-22.
- Mã: `research/lag-lunar-2026-12-24.js` (khoảng 1 giây); báo cáo: `research/session-2026-12-24-lag-lunar.md`.

## 2026-12-24 — Thiên lệch vị trí giải × chữ số và họ "cầu" dân gian (đều null)

- Dữ liệu: CSV `khiemdoan/vietnam-lottery-xsmb-analysis`; 7.652 kỳ, 2005-10-01 → 2026-12-22; 27 kết quả/kỳ. Chia học 2005–2016, kiểm tra 2017–2022, holdout 2023–2026.
- Hướng 1 — thiên lệch vị trí giải × chữ số (`research/position-digit-bias-2026-12-24.js`):
  - 54 chuỗi (27 vị trí × hàng chục/hàng đơn vị), chi bình phương df 9: tổng chi2 = 491,73 (df 486, p = 0,419); 0/54 chuỗi vượt Bonferroni (0,00093). Không có thiên lệch chữ số theo cơ cấu quay.
  - Độ bền 540 ô: nửa đầu vs nửa sau r = −0,0035 (p = 0,94); học vs holdout r = −0,0075 (p = 0,86). Độ lệch không lặp lại.
  - Mô hình `pos_digit_top10`: kiểm tra +0,0090 (CI [−0,0464; +0,0643], p = 0,75); holdout +0,0294 (CI [−0,0352; +0,0940], p = 0,37); đối chứng 00–09 holdout −0,0541 (p = 0,12).
- Hướng 2 — họ "cầu" dân gian khóa trước (`research/folk-cau-2026-12-24.js`): 8 quy tắc từ giải ĐB/G1 kỳ trước (đề–lộn, bộ số đề, bóng âm, bộ tổng đề, chạm đề, đầu–đuôi đề, tổng ĐB+G1, Pascal rút gọn) cộng đối chứng 00–09; mốc |S| × 0,237657.
  - Kiểm tra: `de_bo` +0,0531 (p = 0,0024), `de_dao` +0,0265 (p = 0,040), `de_tong_bo` +0,0631 (p = 0,022) — nhưng tất cả suy giảm ở holdout (lần lượt +0,0267 p = 0,21; +0,0035 p = 0,82; −0,0284 p = 0,40).
  - Holdout: không quy tắc nào có CI 95% không chứa 0. Bonferroni 24 so sánh: p nhỏ nhất ở kiểm tra 0,058; holdout không có kết quả đáng kể.
- Kết luận: cả hai hướng đều null; không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase. Nguồn CSV vẫn dừng ở 2026-12-22.
- Báo cáo: `research/session-2026-12-24-position-digit-bias.md`; `research/session-2026-12-24-folk-cau.md`.


## 2026-12-23 — Audit freshness nguồn và prospective +4

- Tải lại CSV upstream: 7.652 kỳ đến 22/12/2026, chưa có kỳ 23/12.
- Kết quả công khai ngày 23/12 đã xuất hiện ở nhiều nguồn; chỉ dùng để đối chiếu freshness, không nhập vào kho lịch sử tham chiếu.
- Audit: 28 cột, 0 dòng lỗi, 0 ngày trùng; các khoảng trống lịch không được nội suy. Chi tiết tại `research/session-2026-12-23-source-audit.md`.
- Protocol +4: 9 anchor đủ target +4 (10/12→14/12 đến 18/12→22/12); chưa xem outcome.
- Tally 100 vòng giữ nguyên: 85 đã chạy/đánh giá, 14 bị chặn, vòng 62 không áp dụng. Giữ nguyên mô hình/UI.

## 2026-12-24 — Miền Trung/Nam cùng ngày báo miền Bắc và cấu trúc nội bộ một kỳ (đều null)

- Hướng 3 — liên vùng (`research/cross-region-mnmt-2026-12-24.js`; thu thập: `research/scrape-xskt-2026-12-24.js`):
  - Dữ liệu XSMN/XSMT từ xskt.net, 2024-01-01 → 2026-12-22 (2.174 trang, 1 ngày lỗi); khớp XSMB 1.074 ngày. Chia học 2024 (362 ngày), kiểm tra 2025 (360), holdout 2026 (352). Kiểm tra chéo với CSV mở aloha: MN khớp 490/502 ngày, MT 484/502 (lệch 1 số/ngày).
  - Lift (tỷ lệ trúng so với 23,7657%/số): MN∪MT kiểm tra +0,218/kỳ (p = 0,075), holdout +0,067 (p = 0,57); MN∩MT holdout −0,033; MT holdout +0,074 (p = 0,47); MN holdout −0,040. Học 2024 đều âm nhẹ.
  - Top 10: mn_top10 kiểm tra +0,104 (p = 0,15), holdout −0,027; mnmt_combined_top10 kiểm tra +0,093 (p = 0,18), holdout −0,107 (p = 0,13); mt_top10 holdout −0,033. Không mô hình nào dương ổn định.
  - Bonferroni 27 so sánh: p nhỏ nhất 0,0747 → 1,00. Giới hạn: lịch sử MN/MT chỉ 3 năm, holdout 352 ngày.
- Hướng 5 — cấu trúc nội bộ một kỳ (`research/internal-structure-2026-12-24.js`):
  - Dữ liệu XSMB 7.652 kỳ, học 2005–2016, kiểm tra 2017–2022, holdout 2023–2026. Mốc ngẫu nhiên 27 số độc lập đều (mô phỏng 20.000 kỳ khớp công thức).
  - ĐB `ab` trong 26 lô: holdout 22,70% so với mốc 23,00% (p = 0,79); số lộn `ba`: holdout 20,40% (chênh −0,0259, p = 0,020) nhưng học/kiểm tra gần 0; bóng dương: holdout −0,0183 (p = 0,10); G1 trong 25 lô còn lại: holdout +0,0048 (p = 0,66).
  - Số khác nhau trong ngày: học +0,099 (p < 0,001), kiểm tra +0,066 (p = 0,046), holdout +0,032 (p = 0,42); cặp trùng: học −0,117 (p < 0,001), kiểm tra −0,063, holdout −0,041. Sai lệch nhỏ, yếu dần, không còn ý nghĩa ở holdout, không dùng để chọn số.
  - Cặp cách vòng 1–5, khoảng cách tròn trung bình, số chữ số khác nhau: đều null.
  - Holdout p nhỏ nhất 0,020; Bonferroni 30 so sánh = 0,59. Không có tín hiệu ổn định.
- Kết luận: cả hai hướng null; không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase. Nguồn XSMB CSV vẫn dừng ở 2026-12-22.
- Báo cáo: `research/session-2026-12-24-cross-region-mnmt.md`; `research/session-2026-12-24-internal-structure.md`.


## 2026-12-23 — Tái kiểm tra 100 vòng, baseline 27 kết quả và walk-forward

- Tải trực tiếp CSV upstream; Git blob SHA-1 `8caacec51022ba26fdfc48f9cdb28f25b734df41`, 683.638 bytes, 7.652 kỳ (2005-10-01–2026-12-22), 28 cột. Audit: 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống, 101 ngày lịch thiếu. Chưa có kỳ 23/12 trong CSV.
- Chạy lại 33 vòng: 01–20, 41–46, 91–97. Các phép tính baseline và walk-forward đếm số khác nhau trong 27 kết quả (ĐB + 26 vị trí), đúng mốc preregistered 2,3766 số/kỳ.
- Walk-forward 1.000 kỳ 2024-03-20–2026-12-22: Top-10 cửa sổ 30 = 2,469 (+0,0924; circular moving-block bootstrap khối 30, 10.000 lần, CI95% [+0,0164;+0,1704]); cửa sổ 60 = 2,413 (+0,0364; CI [−0,0496;+0,1204]); 120 = 2,449 (+0,0724; CI [−0,0136;+0,1634]); 365 = 2,407 (+0,0304; CI [−0,0596;+0,1174]); 730 = 2,355 (−0,0216; CI [−0,0996;+0,0574]); 1.825 = 2,314 (−0,0626; CI [−0,1346;+0,0104]); toàn lịch sử = 2,327 (−0,0496; CI [−0,1376;+0,0424]).
- Cửa sổ 30 có tín hiệu dương khám phá; do nhiều cửa sổ đã được khảo sát và chưa có xác nhận prospectively độc lập/hiệu chỉnh family-wise, không nâng trọng số hoặc coi là lợi thế đã xác nhận.
- Prospective +4 giữ 9 anchor đủ target (10/12→14/12 đến 18/12→22/12); không mở outcome. Sổ convergence và lag10 vẫn 0 bản ghi.
- Master ledger: 33 vòng chạy lại trong phiên; 52 vòng lịch sử giữ nguyên nhưng không tái chạy; 14 bị chặn; 1 không áp dụng. Tally lịch sử 85/100 không tăng.
- Báo cáo: `research/session-2026-12-23-walkforward-refresh.md`; mã tái lập: `research/session-2026-12-23-walkforward-refresh.js`. Giữ nguyên logic/trọng số 40/25/20/15, EGM shadow 15%, UI, Supabase và production.

## 2026-12-24 — Chọn thích nghi theo cửa sổ trượt và đối chiếu nội dung CSV (đều null về dự báo; audit dữ liệu có phát hiện nhỏ)

- Hướng 1 — thích nghi theo cửa sổ trượt (`research/adaptive-window-2026-12-24.js`):
  - Dữ liệu XSMB 7.652 kỳ đến 2026-12-22; học 2005–2016, kiểm tra 2017–2022, holdout 2023–2026. Tại mỗi kỳ, chọn trong 10 phương pháp (8 cầu dân gian + hot10_30 + gap10) phương pháp có hiệu số (trúng − kích thước × 0,237657) trung bình cao nhất trong cửa sổ W kỳ trước (W = 60/120/250; chấm raw hoặc tstat), áp dụng cho kỳ kế tiếp. Đối chứng: chọn thấp nhất (anti), chọn ngẫu nhiên (random), 00–09 cố định.
  - Không ô nào trong 54 so sánh (3 cửa sổ × 2 cách chấm × 3 chiến lược × 3 giai đoạn) có CI 95% không chứa 0; p nhỏ nhất 0,068 (W250 tstat anti, kiểm tra); Bonferroni 54 → 1,00. Follow holdout: W60 raw +0,041 (p 0,30), W120 raw +0,029 (p 0,48), W250 raw +0,014 (p 0,72); W60 tstat +0,018, W120 tstat −0,026, W250 tstat −0,023. Follow không hơn random một cách nhất quán.
  - Tương quan giữa hiệu số cửa sổ và hiệu số kỳ kế tiếp gần 0 (|r| ≤ 0,015; holdout p ≥ 0,13); không có bằng chứng "đang ăn" dự báo được kỳ sau.
  - Đơn lẻ: hot10_30 dương nhẹ cả ba giai đoạn (học +0,035; kiểm tra +0,038; holdout +0,061, p 0,064, CI [−0,004; +0,126]) nhưng chưa có ý nghĩa thống kê; các phương pháp khác null/âm ở holdout. Không đủ chuẩn đổi mô hình.
- Hướng 2 — đối chiếu nội dung CSV (`research/csv-content-audit-2026-12-24.js`; thu thập: `research/scrape-xosovnm-xsmb-2026-12-24.js`, `research/scrape-xskt-sample-2026-12-24.js`):
  - Đối chiếu 7.652 kỳ CSV với API xosovnm (7.754 ngày thu, 7.656 ngày có kết quả, 98 ngày nghỉ Tết/COVID, 0 lỗi): 7.639/7.652 kỳ (99,83%) khớp hoàn toàn cả 27 ô; 79/206.604 ô lệch (0,038%), tất cả ở giai đoạn học. Kiểm tra 2.145/2.145 và holdout 1.436/1.436 khớp tuyệt đối.
  - 13 kỳ lệch: 11 kỳ chỉ khác thứ tự trong cùng giải (cùng tập 27 số, không ảnh hưởng phân tích theo tập; xskt.net khớp CSV 6/7 kỳ đối chiếu được); 2 kỳ khác cả 27 ô ở giai đoạn học: 2006-09-21 CSV ghi trùng ngày 2006-09-25 (API, Minh Ngọc và bảng năm xsmb.me cho ĐB 62197 → 97; xoso.com.vn cũng trùng như CSV) — nhiều khả năng CSV sai 1 kỳ (0,013%); 2006-06-17 CSV khớp xoso.com.vn (ĐB 79081 → 81) còn API, Minh Ngọc và xsmb.me lại trùng kết quả 2009-02-13 (ĐB 10978 → 78) — xung đột nguồn chưa phân xử.
  - CSV thiếu 3 kỳ quay thật có trong API và được Minh Ngọc xác nhận: 2009-06-09, 2011-04-26, 2011-04-27. API có thêm kỳ 2026-12-23 (ĐB 85622, G1 82876, …) sau kỳ cuối CSV, xác nhận CSV chậm 1 kỳ.
  - Kiểm tra phụ xskt.net: 109 ngày lấy được, 101/108 ngày đủ ba nguồn khớp tuyệt đối; 7 ngày lệch chỉ khác thứ tự ghi chép, không có khác biệt giá trị mới.
- Kết luận: cả hai hướng không cho tín hiệu dự báo vượt ngẫu nhiên ổn định; không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase. Sai lệch CSV chỉ ở quá khứ xa, không ảnh hưởng kiểm tra/holdout; chưa tự sửa dữ liệu nguồn.
- Báo cáo: `research/session-2026-12-24-adaptive-window.md`; `research/session-2026-12-24-csv-content-audit.md`.

## 2026-12-24 — Sửa 1 kỳ sai, bổ sung 3 kỳ thiếu trong CSV nguồn và chạy lại thống kê nền

- Đối chiếu thêm 4 kỳ giữa API xosovnm, Minh Ngọc (đủ 27 giải), xskt.net (đủ 27 giải khi trang có bảng), bảng năm xsmb.me (ĐB): tất cả khớp nhau. 2006-09-21 ĐB 62197 (CSV cũ trùng nhầm hàng 2006-09-25); 2009-06-09 ĐB 84202; 2011-04-26 ĐB 16142; 2011-04-27 ĐB 12856. xoso.com.vn không đọc được bảng tự động nên không dùng làm điều kiện; trang xskt.net 2006 không có bảng kết quả.
- Đã tạo bản CSV đã sửa tại `data/xsmb-2-digits.csv`: 7.656 kỳ, 2005-10-01 → 2026-12-23 (nguồn upstream hiện hành 7.653 kỳ đã có thêm 2026-12-23), SHA-256 `eea0eac7c661afbf16ba68419fcf4799d7b4f81529f76e7ee7cdef9173a97267`; thay 1 hàng (2006-09-21), thêm 3 hàng (2009-06-09, 2011-04-26, 2011-04-27). Kho upstream khiemdoan là nguồn bên thứ ba nên không sửa trực tiếp được; trang web chưa đổi nguồn tải.
- Audit sau sửa với API: 7.656/7.656 kỳ có mặt, 0 thiếu, 0 trùng, 7.644/7.656 kỳ khớp tuyệt đối cả 27 ô (99,84%); còn 12 kỳ lệch = 11 kỳ chỉ khác thứ tự trong cùng giải + 1 kỳ 2006-06-17 xung đột nguồn chưa phân xử (không sửa). Học 4.074 kỳ (4.062 khớp tuyệt đối), kiểm tra 2.145/2.145, holdout 1.437/1.437.
- Chạy lại thống kê nền (trước 7.653 kỳ → sau 7.656 kỳ, chỉ khác do 4 kỳ sửa, tất cả ở giai đoạn học):
  - Chia giai đoạn: học 4.071 → 4.074; kiểm tra 2.145; holdout 1.437 (không đổi).
  - Tần suất 27 kết quả: 206.631 → 206.712 lượt; 67/100 số đổi đếm, lớn nhất +4 (số 10: 2.126 → 2.130); χ² 108,320 (p 0,755) → 109,767 (p 0,784); thấp nhất 28: 1.935; cao nhất 62: 2.206 → 2.207. Top 10 đổi số cuối: 32 (2.127) → 10 (2.130).
  - Giải ĐB: χ² 100,704 (p 0,567) → 100,740 (p 0,568); 5 số đổi ±1; thấp nhất 28: 56, cao nhất 36: 104, Top 10 giữ nguyên.
  - 26 vị trí lô: χ² 103,938 (p 0,653) → 105,422 (p 0,689); thấp nhất 51: 1.867, cao nhất 62: 2.125 → 2.126; tập Top 10 không đổi.
  - Giai đoạn học: χ² 27 kết quả 111,659 (p 0,819) → 112,366 (p 0,831), tập Top 10 không đổi.
  - Số khác nhau trung bình mỗi kỳ 23,8429 không đổi (mốc đều 23,7657). Thiên lệch chữ số theo vị trí: vẫn 4/54 chuỗi p < 0,05 cùng 4 vị trí, χ² lớn nhất 21,090 → 21,448 (vị trí 20 hàng chục); không chuỗi nào vượt Bonferroni.
  - Gan hiện tại Top 10 lô và Top 10 ĐB giữ nguyên (12: 18 kỳ; 98 ĐB: 670 kỳ; …). Xác suất nền toàn lịch sử: cùng 10 số, cùng thứ tự, hit +1; cửa sổ 365 kỳ giống hệt từng giá trị.
- Kết luận: thay đổi rất nhỏ, chỉ ở giai đoạn học; kiểm tra/holdout không đổi; không có kết luận thống kê nào bị đảo chiều. Không đổi mô hình, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Mã và bằng chứng: `research/csv-fix-apply-2026-12-24.js`, `research/baseline-stats-2026-12-24.js`, `research/session-2026-12-24-csv-fix.md`, `research/session-2026-12-24-csv-fix-verification.json`, `research/session-2026-12-24-csv-fix-audit.json`, `research/session-2026-12-24-csv-fix-baseline.json`.

## 2026-12-24 — Đường nguy cơ theo độ gan, trạng thái kỳ trước và cập nhật sổ tiến cứu (đều null)

- Dữ liệu: `data/xsmb-2-digits.csv` (7.656 kỳ, 2005-10-01 → 2026-12-23); học 2005–2016 (4.074 kỳ), kiểm tra 2017–2022 (2.145), holdout 2023–2026 (1.437); mốc ngẫu nhiên mỗi số 23,7657%, Top 10 = 2,3766 số/kỳ.
- Cập nhật sổ tiến cứu khóa trước (4 kỳ CSV sửa ở 2006–2011 không ảnh hưởng kỳ mới): kỳ 2026-12-23 vào sổ. Hội tụ–phân kỳ: kỳ nguồn 2026-12-22 có ΔS3 = +1, S = 48 → trạng thái `mid` (không tính vào nhóm phân kỳ), trúng 2 số (35, 38); tổng 1 bản ghi, 0 kỳ phân kỳ. Lag 10: kỳ nguồn 2026-12-13, trúng 2 số (08, 52), chênh −0,377 so với mốc; 1/300 kỳ, chưa có CI. Chưa có kết luận.
- Hướng A — đường nguy cơ theo độ gan (`research/regime-hazard-2026-12-24.js`): gap = số kỳ từ lần cuối số xuất hiện trong 27 kết quả; 7.639 kỳ phân tích từ 2005-10-18; 9 nhóm gap. Tỷ lệ trúng kiểm tra / holdout: gap 1 24,08% (p 0,092) / 23,72% (p 0,83); 2–3 23,90% / 23,83%; 4–7 23,62% / 23,66%; 8–15 23,69% / 24,13%; 16–30 23,74% / 24,42%; 31–60 25,00% (n 64) / 21,88% (n 32); nhóm 61+ không có quan sát. Đồng nhất 9 nhóm: học χ² 3,81 (p 0,87); kiểm tra χ² 4,44 (p 0,82); holdout χ² 2,41 (p 0,97). 20 so sánh ngoài mẫu: p nhỏ nhất 0,092, Bonferroni 1,00.
- Mô hình `hazard_top10` xếp hạng nhóm gap theo tỷ lệ trúng giai đoạn học (nhóm 31–60 chỉ 96 quan sát, 26 trúng, 27,08%): học +0,031 (CI [−0,009; +0,071], p 0,13); kiểm tra +0,004 (CI [−0,049; +0,058], p 0,87); holdout −0,039 (CI [−0,106; +0,028], p 0,26). Không có lợi thế ngoài mẫu.
- Hướng B — trạng thái kỳ trước dự báo kỳ sau: 6 đặc trưng kỳ t−1 (số khác nhau, số lặp từ kỳ t−2, cặp kề, số lẻ, tổng mod 10, số kép), tách theo trung vị giai đoạn học; đầu ra: số khác nhau kỳ t và số trúng `hot10_30` kỳ t. `hot10_30` toàn mẫu: học +0,035 (p 0,084), kiểm tra +0,038 (p 0,19), holdout +0,061 (CI [−0,004; +0,126], p 0,065) — lặp lại tín hiệu yếu đã biết, chưa đủ chuẩn. Không đặc trưng nào có chênh high − low nhất quán: p nhỏ nhất trong 36 phép thử là 0,071 (`doubles_count_prev` với số khác nhau kỳ sau, giai đoạn kiểm tra; holdout p 0,37); Bonferroni 1,00.
- Kết luận: cả hai hướng null; không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Mã, bằng chứng, báo cáo: `research/regime-hazard-2026-12-24.js`, `research/session-2026-12-24-regime-hazard.json`, `research/session-2026-12-24-regime-hazard.md`; sổ: `research/convergence-prospective-ledger.json`, `research/lag10-prospective-ledger.json`.


## 2026-12-24 — Chấm outcome tiến cứu kỳ 24/12 từ hai nguồn độc lập

- Kết quả 24/12/2026 được hai nguồn (Tradeline, cập nhật 18:35; Dongqiudi) công bố cùng bảng: ĐB 45156, toàn bộ 27 kết quả khớp. Không chèn vào CSV chuẩn; `data/xsmb-2-digits.csv` vẫn 7.656 kỳ đến 23/12.
- Hội tụ–phân kỳ: từ kỳ nguồn 23/12, tâm [95,47], S=48; so với 20/12 S=44, ΔS3=+4 → div. Top-10 [47,95,46,48,94,96,45,49,93,97]; kỳ 24/12 trúng 4 số [47,94,45,93]. Sổ div n=1; chưa CI, không kết luận.
- Lag-10: nguồn 14/12, Top-10 [37,74,24,61,18,69,41,19,09,25]; kỳ 24/12 trúng 3 số [74,18,25]. Sổ n=2, trung bình 2,5, chênh +0,1234 so 2,3766; CI thô [−0,8566;+1,1034], chưa có giá trị suy luận ở cỡ mẫu này.
- Đây là chấm outcome tiến cứu, không phải vòng mới trong 100 phép thử. Tally giữ 85 đánh giá, 14 bị chặn, 1 không áp dụng. Không phát hành dự đoán và không thay đổi mô hình/trọng số/UI/production.
- Báo cáo: `research/session-2026-12-24-prospective-update.md`; hai sổ tiến cứu được bổ sung target 24/12. Nguồn kết quả: Tradeline và Dongqiudi (liên kết trong báo cáo).

## 2026-12-24 — Đổi nguồn dữ liệu trang web sang CSV đã đối chiếu
- `index.html`: `DATA_URL` đổi từ CSV upstream `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv` sang CSV đã sửa của dự án `https://raw.githubusercontent.com/Vodanhhp/Loto/main/data/xsmb-2-digits.csv` (7.656 kỳ, 01/10/2005–23/12/2026, SHA-256 `eea0eac7c661afbf16ba68419fcf4799d7b4f81529f76e7ee7cdef9173a97267`).
- Bộ nhớ tạm IndexedDB `xsmb` lưu thêm `source: DATA_URL` và chỉ dùng lại khi `cached.source === DATA_URL`, để dữ liệu cũ tải từ upstream trong cùng ngày không bị dùng lại.
- Kiểm tra: fetch URL trả 200, SHA-256 trùng tệp trong kho; `parseCsv` của trang đọc ra 7.656 kỳ, 7.656 ngày duy nhất, 0 dòng lỗi, mỗi kỳ đủ 27 số; kỳ 21/09/2006 dùng bản đã sửa (ĐB 97, G7 43,37,96,77). Không đổi mô hình, trọng số, giao diện hay Supabase.


## 2026-12-25 — Refresh source, multi-window frequency and walk-forward (không đổi mô hình)

- Đọc trực tiếp `Vodanhhp/Loto/main/data/xsmb-2-digits.csv`: blob SHA `eb70378bb1f1c294a270cc354d2e9f58f481732e`, 683.997 bytes, 7.656 kỳ, 2005-10-01–2026-12-23, 28 cột. Audit thực tế: 0 dòng lỗi, 0 ngày trùng, 22 khoảng trống lịch, 98 ngày lịch không có dòng.
- CSV dự án chưa có kỳ 24/12 dù hai nguồn web đã xác nhận bảng 24/12; kỳ 25/12 chưa có kết quả tại thời điểm tra cứu. Không chèn dữ liệu web vào CSV và không phát hành bộ số mới.
- Chạy lại 33 vòng: 01–20, 41–46, 91–97. Walk-forward 1.000 kỳ 2024-03-21–2026-12-23, Top-10 cửa sổ 30/60/120/365/730/1825/toàn lịch sử lần lượt 2,470/2,416/2,450/2,405/2,355/2,315/2,319 hits/kỳ; chênh mức nền lý thuyết 2,3766 lần lượt +0,0934/+0,0394/+0,0734/+0,0284/−0,0216/−0,0616/−0,0576.
- Phiên này không chạy lại bootstrap/null/permutation/đa kiểm định và không tính CI/p-value mới. Các kết quả trung bình là mô tả, không xác nhận lợi thế. Top-10 cửa sổ biến động mạnh (giao liên tiếp 5,4,3,4,4,2 số).
- 33 vòng refresh không cộng vào tally lịch sử: giữ 85 đã đánh giá, 14 bị chặn, 1 không áp dụng. Không thay trọng số 40/25/20/15, EGM shadow 15%, thuật toán, UI, Supabase hoặc production.
- Báo cáo và script: `research/session-2026-12-25-source-baseline-walkforward.md`, `research/session-2026-12-25-source-baseline-walkforward.js`.

## 2026-12-25 — Bổ sung 2 kỳ mới; khoảng trống lịch và tính mùa theo tháng (đều null)

- Dữ liệu: bổ sung 2 kỳ vào `data/xsmb-2-digits.csv` từ API xosovnm (đủ 27 ô): 2026-12-24 (ĐB 56, khớp 27 kết quả đã công bố từ hai nguồn hôm 24/12) và 2026-12-25 (ĐB 16). CSV nay 7.658 kỳ, 2005-10-01 → 2026-12-25, SHA-256 `19e4754c2f1f554ff91b0754765019b5021359e13e45534cdc4031f86807d816`. Học 4.074 kỳ, kiểm tra 2.145, holdout 1.439; mốc ngẫu nhiên mỗi số 23,7657%, Top 10 = 2,3766 số/kỳ.
- Hướng A — khoảng trống lịch (`gap` = số ngày từ kỳ trước; nhóm 1 / 2 / 3–4 / 5+; gap 2 không có kỳ nào, gap 3–4 chỉ 4 kỳ ở học, gap 5+ có 18 kỳ: học 7, kiểm tra 7, holdout 4): tỷ lệ số kỳ trước lặp lại ở gap 1 là 23,96% (học), 24,09% (kiểm tra), 23,73% (holdout); ở gap 5+ là 23,08% / 22,47% / 20,43%. Đồng nhất giữa các nhóm gap: học χ² 2,32 (p 0,509); kiểm tra χ² 3,09 (p 0,378); holdout χ² 0,60 (p 0,897). Top-10 lặp từ kỳ trước, gap ≥ 3 so với gap = 1: kiểm tra −0,560 (CI95% [−1,462; +0,342], p 0,224); holdout +0,044 (CI [−1,223; +1,311], p 0,945). Số khác nhau trung bình không khác giữa nhóm. Cỡ mẫu nhóm nghỉ dài rất nhỏ.
- Hướng B — tính mùa theo tháng dương lịch: bảng tháng × số độc lập: toàn bộ χ² 1.076,9 (df 1.089; p 0,597); học 1.060,5 (p 0,726); kiểm tra 1.161,5 (p 0,063); holdout 1.116,9 (p 0,272). Tương quan hồ sơ phần dư tháng × số (1.200 ô): học–kiểm tra −0,060; học–holdout +0,006; kiểm tra–holdout +0,041. Mô hình `month_top10` (tần suất cùng tháng các năm trước, chỉ dữ liệu trước kỳ mục tiêu; bỏ 726 kỳ đầu): học +0,020 (p 0,374), kiểm tra −0,025 (p 0,390), holdout +0,030 (p 0,391; CI95% [−0,038; +0,098]). Ngày trong tháng (1–10, 11–20, 21–31) số khác nhau trung bình 23,840; 23,849; 23,840, đều nhỉnh hơn mốc 23,766 cùng mức chung của dữ liệu, giữa ba nhóm gần như trùng nhau.
- Đa kiểm định: 19 phép thử ngoài mẫu; p nhỏ nhất 0,0046 (số khác nhau nhóm ngày 11–20, là mức nền chung), Bonferroni 0,087; không ô nào có CI95% trên 0 ở cả kiểm tra và holdout.
- Sổ tiến cứu cập nhật theo CSV mới: hội tụ–phân kỳ 3 bản ghi (25/12 `div`, nguồn 24/12 ΔS3 = +3, tâm [0, 55], trúng 2 số [56, 98]); nhóm phân kỳ 2 kỳ, trung bình 3,0 số/kỳ, chênh +0,623, CI95% [−1,337; +2,583]; lag-10 3 bản ghi (25/12 nguồn 15/12, trúng 2 số [85, 71]), trung bình 2,333, chênh −0,043, CI95% [−0,697; +0,610]. Tiến độ 2/300 và 3/300, chưa kết luận.
- Kết luận: cả hai hướng null; không đổi thuật toán, trọng số 40/25/20/15, EGM 15%, giao diện hay Supabase.
- Mã, dữ liệu kết quả, báo cáo: `research/append-latest-from-xosovnm-2026-12-25.js`, `research/calendar-season-2026-12-25.js`, `research/session-2026-12-25-calendar-season.json`, `research/session-2026-12-25-calendar-season.md`.


## 2026-12-26 — refresh nguồn, baseline, walk-forward và chấm prospective

- Đọc lại MODEL_CORE_PRINCIPLES, master ledger và mã phân tích. Không tìm thấy preregistration tại research/preregistration.md; không tự tạo protocol.
- CSV main: 7.658 kỳ, 2005-10-01–2026-12-25, blob 07ebb1d2c168e8bbff667151cbb310fc388ef428, 684.175 byte, 28 cột; 0 dòng lỗi, 0 ngày trùng, 22 khoảng trống lịch/98 ngày thiếu.
- Chạy lại 27 vòng: 01–20, 91–97. Chi tiết Top-10, walk-forward và bootstrap trong research/session-2026-12-26-refresh.md; script tái lập research/session-2026-12-26-refresh.js.
- Walk-forward 1.000 kỳ 2024-03-23–2026-12-25, Top-10 presence unique trong 27 slot, baseline 2.3765728565; cửa sổ 30 2.469 hits/kỳ (excess +0.09243, block-30 bootstrap CI95% [+0.01643;+0.17043]); 60: 2.417 (+0.04043; [−0.04857;+0.12843]); 120: 2.448 (+0.07143; [−0.01057;+0.16143]); 365: 2.403 (+0.02643; [−0.06357;+0.11643]); 730: 2.352 (−0.02457; [−0.10357;+0.05543]); 1.825: 2.316 (−0.06057; [−0.13157;+0.01043]); all: 2.321 (−0.05557; [−0.14457;+0.03843]). Khám phá nhiều cửa sổ; chưa hiệu chỉnh family-wise/holdout độc lập.
- 26/12: hai nguồn ngoài CSV hiển thị cùng đủ 27 giải; 25 số hai chữ số khác nhau. Top-10 30 kỳ được khóa từ CSV đến 25/12 giao kết quả một kỳ ở số 93 (1/10). Không suy diễn lợi thế từ một kỳ; không thêm outcome vào CSV canonical.
- Tally không đổi: 85 đánh giá lịch sử, 14 bị chặn, 1 không áp dụng; 27 vòng được tái chạy trong phiên, không cộng trùng. Giữ nguyên model weights/logic/UI/production.


## Phiên 27/12/2026 — audit, baseline và walk-forward

- Snapshot CSV 7.658 kỳ đến 25/12/2026; blob 07ebb1d2c168e8bbff667151cbb310fc388ef428. Audit 0 lỗi, 0 ngày trùng, 22 gap intervals, 98 ngày lịch thiếu.
- Top-10 30 kỳ: 04, 97, 19, 32, 66, 08, 54, 71, 93, 01. Walk-forward 1.000 kỳ: {"30":2.349,"60":2.369,"120":2.349,"365":2.353,"730":2.32,"1825":2.318} hits/kỳ. Mức nền lý thuyết 2.37657; không có lợi thế nhất quán.
- Chấm 27/12 từ hai nguồn độc lập: Top-10 30 kỳ giao kết quả 08, 1/10; chỉ là một kỳ đơn lẻ.
- Không thay đổi mô hình. Master ledger giữ nguyên 85 đánh giá, 14 blocked, vòng 62 N/A; không cộng trùng. Chi tiết: research/session-2026-12-27-refresh.md.


## Refresh phiên 28/12/2026 — không cộng trùng tally

- Đã kiểm tra lại `MODEL_CORE_PRINCIPLES.md`, CSV chuẩn và script baseline cũ; đã tìm thấy preregistration +4 `research/cluster-dispersion-plus4-preregistered.md` và giữ nguyên protocol.
- Snapshot CSV main: 7.658 kỳ đến 2026-12-25; blob `07ebb1d2c168e8bbff667151cbb310fc388ef428`; audit 0 dòng lỗi, 0 ngày trùng, 22 khoảng trống lịch/98 ngày thiếu.
- Phiên này chạy 26 vòng: 01–08, 10–20, 91–97. Vòng 09 và 21–90, 98–100 không chạy trong phiên; chi tiết câu hỏi, cửa sổ, phương pháp và trạng thái trong `research/session-2026-12-28-refresh.md`.
- Top-10 cửa sổ 30 (distinct-per-draw): 04, 32, 08, 93, 97, 19, 42, 71, 01, 03. Walk-forward 1.000 kỳ: 30=2,469; 60=2,417; 120=2,448; 365=2,403; 730=2,352; 1.825=2,316; toàn lịch sử=2,321 hits/kỳ. Baseline lý thuyết 2,37657; chưa có hiệu chỉnh đa kiểm định/holdout xác nhận trong phiên.
- Kết quả 28/12 được đối chiếu 3 nguồn công khai; Top-10 cửa sổ 30 chạm 4/10 (03, 19, 32, 93) trong 27 giải. Chỉ là một kỳ chấm tiến cứu; không phải bằng chứng cải thiện và không nhập vào CSV chuẩn.
- Master tally không đổi: 85 đánh giá lịch sử, 14 blocked lịch sử, vòng 62 N/A. Không cộng lần chạy lại. Không thay đổi trọng số 40/25/20/15, EGM shadow 15%, thuật toán, UI/web hoặc production; không phát hành bộ số thử nghiệm.
- Script tái lập: `research/session-2026-12-28-refresh.js`; báo cáo: `research/session-2026-12-28-refresh.md`.


## Delta phiên 29/12/2026 — không cộng trùng tally

- Kiểm tra lại `MODEL_CORE_PRINCIPLES.md`, preregistration +4 đã khóa ngày 09/12, CSV main và mã nguồn phân tích hiện có. Protocol không bị thay đổi; không đưa kết quả 29/12 vào CSV chuẩn.
- CSV main: 7.658 kỳ, 2005-10-01–2026-12-25, 28 cột, 26 cột G1-G7; blob SHA `07ebb1d2c168e8bbff667151cbb310fc388ef428`. Audit chạy trên toàn bộ file: 0 dòng lỗi, 0 ngày trùng, 22 khoảng trống lịch/98 ngày thiếu.
- Tái tính Top-10 distinct-per-draw: 30 kỳ = 04,32,08,93,97,19,42,01,61,71; 60 = 04,32,24,52,97,01,08,14,48,92; 120 = 04,48,24,52,75,34,14,70,53,93; 365 = 52,91,14,48,13,92,94,17,50,73; 730 = 91,14,92,09,13,75,95,24,62,52; 1.825 = 92,91,52,13,32,66,10,95,43,90.
- Walk-forward 1.000 kỳ 2024-03-23–2026-12-25 dùng đúng 26 slot G1-G7, mức tham chiếu 2,60 hits/kỳ: 30=2,656 (+0,056); 60=2,669 (+0,069); 120=2,636 (+0,036); 365=2,634 (+0,034); 730=2,606 (+0,006); 1.825=2,580 (−0,020). Không chạy bootstrap/null/correction trong phiên này; đây là mô tả, chưa xác nhận lợi thế.
- Kết quả XSMB 29/12/2026 được đối chiếu ba trang công khai (TTXS, XSSMN, Hệ Thống Xổ Số); ĐB 83154. Top-10 cửa sổ 30 từ snapshot CSV đến 25/12 giao với 26 kết quả G1-G7 tại 19 và 93: 2/10. Một kỳ không chứng minh lợi thế, không nhập vào CSV.
- Delta vòng phiên này: 01–08, 10–16, 91–97 đã chạy; 09, 17–20, 21–61, 63–90, 98–100 bị chặn/chưa chạy; 62 N/A theo master ledger. Cumulative tally không đổi: 85 đánh giá, 14 blocked, 1 N/A.
- Chi tiết: `research/session-2026-12-29-refresh.md`; mã tái lập: `research/session-2026-12-29-refresh.js`. Giữ nguyên weights 40/25/20/15, EGM shadow 15%, thuật toán, UI/web và production. Không xuất dự đoán model-level hay xác suất hiệu chuẩn.


## Source refresh 2026-12-30 — no new statistical tests executed

- Re-read `MODEL_CORE_PRINCIPLES.md`, the master 100-round ledger, the frozen +4 preregistration and existing analysis scripts for center motion, cross-coupling, circular-shift null and IID null.
- Canonical CSV remains `data/xsmb-2-digits.csv`, blob `07ebb1d2c168e8bbff667151cbb310fc388ef428`, 684,175 bytes; the recorded latest draw is 2026-12-25. No CSV update or full local audit was performed in this run.
- Public XSMB result for 2026-12-30 was checked against TheThao247, KQXSMB.live and XS3M; all show ĐB 50607 and the same 27 two-digit results. There are 23 distinct endings. This outcome is not appended to canonical CSV.
- No repository execution checkout was available in this run, so no data-analysis script was run. Rounds are not newly marked complete; cumulative tally remains 85 evaluated, 14 blocked, 1 N/A. No new p-values, confidence intervals, baseline metrics or two-center results are claimed.
- The frozen +4 preregistration remains unchanged; no confirmation result is claimed. Weights 40/25/20/15, EGM shadow 15%, two-center logic, UI and production remain unchanged.
- Full detail: `research/session-2026-12-30-source-refresh.md`.


---

# LotoLab — phiên nghiên cứu 100 vòng ngày 31/12/2026

## Phạm vi và nguồn

- Repository đích: `Vodanhhp/Loto`, branch `main`.
- Nguyên tắc đã đọc: `MODEL_CORE_PRINCIPLES.md` (blob `ea8496972917e5464173dc21b028e72dd61872a2`).
- Preregistration đã đọc: `research/cluster-dispersion-plus4-preregistered.md` (blob `8c63853a54dee4ade02e9dc37f801fc4de9fb6e2`); protocol đóng băng 09/12/2026, yêu cầu 500 anchor, 200 calibration + 300 confirmation, không xem confirmation trước khi đủ mẫu.
- Nhật ký trước phiên: `research-log.md`; master ledger: `research/session-2026-12-21-100-rounds.md`.
- Dữ liệu nguồn thực tế fetch từ `khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv`, blob SHA `d05282e61a0e2054da40eb0a37f52e9267c82682`, 684,349 byte.
- CSV có 7,660 dòng dữ liệu, 28 cột, 26 cột G1–G7, từ 2005-10-01 đến 2026-12-30; 7,660/7,660 dòng hợp lệ, 0 ngày trùng, 24 khoảng trống lịch, tổng 101 ngày lịch thiếu. Không nội suy.
- Tệp CSV không nằm trong repository Vodanhhp/Loto tại đường dẫn `data/xsmb.csv`; đường dẫn đó trả 404. Dữ liệu được đọc trực tiếp từ repository nguồn nêu trên.
- Mã phân tích gốc đã đọc: `research/session-2026-12-21-100-rounds.js` (blob `fd020d29de3e5153d78726a478dbc8c5b0f75cec`). Mã xác định rõ các vòng có thể chạy: 01–20, 41–46, 71–77, 81–87, 91–97. Các phép tính tương ứng được tái lập trong runtime trên đúng nội dung CSV; không chạy CLI Node của repository vì không có checkout filesystem trong phiên này. Do đó không tuyên bố đã chạy nguyên file bằng Node.

## Kết quả thực thi

### Audit và baseline (01–20)
- 01–10: kiểm tra nguồn, schema, phạm vi ngày, giá trị 00–99, dòng lỗi, ngày trùng và khoảng trống lịch. Kết quả như phần nguồn; không phát hiện dòng lỗi hoặc ngày trùng.
- 11–20: tái lập Top-10 tần suất trên cửa sổ 30/60/120/365/730/1825 kỳ và toàn bộ 7,660 kỳ. Tần suất là số kỳ có xuất hiện ít nhất một lần, khử trùng lặp trong từng kỳ.
- Top-10:
  - 30: 08, 19, 93, 04, 32, 81, 97, 03, 39, 42
  - 60: 04, 32, 93, 24, 97, 01, 08, 14, 52, 81
  - 120: 04, 24, 75, 48, 14, 53, 06, 34, 93, 52
  - 365: 52, 91, 14, 48, 94, 50, 13, 17, 92, 09
  - 730: 91, 14, 92, 95, 09, 13, 75, 63, 94, 24
  - 1825: 92, 91, 52, 13, 32, 66, 10, 90, 43, 95
- 21–40: không chạy trong phiên này; các vòng hai tâm, độ bền tâm, chuyển động và độ trễ bị chặn do pipeline chuyên biệt không được thực thi.
- 41–46: các phép tổng hợp baseline/walk-forward được chạy theo mã đã đọc; không mở rộng kết luận sang hai tâm.
- 47–50: bị chặn, chưa chạy đầy đủ hội tụ/phân kỳ và độ nhạy.
- 51–70: bị chặn, chưa chạy bán kính/hình dạng/chuyển cụm; vòng 62 vẫn giữ trạng thái N/A theo master ledger cũ.
- 71–77: chạy phân tầng weekday và bảng Top-10 theo weekday theo logic script; không dùng các nhóm nhỏ để tuyên bố lợi thế dự báo. 78–80 bị chặn.
- 81–87: chạy bootstrap khối tròn 30 kỳ, 10,000 lần cho các chuỗi hits walk-forward, đúng seed LCG trong script. Chưa thực hiện đầy đủ IID/null, circular shift, block permutation và family-wise correction; 88–90 bị chặn.
- 91–97: walk-forward 1,000 kỳ cuối, mỗi lần chỉ dùng dữ liệu trước kỳ mục tiêu; Top-10 tần suất hoặc EGM hiện hành. Baseline cố định 2.60 lượt/kỳ.
  - 30: 2.656 hits/kỳ; excess +0.056; block-bootstrap CI95% excess [-0.033, +0.147].
  - 60: 2.660; +0.060; CI [-0.049, +0.173].
  - 120: 2.635; +0.035; CI [-0.076, +0.152].
  - 365: 2.632; +0.032; CI [-0.067, +0.135].
  - 730: 2.603; +0.003; CI [-0.093, +0.101].
  - 1825: 2.572; -0.028; CI [-0.105, +0.051].
  - EGM: 2.691; +0.091; CI [-0.011, +0.196].
- Mọi CI đều chứa 0; các cửa sổ/cấu hình được khảo sát nhiều. Không có bằng chứng xác nhận lợi thế; không gọi hits/kỳ là xác suất đã hiệu chuẩn.

## 31/12/2026 — kết quả công khai, tách khỏi CSV
- CSV chuẩn được fetch kết thúc 30/12/2026; không tự sửa hoặc nối kết quả ngày 31/12 vào nguồn chuẩn.
- Kết quả ngày 31/12: ĐB 65294; 27 số hai chữ số: 01,03,09,11,18,21,21,26,27,27,30,30,31,39,44,49,56,57,58,63,63,72,79,80,90,94,96.
- Đối chiếu các nguồn công khai đầy đủ: KQXS.vn (cập nhật 18:30), Tradeline (cập nhật 18:35), XSMB.io.vn và XSMB.is. Một trang KQXS.vn lúc 18:30 ban đầu còn thiếu giải ĐB/G3–G7; không dùng bản partial đó làm nguồn xác nhận. Kết quả đầy đủ được các trang còn lại khớp nhau.
- Đây là xác minh kết quả, không phải phép thử dự báo tiến cứu; không chấm Top-10 vì CSV và preregistration chưa được đóng băng lại cho anchor mới.

## Trạng thái 100 vòng
- Các vòng thực thi trong phiên theo phạm vi script: 01–20, 41–46, 71–77, 81–87, 91–97 (47 vòng). Trong đó các nhóm 81–87 chỉ bao gồm bootstrap CI của walk-forward; không diễn giải thành toàn bộ null suite.
- Chưa thực thi: 21–40, 47–50, 51–70, 78–80, 88–90, 98–100.
- Master ledger lịch sử không bị cộng dồn/đánh dấu thêm; tally cũ 85 đánh giá, 14 bị chặn, 1 N/A được giữ nguyên vì các vòng chạy lại không tự động biến thành bằng chứng mới độc lập.
- Không thay đổi trọng số 40/25/20/15, EGM shadow 15%, thuật toán hai tâm, UI, website hay production.

## Kết luận
Baseline Top-10 và EGM có excess dương nhỏ ở walk-forward 1,000 kỳ, nhưng tất cả CI95% block-bootstrap đều chứa 0. Chưa có xác nhận đa kiểm định hoặc holdout độc lập. Giữ nguyên mô hình; không phát hành xác suất trúng hoặc khẳng định lợi thế. Các vòng hai tâm, chuyển động, cụm và null đầy đủ vẫn là phần nghiên cứu còn thiếu.


### Phân tầng thứ trong tuần (71–77)
Tính trực tiếp trên 7.660 kỳ, nhóm weekday có 1.093–1.095 kỳ mỗi nhóm; Top-10 theo tần suất từng nhóm:
- Chủ nhật: 69, 49, 61, 03, 29, 88, 20, 57, 95, 62
- Thứ hai: 64, 31, 52, 19, 89, 72, 32, 16, 59, 88
- Thứ ba: 66, 71, 78, 62, 21, 36, 55, 75, 73, 26
- Thứ tư: 59, 38, 22, 10, 62, 79, 30, 97, 53, 76
- Thứ năm: 75, 96, 24, 83, 10, 84, 94, 35, 54, 01
- Thứ sáu: 94, 44, 84, 86, 92, 48, 31, 54, 63, 68
- Thứ bảy: 80, 52, 88, 76, 77, 24, 14, 10, 48, 00
Các danh sách khác nhau về thứ hạng; đây là mô tả khám phá, chưa kiểm định tương tác weekday sau hiệu chỉnh đa kiểm định và không được dùng làm tín hiệu dự đoán.


---

# LotoLab — phiên kiểm tra ngày 01/01/2027 (automation)

- Đã đọc lại MODEL_CORE_PRINCIPLES.md, research-log.md, master ledger và preregistration +4 trên main.
- Tìm kiếm nguồn công khai ngày 01/01/2027 khoảng 19:24 giờ Việt Nam cho thấy các trang đang hiển thị kết quả chưa đầy đủ/không đồng nhất; một số còn trống giải ĐB hoặc G7. Không xác nhận kết quả hoàn chỉnh, không nhập vào CSV chuẩn, không chấm dự đoán.
- Không tải được snapshot CSV gốc mới trong runtime và không có checkout để chạy mã phân tích. Vì vậy 0/100 vòng thực thi mới; tất cả vòng 01–100 được ghi rõ câu hỏi/phương pháp và lý do bị chặn trong `research/session-2027-01-01-automation-refresh.md`. Vòng 62 giữ N/A theo định nghĩa lịch sử, không tính là chạy mới.
- Không tạo số liệu, p-value, CI, calibration hoặc bộ số dự đoán. Không cộng vào tally lịch sử 85 đánh giá / 14 bị chặn / 1 N/A.
- Không đổi trọng số 40/25/20/15, EGM shadow 15%, thuật toán, UI hoặc production.


## 2027-01-01 — Refresh dữ liệu, baseline và walk-forward

- CSV nguồn: khiemdoan/vietnam-lottery-xsmb-analysis/main/data/xsmb-2-digits.csv; blob SHA `85f4f3122091bf22b32fe68bb840ec299360e456`; 684438 ký tự; 7661 kỳ hợp lệ (2005-10-01–2026-12-31), 28 cột, 26 vị trí G1–G7; 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống lịch / 101 ngày lịch thiếu.
- Kết quả 01/01/2027 đối chiếu ba nguồn: ĐB 62747, đủ 27 kết quả. Không chèn kỳ này vào CSV snapshot.
- Top-10 nhiều cửa sổ đã tái lập. Walk-forward 1.000 kỳ (2024-03-29–2026-12-31), train-only; circular moving-block bootstrap block 30, 10.000 lần, seed 20261221. Hits/kỳ (CI95% phần vượt 2,60): 30=2.634 [-0.071,0.142]; 60=2.692 [-0.014,0.204]; 120=2.649 [-0.053,0.154]; 365=2.686 [-0.016,0.189]; 730=2.627 [-0.066,0.116]; 1825=2.592 [-0.101,0.084]; EGM=2.69 [-0.012,0.194]. Tất cả CI chứa 0.
- Weekday: mỗi tầng 1.093–1.096 kỳ; đã thống kê mô tả, chưa kiểm định khác biệt/hiệu chỉnh đa kiểm định.
- Top-10 30 kỳ đến 31/12: 97, 04, 19, 08, 63, 66, 93, 32, 39, 81. EGM shadow 60/20/20: 52, 92, 33, 93, 81, 73, 08, 43, 84, 61. Cả hai có 2/26 lượt vị trí trong kỳ 01/01; chỉ một kỳ, không phải bằng chứng xác nhận.
- Preregistration +4: 18 anchor đủ outcome +4 (2026-12-10–2026-12-27); cần 500 anchor (200 calibration + 300 confirmation). Không xem confirmation.
- Sổ 100 vòng phiên: 32 đã thực thi, 67 bị chặn, 1 N/A (vòng 62). Đã chạy 01–10, 11–19, 71,75,77,79,85,91–97,100. Vòng 41–46 bị chặn vì overlap Top-10 không thay thế phép thử hội tụ/phân kỳ hai tâm. Chi tiết ở research/session-2027-01-01-refresh.md. Không cộng vào tally lịch sử master ledger.
- Không thay đổi trọng số 40/25/20/15, EGM shadow 15%, thuật toán hai tâm, UI hoặc production. Không có bằng chứng holdout đủ mạnh để thay đổi mô hình.
- Mã tái lập: research/session-2027-01-01-refresh.js.

## 2027-01-01 — follow-up hai tâm, chuyển động và null (không cộng trùng master tally)

- Đọc lại MODEL_CORE_PRINCIPLES.md, preregistration +4, script 100 vòng, research-log và phiên refresh 01/01 trước đó.
- Dữ liệu thực thi lấy trực tiếp từ repository nguồn khiemdoan/vietnam-lottery-xsmb-analysis, revision `126064797519d63dad5d5079cdf9a72cf62405ed`; CSV blob `85f4f3122091bf22b32fe68bb840ec299360e456`, 684.438 byte. Có 7.661 kỳ hợp lệ (2005-10-01–2026-12-31), 28 cột, 26 vị trí G1–G7; 0 dòng lỗi, 0 ngày trùng, 24 khoảng trống lịch/101 ngày lịch thiếu.
- CSV canonical trong Vodanhhp/Loto/main/data/xsmb-2-digits.csv vẫn là 7.658 kỳ đến 25/12, blob `07ebb1d2c168e8bbff667151cbb310fc388ef428`; không ghi đè và không trộn snapshot ngoài repo vào canonical.
- Tái lập hai cụm cung tròn SSE trên 7.661 kỳ, ghép nhãn theo tổng khoảng cách vòng tròn tối thiểu: tâm cuối 19,333 và 64,636; khoảng cách tâm mean 45,4492, SD 3,4342; mean |v1|=12,7916, mean |v2|=12,8414; tương quan vận tốc cùng kỳ r=0,857490; cùng hướng 87,598%; width RMS mean 12,2299; max-radius mean 21,5794; membership turnover 1−Jaccard mean 0,893473.
- Đối chứng hình học IID: 2.000 cặp độc lập uniform 26 số 00–99, áp dụng cùng fit/label-match; null same-day r=0,856165, cùng hướng 88,3%, magnitude correlation 0,548041, gần như trùng quan sát (r=0,857490; 87,598%; magnitude r=0,551336). Tương quan cùng kỳ được xem là artefact hình học/ghép nhãn, không phải tín hiệu dự báo.
- Cross-lag 0..10: lag +1 signed r=0,035684; lag +2..+10 gần 0 (chi tiết và đủ p-values trong báo cáo). Circular shift 1.000 lần, offset ≥30, seed 20270101; 22 tests signed/magnitude và Holm. Lag 0 có p=0,000999, Holm=0,021978 nhưng không vượt IID fit+match null; lag +1 p=0,004995, Holm=0,099900, không còn ý nghĩa sau Holm.
- Hình học: mean S=45,4492; mean cluster width=12,2299; mean radius=21,5794. Mean turnover 89,35%, Jaccard 10,65%; chưa có null turnover nên chỉ mô tả, không diễn giải cấu trúc.
- Tái lập Top-10 walk-forward 1.000 kỳ (2024-03-29–2026-12-31), train-only: cửa sổ 30=2,634 (+0,034 so 2,60); 60=2,692 (+0,092); 120=2,649 (+0,049); 365=2,686 (+0,086); 730=2,627 (+0,027); 1.825=2,592 (−0,008) hits/kỳ. CI block-30 bootstrap của phiên refresh 01/01 đều chứa 0; không xác nhận lợi thế. Top-10 30 kỳ hiện tại: 97,04,19,08,63,66,93,32,39,81.
- Follow-up này: 48/100 vòng thực thi, 51 bị chặn/chưa chạy, 1 N/A (vòng 62). Không cộng vào master tally lịch sử 85 evaluated/14 blocked/1 N/A và không cộng trùng phiên refresh 38 executed trước đó. Các vòng 24–25,27–30,42,44–50,53–54,57–60,61–80 (trừ 62),84–90,96–100 còn blocked.
- Phép tính được thực thi trong runtime JS trên đúng nội dung CSV lấy từ GitHub; không chạy CLI Node của repo do không có checkout filesystem (thử tải CSV vào container cũng thất bại). Script tái lập được lưu riêng; không tuyên bố đã chạy file Node trực tiếp.
- Preregistration +4 không đổi; 18 anchor đủ outcome ở snapshot trước, yêu cầu 500 (200 calibration + 300 confirmation); không kiểm định sớm, không xem confirmation trước khi đủ mẫu.
- Không thay đổi trọng số 40/25/20/15, EGM shadow 15%, logic dự đoán, UI, website hoặc production. Không gọi điểm xếp hạng là xác suất. Không ghi kết quả 01/01 vào CSV canonical.
- Báo cáo: `research/session-2027-01-01-two-center-null-followup.md`; mã tái lập: `research/session-2027-01-01-two-center-null-followup.js`.

