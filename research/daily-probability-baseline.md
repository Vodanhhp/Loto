# Đặc tả mục ước tính xác suất nền theo ngày

**Ngày:** 11/12/2026  
**Trạng thái:** Được đưa vào trang Dự đoán chính theo phương án 1; bảng tham khảo độc lập, chưa phải mô hình xác suất được hiệu chuẩn/xác nhận.

## Mục tiêu

Bổ sung bảng top 10 số có xác suất nền ước tính cao nhất cho kỳ XSMB kế tiếp. Mục này tách biệt với mô hình xếp hạng tổng hợp đang có; không thay đổi trọng số, số lượng ứng viên, snapshot dự đoán hằng ngày hoặc quy tắc hiện hữu.

## Định nghĩa outcome

- Mỗi kỳ là một quan sát.
- Với từng số 00–99, outcome bằng 1 nếu số xuất hiện ít nhất một lần trong 27 kết quả hai số cuối (Đặc biệt + G1–G7) của kỳ đó; nếu không thì bằng 0.
- Một số xuất hiện nhiều lần trong cùng kỳ vẫn chỉ được tính một hit.
- Dùng tối đa 365 kỳ hoàn tất gần nhất, tính từ kỳ mới nhất có trong dữ liệu.

## Ước tính đang hiển thị

Gọi n là số kỳ trong cửa sổ, h_j là số kỳ có hit của số j, và p_pool là tổng hit của 100 số chia cho 100n. Dùng prior co rút có strength cố định 30 kỳ:

`p_j = (h_j + 30 × p_pool) / (n + 30)`

Sắp xếp giảm dần theo p_j; nếu bằng nhau, ưu tiên hit count cao hơn rồi số nhỏ hơn. Giao diện hiển thị top 10, xác suất làm tròn 2 chữ số, hit count và tỷ lệ quan sát.

## Cách diễn giải và giới hạn

- Đây là ước tính Bayes co rút theo tần suất biên gần đây, không phải xác suất đã hiệu chuẩn qua kiểm định dự báo.
- Prior strength 30 là lựa chọn làm trơn ban đầu, chưa được tối ưu trên dữ liệu ngoài mẫu.
- Các kỳ xổ số có thể không độc lập hoàn toàn; cửa sổ 365 kỳ không chứng minh tính ổn định tương lai.
- Thứ hạng nhỏ khác biệt không có nghĩa là số đó có lợi thế thực sự.
- Không dùng tín hiệu co/giãn cụm +4 hoặc các nghiên cứu chưa xác nhận để điều chỉnh xác suất.
- Không thay thế hay ghi đè mô hình tổng hợp, bộ số snapshot đã lưu hoặc bất kỳ trọng số nào.

## Kiểm định bắt buộc trước khi gọi là xác suất dự báo đáng tin cậy

1. Rolling-origin backtest theo thời gian: tại mỗi ngày dự báo, chỉ dùng dữ liệu đã có trước ngày đó.
2. So sánh tối thiểu với baseline xác suất cố định toàn cục, tần suất rolling 365 kỳ không co rút và mô hình hiện hành.
3. Đánh giá Brier score, log loss, calibration/reliability bins và coverage top-5/top-10.
4. Dùng paired moving-block bootstrap theo ngày để tính bất định và tránh coi các ngày liền nhau là độc lập.
5. Khóa trước cửa sổ, prior strength, outcome, metrics và giai đoạn holdout cuối cùng; không chọn cấu hình theo holdout.
6. Chỉ nâng cấp thành xác suất dự báo chính thức nếu cải thiện ngoài mẫu có ý nghĩa thực tế, ổn định và hiệu chuẩn tốt hơn baseline.

## Quyết định

Đã đưa bảng “Top 10 xác suất nền tham khảo cho kỳ kế tiếp” vào trang Dự đoán chính (menu hiển thị “Dự đoán”). Bảng tham khảo độc lập; không ảnh hưởng mô hình dự đoán tổng hợp, không ghi đè snapshot và không thay đổi trọng số/ứng viên. Chưa công bố đây là lợi thế dự báo hay xác suất đã hiệu chuẩn.


## Mở rộng 3 cửa sổ dữ liệu (11/12/2026)

Bảng trên trang Dự đoán có bộ chọn:
- Toàn bộ lịch sử: dùng tất cả bản ghi trong `draws` tại thời điểm tải; không hard-code 7.326 vì số kỳ có thể tăng hoặc khác theo nguồn dữ liệu.
- 365 kỳ gần nhất.
- 30 kỳ gần nhất.

Mặc định là toàn bộ lịch sử. Cả ba cửa sổ dùng chung định nghĩa hit và công thức Bayes co rút strength 30 kỳ đã nêu ở trên. Giao diện luôn ghi số kỳ thực tế và khoảng ngày. Tỷ lệ quan sát thô được hiển thị bên cạnh ước tính Bayes. Không được diễn giải ba cửa sổ như ba xác suất đã hiệu chuẩn hoặc khẳng định lợi thế dự báo; cần rolling-origin backtest trước khi nâng cấp.
