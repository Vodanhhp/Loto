# Nghiên cứu hội tụ – phân kỳ: động học khoảng cách hai tâm

**Ngày khóa giao thức:** 12/12/2026  
**Trạng thái:** giao thức nghiên cứu; chưa có kết quả thực nghiệm mới; không tích hợp vào dự đoán.

## Câu hỏi

Khi khoảng cách vòng tròn giữa hai tâm cụm giảm (hội tụ) hoặc tăng (phân kỳ), chuyển động đó có tiếp diễn ở các kỳ sau hay chủ yếu là hồi quy về trung bình do cách chọn trạng thái cực trị?

## Định nghĩa cố định

- Dữ liệu mỗi kỳ: 26 số hai chữ số G1–G7; giải Đặc biệt loại khỏi thí nghiệm này để nhất quán với các nghiên cứu cụm trước.
- Hai cụm: chia 26 số thành hai đoạn liên tiếp trên vòng 00–99, tối thiểu hóa SSE; mỗi cụm ít nhất 2 phần tử.
- Tâm cụm là trung bình số học sau khi mở vòng tại đường cắt tối ưu, quy về [0,100).
- Khoảng cách tâm: `S_t = min(|c1-c2|, 100-|c1-c2|)`.
- Ghép nhãn cụm giữa các kỳ bằng hoán vị hai nhãn có tổng khoảng cách vòng tròn nhỏ nhất. Không theo dõi nhãn “cụm 1/2” cố định theo thứ tự.
- Tín hiệu vận động dùng thay đổi 3 kỳ: `dS3_t = S_t - S_(t-3)`. dS3 âm là hội tụ; dS3 dương là phân kỳ.
- Ngưỡng Q25/Q75 của dS3 chỉ được ước lượng trên giai đoạn huấn luyện trước 2023-01-01, sau đó đóng băng. Nhóm hội tụ: dS3 ≤ Q25; nhóm phân kỳ: dS3 ≥ Q75; vùng giữa không phân loại.

## Các outcome (không thay đổi sau khi xem holdout)

1. **Động học chính:** thay đổi khoảng cách trong 1, 3 và 5 kỳ kế tiếp, lần lượt `S_(t+h)-S_t`, h=1,3,5. Báo cáo trung bình, trung vị và phân phối; không chọn riêng chân trời có kết quả đẹp.
2. **Độ bền trạng thái:** tỷ lệ dấu của thay đổi S tiếp tục cùng hướng ở h=1..5.
3. **Kết quả xổ số phụ:** với từng số thuộc cụm tại kỳ t, hit=1 nếu số xuất hiện ít nhất một lần trong 26 số G1–G7 của kỳ t+1. Báo cáo chênh lệch hội tụ/phân kỳ, điều chỉnh nền theo từng số bằng trung bình đều trên các số có tối thiểu 10 quan sát mỗi nhóm. Đây là outcome phụ, không dùng để chọn kết luận chính.

## Đối chứng và kiểm soát sai lệch

- Chia theo thời gian: huấn luyện trước 2023-01-01; holdout 2023-01-01 trở đi. Nếu phát triển thêm phiên bản, phải dùng giai đoạn prospective mới.
- So sánh hội tụ/phân kỳ ở các kỳ có S_t tương đương (matching theo decile S_t xác định từ training), tránh nhầm hiệu ứng mức khoảng cách ban đầu với hướng vận động.
- Phân tích độ nhạy theo cửa sổ thay đổi 1 và 5 kỳ chỉ là phụ; không chọn cửa sổ tốt nhất để tuyên bố xác nhận.
- Bootstrap theo block thời gian 30 kỳ, 5.000 lần, seed cố định; báo cáo CI 95%. Mỗi lần bootstrap phải lấy nguyên block ngày/kỳ để giữ phụ thuộc cục bộ.
- Null mô phỏng phải chạy lại toàn bộ quy trình phân cụm, ghép tâm, tạo tín hiệu, chọn sự kiện và tính outcome; không chỉ hoán vị nhãn ở bước cuối.
- Đối chứng null tối thiểu: (A) độc lập đồng đều 00–99; (B) bảo toàn tần suất biên từng số; (C) bảo toàn phụ thuộc ngắn hạn bằng block-resampling các vector kỳ. Ghi rõ giới hạn của từng null; không gọi null A là kiểm định xác nhận.
- Điều chỉnh đa kiểm định cho các outcome/horizon phụ bằng Holm. Outcome động học chính ở h=1 là giả thuyết chính; h=3,5 và xổ số là phụ.
- Báo cáo cả số sự kiện, số ngày, hiệu ứng tuyệt đối, CI và kết quả theo năm; không chỉ báo p-value.

## Quy tắc diễn giải / cổng tích hợp

- Nếu hội tụ thường đi sau bởi tăng S, phải so sánh với nhóm S_t tương đương và null; không diễn giải đơn thuần là “chu kỳ”.
- Nếu tín hiệu chỉ xuất hiện ở nhóm cực trị hoặc mất sau matching/block bootstrap, kết luận hồi quy về trung bình / chưa có bằng chứng động học.
- Nếu động học S được xác nhận nhưng outcome xổ số không cải thiện, chỉ dùng làm mô tả trạng thái cụm, không đưa vào dự đoán số.
- Chỉ xem xét shadow mode nếu outcome xổ số phụ lặp lại trong một giai đoạn prospective được khóa trước, cải thiện so với baseline và không phụ thuộc vài số/khoảng thời gian. Không tự động thay đổi trọng số hiện hành.
- Không dùng kết quả holdout để thay ngưỡng, cửa sổ, số ứng viên hoặc trọng số mô hình.

## Giới hạn

Phân cụm tối ưu luôn tạo hai cụm, vì vậy hình thái hội tụ/phân kỳ có thể phát sinh từ thuật toán. Hai tâm cũng có thể nhảy do thay đổi đường cắt hoặc thành viên cụm. Cần báo cáo turnover thành viên và độ ổn định ghép tâm như chẩn đoán, không loại quan sát sau khi xem outcome. Đây là nghiên cứu thống kê về chuỗi kết quả xổ số; không chứng minh khả năng dự đoán hay đảm bảo lợi nhuận.
