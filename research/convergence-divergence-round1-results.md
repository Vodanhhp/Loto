# Kết quả vòng 1 — động học hội tụ / phân kỳ

**Ngày chạy:** 12/12/2026  
**Trạng thái:** khám phá trên holdout lịch sử; chưa phải xác nhận độc lập, không tích hợp vào dự đoán.

## Dữ liệu và tái lập

- Nguồn: `khiemdoan/vietnam-lottery-xsmb-analysis/data/xsmb-2-digits.csv`.
- Blob SHA: `3456911ab4fbb6482e2531aa82140228819cb46b`.
- 7.641 kỳ hợp lệ, 01/10/2005–11/12/2026; 26 kết quả G1–G7 mỗi kỳ; loại giải Đặc biệt.
- Phân cụm hai đoạn tròn liên tiếp bằng exhaustive cut/split tối thiểu SSE; mỗi cụm tối thiểu 2 số. Khoảng cách S giữa hai tâm là khoảng cách vòng tròn ngắn nhất.
- Tín hiệu dS3 = S(t) − S(t−3). Ngưỡng huấn luyện trước 2023-01-01: Q25 = −2.9569264; Q75 = +2.9494048.
- Holdout 2023-01-01 trở đi: 1.420 mốc đủ +5 kỳ. Có 369 mốc hội tụ, 362 mốc phân kỳ, 689 trung tính.

## Kết quả động học chính ở +1

| Nhóm | n | S ban đầu TB | dS3 TB | ΔS(+1) TB | Tỷ lệ tiếp diễn cùng hướng |
|---|---:|---:|---:|---:|---:|
| Hội tụ | 369 | 41.53 | −5.95 | +4.01 | 18.16% |
| Phân kỳ | 362 | 47.62 | +6.11 | −2.07 | 33.98% |
| Trung tính | 689 | 46.33 | −0.02 | −1.04 | Không áp dụng |

Đối chiếu hội tụ trừ phân kỳ về ΔS(+1): **+6.0717 đơn vị**, moving-block bootstrap theo ngày, block 30 kỳ, 2.000 lần, seed 20261212: **CI 95% [+5.4567, +6.7060]**.

Ở +3, ΔS trung bình: hội tụ +4.15; phân kỳ −2.23. Ở +5: hội tụ +3.76; phân kỳ −2.22. Hướng biến động sau các trạng thái cực trị phần lớn đảo chiều, phù hợp với hồi quy về trung bình hơn là đà tiếp diễn.

## Kiểm tra nhiễu do mức S ban đầu

S ban đầu của nhóm hội tụ thấp hơn nhóm phân kỳ 6.09 đơn vị. Phân tầng thô theo decile S huấn luyện chỉ có vùng chồng lấp đủ hai nhóm ở một phần các decile; số lượng phân kỳ rất ít ở các decile thấp và không có hội tụ ở các decile cao. Vì vậy phép matching/điều chỉnh hiện tại không đủ cân bằng hai nhóm và không được dùng để khẳng định hiệu ứng độc lập với S ban đầu.

## Diễn giải

- Dữ liệu holdout cho thấy các thay đổi S cực trị có xu hướng đảo chiều ở kỳ kế tiếp; tín hiệu hội tụ mạnh đặc biệt thường chuyển sang tăng khoảng cách.
- Tuy nhiên, nhóm hội tụ bắt đầu với S thấp hơn đáng kể nhóm phân kỳ. Chọn các cực trị của dS3 có thể tự tạo hồi quy về trung bình; các quan sát cũng chồng lấp theo thời gian.
- CI bootstrap mô tả độ bất định của chênh lệch trong mẫu holdout theo block, **không loại bỏ selection bias, confounding do S ban đầu, hay ảnh hưởng của thuật toán phân cụm**.
- Chưa chạy null bảo toàn tần suất biên và phụ thuộc chuỗi; đây là bước bắt buộc tiếp theo.
- Không có bằng chứng từ vòng này cho thấy hội tụ/phân kỳ giúp dự đoán số xổ số. Không dùng kết quả để thay đổi trọng số, ứng viên hoặc xác suất trên website.

## Kết luận vòng 1

**Chưa xác nhận tín hiệu dự báo.** Mẫu hình hiện thấy chủ yếu phù hợp với hồi quy về trung bình sau khi chọn biến động cực trị. Tiếp tục nghiên cứu bằng null mô phỏng và matching/điều chỉnh S ban đầu chặt hơn; giữ nguyên mô hình dự đoán chính.
