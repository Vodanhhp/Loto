# NGUYÊN TẮC CỐT LÕI CỦA MÔ HÌNH DỰ ĐOÁN LOTOLAB

**Trạng thái: Nguyên tắc nền tảng, áp dụng cho mọi nghiên cứu và mọi lần cập nhật mô hình.**  
**Ngày ghi nhận: 06/12/2026**

## 1. Mục tiêu

Mô hình dự đoán con số của LotoLab phải tổng hợp tất cả kiến thức và kết quả nghiên cứu đã được kiểm định. Không xây dựng dự đoán dựa trên một thử nghiệm đơn lẻ, cảm tính, hoặc một quy luật chưa được xác nhận.

Mỗi nghiên cứu mới có thể ảnh hưởng đến mô hình dự đoán, nhưng chỉ được đưa vào sau khi đánh giá chất lượng bằng chứng và khả năng cải thiện hiệu quả dự đoán thực tế.

## 2. Quy trình tiếp nhận nghiên cứu mới

1. Thực hiện nghiên cứu với định nghĩa, dữ liệu và phương pháp có thể tái lập.
2. Kiểm tra trên dữ liệu ngoài mẫu/holdout, đối chứng ngẫu nhiên phù hợp và kiểm định độ ổn định.
3. Đánh giá cỡ mẫu, khoảng tin cậy, độ lớn hiệu ứng, nguy cơ rò rỉ dữ liệu, overfitting và đa kiểm định.
4. Phân loại bằng chứng:
   - **Mạnh, được xác nhận độc lập:** có thể được đưa vào mô hình và hiệu chỉnh trọng số.
   - **Có tín hiệu nhưng chưa chắc chắn:** chỉ đưa vào thử nghiệm với trọng số thấp hoặc chế độ shadow; chưa được coi là quy tắc chính thức.
   - **Không tốt hơn đối chứng:** không dùng làm tín hiệu dự đoán.
   - **Bị kiểm định bác bỏ hoặc không tái lập:** loại bỏ hoặc hạ cấp tín hiệu, ghi rõ lý do.
5. Nếu cập nhật mô hình, phải đánh giá lại trên cùng bộ kiểm thử chuẩn và so sánh với phiên bản trước.
6. Lưu lại phiên bản mô hình, thay đổi trọng số/quy tắc, nghiên cứu làm căn cứ và kết quả trước–sau.

## 3. Các nhóm nghiên cứu cần được tổng hợp

Mô hình cần xem xét tổng thể các kết quả phù hợp đã nghiên cứu, bao gồm nhưng không giới hạn:
- Phân cụm 00–99, hình dạng cụm và tâm cụm.
- Dịch chuyển tâm, hội tụ, phân kỳ và độ trễ.
- Chuyển cụm, giữ cụm, quay lại cụm cũ và thời gian tái xuất hiện.
- Khác biệt theo nhóm giải/vị trí G1–G7.
- Các kiểm định đối chứng, ngẫu nhiên, holdout theo thời gian và kiểm định độ ổn định.

Không mặc định mọi nhóm nghiên cứu đều có ích. Chỉ giữ tín hiệu có đóng góp đo lường được.

## 4. Kỷ luật dự đoán

- Điểm số, thứ hạng hoặc màu sắc trên giao diện phải được diễn giải đúng bản chất; không gọi là xác suất thực tế nếu chưa hiệu chuẩn và kiểm chứng.
- Không biến tương quan hoặc khác biệt có điều kiện thành khẳng định rằng một số sẽ xuất hiện.
- Không tăng trọng số chỉ vì kết quả đẹp trên dữ liệu lịch sử.
- Phải tính đến đa kiểm định, phụ thuộc giữa các quan sát và nguy cơ chọn lọc mẫu.
- Ưu tiên hiệu quả ngoài mẫu, tính ổn định và khả năng tái lập hơn độ khớp quá khứ.

## 5. Quản lý phiên bản mô hình

Mỗi lần thay đổi cần lưu:
- Mã phiên bản và ngày cập nhật.
- Danh sách nghiên cứu được thêm, giữ nguyên, giảm trọng số hoặc loại bỏ.
- Trọng số/quy tắc trước và sau thay đổi.
- Kết quả kiểm thử ngoài mẫu trước và sau thay đổi.
- Lý do chấp nhận hoặc từ chối thay đổi.

Không được âm thầm thay đổi logic dự đoán. Mọi cập nhật nghiên cứu có tác động đến mô hình phải được phản ánh trong tài liệu và nhật ký nghiên cứu; nếu giao diện dự đoán thay đổi thì phải cập nhật website và kiểm tra triển khai.

## 6. Tiêu chuẩn thành công

Mục tiêu không phải tìm càng nhiều quy luật càng tốt. Mục tiêu là xây dựng một mô hình tổng hợp có thể cải thiện dự đoán thực tế một cách có thể đo lường, ổn định và vượt đối chứng phù hợp. Nếu nghiên cứu mới không chứng minh được lợi ích, mô hình không bắt buộc phải thay đổi.

**Đây là nguyên tắc cốt lõi do chủ dự án xác lập và phải được tuân thủ trong mọi công việc nghiên cứu, phát triển thuật toán và cập nhật giao diện dự đoán LotoLab.**
