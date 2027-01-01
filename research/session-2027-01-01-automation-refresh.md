# LotoLab — phiên kiểm tra 100 vòng ngày 01/01/2027

## Trạng thái trung thực

**Phiên này không thực thi được bộ phân tích 100 vòng trên CSV.** Không có checkout/runtime repository để chạy mã nghiên cứu, và trong lần truy xuất này chưa lấy được blob CSV mới từ nguồn dữ liệu gốc để xác minh hash/phiên bản mới. Vì vậy không có kết quả thống kê, p-value, CI, calibration hoặc dự đoán nào được tạo mới. Không ghi vòng nào là hoàn thành chỉ vì đã đọc kế hoạch hay mã nguồn.

Repository đích: `Vodanhhp/Loto`, branch `main`.
Nguyên tắc đã đọc: `MODEL_CORE_PRINCIPLES.md`, blob `ea8496972917e5464173dc21b028e72dd61872a2`.
Nhật ký đã đọc: `research-log.md`, blob `eaa53adf05e587467ec3e544b8b366bace91c195`.
Master ledger đã đọc: `research/session-2026-12-21-100-rounds.md`, blob `0b155da69aa07556acfdbb0efd7e2c54f5ccefae`.
Preregistration đã đọc: `research/cluster-dispersion-plus4-preregistered.md`, blob `8c63853a54dee4ade02e9dc37f801fc4de9fb6e2`.

## Nguồn công khai ngày 01/01/2027

Tìm kiếm lúc khoảng 19:24 giờ Việt Nam cho thấy kết quả ngày 01/01 chưa đồng nhất/đầy đủ:
- [Hệ Thống Xổ Số](https://hethongxoso.com/xsmb-01-01-2027.html), cập nhật hiển thị 18:27, có G1–G7 nhưng giải ĐB còn trống.
- [KQXSMB.vn](https://kqxsmb.vn/xsmb-01-01-2027) cũng hiển thị ĐB và một phần G7 chưa đủ.
- [VietNamNet](https://vietnamnet.vn/ket-qua-xo-so-mien-bac-hom-nay-ngay-1-1-2027-xsmb-thu-sau-2590178.html) có trang cập nhật nhưng phần kết quả trong bản tìm kiếm chưa đủ để đối chiếu.
- [XSSMN](https://xssmn.mobi/ket-qua/mien-bac/2027-01-01) vẫn ghi chưa có kết quả; trang có thể chưa cập nhật.

Do đó **không xác nhận kết quả hoàn chỉnh của kỳ 01/01/2027**, không chấm kết quả và không đưa các số đang hiển thị một phần vào CSV chuẩn. Kết quả 31/12/2026 trong các trang lưu trữ không được nhầm thành kết quả 01/01.

## Sổ 100 vòng — trạng thái phiên này

Quy ước: mỗi vòng dưới đây ghi rõ câu hỏi, dữ liệu/phương pháp dự kiến, trạng thái thực thi. Tất cả đều **BỊ CHẶN — CHƯA CHẠY**; đây không phải kết quả âm tính.

### 01–10 — nguồn, phiên bản, ngày, đầy đủ, trùng/lỗi, đối chiếu
| Vòng | Câu hỏi và dữ liệu/phương pháp | Kết quả / kết luận |
|---:|---|---|
| 01 | Nguồn CSV chính xác có truy xuất được không? | BỊ CHẶN: chưa tải được CSV gốc trong runtime; không xác minh snapshot mới. |
| 02 | Phiên bản/hash/blob và ngày cập nhật? | BỊ CHẶN: thiếu blob CSV mới; không suy ra từ lịch sử. |
| 03 | Số kỳ thực tế? | BỊ CHẶN: chưa đọc CSV; không dùng số kỳ cũ làm số kỳ phiên này. |
| 04 | Ngày đầu/cuối? | BỊ CHẶN: chưa đọc CSV hiện hành. |
| 05 | Schema 28 cột và 26 vị trí? | BỊ CHẶN: chưa kiểm tra file hiện hành. |
| 06 | Giá trị thiếu/sai miền? | BỊ CHẶN: chưa parse dữ liệu. |
| 07 | Ngày trùng? | BỊ CHẶN: chưa kiểm tra khóa ngày. |
| 08 | Khoảng trống lịch? | BỊ CHẶN: chưa lập lịch từ CSV hiện hành. |
| 09 | Đối chiếu kết quả 01/01 với nguồn độc lập? | BỊ CHẶN: các trang tìm kiếm hiện có hiển thị kết quả chưa hoàn chỉnh/không đồng nhất. |
| 10 | Có đủ dữ liệu để chạy các nhóm sau? | BỊ CHẶN: chưa xác minh CSV và môi trường thực thi. |

### 11–20 — baseline tần suất/xác suất nền
| Vòng | Câu hỏi và dữ liệu/phương pháp | Kết quả / kết luận |
|---:|---|---|
| 11 | Top-10 30 kỳ có tái lập? | BỊ CHẶN: thiếu CSV; không tái sử dụng Top-10 lịch sử. |
| 12 | Top-10 60 kỳ? | BỊ CHẶN: thiếu CSV. |
| 13 | Top-10 120 kỳ? | BỊ CHẶN: thiếu CSV. |
| 14 | Top-10 365 kỳ? | BỊ CHẶN: thiếu CSV. |
| 15 | Top-10 730 kỳ? | BỊ CHẶN: thiếu CSV. |
| 16 | Top-10 1.825 kỳ? | BỊ CHẶN: thiếu CSV. |
| 17 | Tần suất toàn lịch sử? | BỊ CHẶN: thiếu CSV. |
| 18 | Tính số lượt vị trí và số kỳ hợp lệ? | BỊ CHẶN: chưa parse CSV. |
| 19 | Độ giao/Jaccard giữa các cửa sổ? | BỊ CHẶN: chưa có các danh sách tái lập. |
| 20 | Phân biệt tần suất thực nghiệm với xác suất hiệu chuẩn? | CHƯA KIỂM ĐỊNH: nguyên tắc vẫn yêu cầu không gọi thứ hạng là xác suất; cần dữ liệu để đo calibration. |

### 21–30 — hai tâm, độ bền và ghép nhãn
| Vòng | Câu hỏi và dữ liệu/phương pháp | Kết quả / kết luận |
|---:|---|---|
| 21 | Fit hai cung tròn SSE trên mỗi kỳ? | BỊ CHẶN: chưa chạy mã cluster trên CSV. |
| 22 | Tâm vòng tròn từng cụm? | BỊ CHẶN: thiếu đầu ra fit. |
| 23 | Độ bền tâm theo cửa sổ? | BỊ CHẶN: thiếu chuỗi tâm. |
| 24 | Ghép nhãn hai tâm tối thiểu qua thời gian? | BỊ CHẶN: chưa chạy assignment. |
| 25 | So sánh nhãn theo rộng/hẹp? | BỊ CHẶN: chưa có đặc trưng cụm. |
| 26 | Độ nhạy theo điểm khởi tạo/đường cắt? | BỊ CHẶN: chưa chạy kiểm tra độ nhạy. |
| 27 | Tâm có ổn định qua các cửa sổ? | BỊ CHẶN: chưa có chuỗi kết quả. |
| 28 | Có cụm suy biến/kích thước quá nhỏ? | BỊ CHẶN: chưa kiểm tra từng kỳ. |
| 29 | So sánh tâm mean/medoid/density? | BỊ CHẶN: chưa chạy các estimator. |
| 30 | Kết luận hai tâm có vượt cấu trúc do tối ưu hóa? | BỊ CHẶN: chưa có null đối chứng. |

### 31–40 — chuyển động, tương quan, độ trễ
| Vòng | Câu hỏi và dữ liệu/phương pháp | Kết quả / kết luận |
|---:|---|---|
| 31 | Dịch chuyển có dấu của tâm 1? | BỊ CHẶN: chưa có chuỗi tâm đã ghép nhãn. |
| 32 | Dịch chuyển có dấu của tâm 2? | BỊ CHẶN: chưa có chuỗi tâm. |
| 33 | Tương quan vận tốc hai tâm? | BỊ CHẶN: chưa tính vận tốc. |
| 34 | Tâm dẫn trước/tâm theo sau? | BỊ CHẶN: chưa chạy cross-correlation. |
| 35 | Độ trễ +1 đến +k? | BỊ CHẶN: chưa chạy lag profile. |
| 36 | Độ bền hướng dịch chuyển? | BỊ CHẶN: chưa có chuỗi hướng. |
| 37 | Quan hệ với thay đổi khoảng cách hai tâm? | BỊ CHẶN: thiếu chuỗi S. |
| 38 | Quan hệ với bán kính cụm? | BỊ CHẶN: thiếu chuỗi R. |
| 39 | Có khác biệt theo chân trời? | BỊ CHẶN: chưa ước lượng nhiều chân trời. |
| 40 | Có thể tách chuyển động khỏi hồi quy về trung bình? | BỊ CHẶN: chưa có đối chứng thời gian. |

### 41–50 — hội tụ/phân kỳ, ngưỡng, độ nhạy
| Vòng | Câu hỏi và dữ liệu/phương pháp | Kết quả / kết luận |
|---:|---|---|
| 41 | Phân phối khoảng cách hai tâm S? | BỊ CHẶN: chưa tạo S. |
| 42 | Phân phối biến thiên ΔS? | BỊ CHẶN: chưa có S theo thời gian. |
| 43 | Phân phối bán kính tổng hợp R? | BỊ CHẶN: chưa có R. |
| 44 | Ngưỡng hội tụ/phân kỳ theo train-only? | BỊ CHẶN: chưa tái lập ngưỡng. |
| 45 | Độ nhạy ngưỡng Q10/Q25/Q75/Q90? | BỊ CHẶN: chưa chạy sensitivity. |
| 46 | Kiểm tra chân trời +1/+3/+5? | BỊ CHẶN: chưa chạy horizon outcomes. |
| 47 | Kiểm tra +7/+10/+15? | BỊ CHẶN: chưa chạy horizon outcomes. |
| 48 | Đối chiếu các cửa sổ huấn luyện? | BỊ CHẶN: chưa có chuỗi đặc trưng. |
| 49 | Kiểm tra rò rỉ khi chọn ngưỡng? | BỊ CHẶN: chưa thực thi pipeline train/holdout. |
| 50 | Kết luận hội tụ có lợi thế dự báo? | BỊ CHẶN: không có kết quả kiểm định. |

### 51–60 — bán kính, hình dạng, cân bằng, turnover
| Vòng | Câu hỏi và dữ liệu/phương pháp | Kết quả / kết luận |
|---:|---|---|
| 51 | Bán kính cụm hẹp/rộng? | BỊ CHẶN: chưa chạy cluster geometry. |
| 52 | Độ lệch bán kính? | BỊ CHẶN: thiếu radius series. |
| 53 | Mất cân bằng kích thước cụm? | BỊ CHẶN: thiếu membership. |
| 54 | Mất cân bằng bán kính? | BỊ CHẶN: thiếu radius series. |
| 55 | Turnover thành viên? | BỊ CHẶN: chưa có membership theo kỳ. |
| 56 | Jaccard thành viên liên tiếp? | BỊ CHẶN: thiếu tập thành viên. |
| 57 | Turnover có vượt null? | BỊ CHẶN: chưa tạo null. |
| 58 | Độ nhạy đường cắt vòng? | BỊ CHẶN: chưa chạy perturbation. |
| 59 | Hình dạng cụm theo cửa sổ? | BỊ CHẶN: chưa có đặc trưng. |
| 60 | Tóm tắt hình học cụm? | BỊ CHẶN: không có kết quả mới. |

### 61–70 — chuyển cụm, giữ cụm, quay lại, tái xuất hiện
| Vòng | Câu hỏi và dữ liệu/phương pháp | Kết quả / kết luận |
|---:|---|---|
| 61 | Tỷ lệ đổi cụm theo số? | BỊ CHẶN: chưa chạy membership switch. |
| 62 | Kiểm tra tautology theo định nghĩa ledger? | N/A theo định nghĩa lịch sử; không tính là phép thử mới. |
| 63 | Độ bền sau chuyển +2? | BỊ CHẶN: chưa chạy lại. |
| 64 | Độ bền sau chuyển +3? | BỊ CHẶN: chưa chạy lại. |
| 65 | Quay lại cụm cũ? | BỊ CHẶN: chưa định lượng. |
| 66 | Thời gian tái xuất hiện? | BỊ CHẶN: chưa tính survival/return. |
| 67 | Khác biệt theo số? | BỊ CHẶN: chưa đủ dữ liệu mới. |
| 68 | Khác biệt theo cụm hẹp/rộng? | BỊ CHẶN: chưa có membership. |
| 69 | So sánh giai đoạn holdout? | BỊ CHẶN: chưa chạy holdout. |
| 70 | Chuyển cụm có vượt null theo block? | BỊ CHẶN: chưa chạy block null. |

### 71–80 — phân tầng giải/vị trí/ngày
| Vòng | Câu hỏi và dữ liệu/phương pháp | Kết quả / kết luận |
|---:|---|---|
| 71 | Tần suất theo giải G1–G7? | BỊ CHẶN: chưa parse vị trí từ CSV. |
| 72 | So sánh G1/G2? | BỊ CHẶN: thiếu dữ liệu vị trí. |
| 73 | So sánh G3/G4? | BỊ CHẶN: thiếu dữ liệu vị trí. |
| 74 | So sánh G5/G6/G7? | BỊ CHẶN: thiếu dữ liệu vị trí. |
| 75 | Cỡ mẫu từng tầng? | BỊ CHẶN: chưa lập bảng mẫu. |
| 76 | Tương tác số × vị trí? | BỊ CHẶN: chưa có bảng chéo. |
| 77 | Phân tầng weekday? | BỊ CHẶN: chưa tính lại trên CSV hiện hành. |
| 78 | Kiểm tra khác biệt weekday? | BỊ CHẶN: chưa kiểm định. |
| 79 | Chỉ giữ tầng đủ cỡ mẫu? | BỊ CHẶN: chưa có cỡ mẫu phiên này. |
| 80 | Điều chỉnh đa kiểm định phân tầng? | BỊ CHẶN: chưa có tập p-value hợp lệ. |

### 81–90 — IID/null, circular shift, block permutation/bootstrap, đa kiểm định
| Vòng | Câu hỏi và dữ liệu/phương pháp | Kết quả / kết luận |
|---:|---|---|
| 81 | IID null cho thống kê baseline? | BỊ CHẶN: chưa chạy mô phỏng. |
| 82 | Null giữ cấu trúc trong ngày? | BỊ CHẶN: chưa chạy mô phỏng. |
| 83 | Circular shift chuỗi thời gian? | BỊ CHẶN: chưa chạy. |
| 84 | Block permutation theo khối ngày? | BỊ CHẶN: chưa chạy. |
| 85 | Moving-block bootstrap cho thống kê cụm? | BỊ CHẶN: chưa chạy. |
| 86 | Null end-to-end có chạy lại bước chọn sự kiện? | BỊ CHẶN: chưa có pipeline. |
| 87 | So sánh thống kê quan sát với null? | BỊ CHẶN: chưa có phân phối null. |
| 88 | Hiệu chỉnh Holm? | BỊ CHẶN: chưa có p-value hợp lệ. |
| 89 | Hiệu chỉnh max-T/FWER? | BỊ CHẶN: chưa chạy family-wise null. |
| 90 | Kết luận vượt ngẫu nhiên? | BỊ CHẶN: không có đối chứng mới. |

### 91–100 — walk-forward, holdout, calibration, baseline, tổng hợp
| Vòng | Câu hỏi và dữ liệu/phương pháp | Kết quả / kết luận |
|---:|---|---|
| 91 | Walk-forward Top-10 30 kỳ? | BỊ CHẶN: chưa chạy lại trên snapshot mới. |
| 92 | Walk-forward 60/120 kỳ? | BỊ CHẶN: chưa chạy. |
| 93 | Walk-forward 365/730/1825? | BỊ CHẶN: chưa chạy. |
| 94 | So sánh EGM hiện hành? | BỊ CHẶN: chưa chạy mã EGM. |
| 95 | Holdout theo thời gian? | BỊ CHẶN: chưa chạy. |
| 96 | Brier score/log loss? | BỊ CHẶN: chưa có dự báo xác suất đã hiệu chuẩn. |
| 97 | Calibration curve/reliability? | BỊ CHẶN: chưa có forecast probabilities. |
| 98 | So sánh baseline và mô hình mở rộng? | BỊ CHẶN: chưa chạy paired holdout. |
| 99 | Tổng hợp bằng chứng/đa kiểm định? | BỊ CHẶN: thiếu kết quả các nhóm. |
| 100 | Có đủ điều kiện phát hành dự đoán thử nghiệm? | BỊ CHẶN: không có dữ liệu mới đã xác minh và không có holdout mới; không phát hành bộ số. |

## Quyết định

- Không thay đổi trọng số 40/25/20/15, EGM shadow 15%, thuật toán hai tâm, UI, website hoặc production.
- Không cập nhật CSV chuẩn bằng bảng kết quả 01/01 chưa hoàn chỉnh.
- Không tạo bộ số thử nghiệm cho kỳ tiếp theo từ dữ liệu cũ trong phiên này.
- Master ledger lịch sử không được tăng tally. Trạng thái lịch sử 85 đánh giá, 14 bị chặn, 1 N/A vẫn giữ nguyên; phiên hiện tại có 0/100 vòng thực thi mới.
- Cần runtime có checkout hoặc tải được CSV gốc, xác minh blob SHA/ngày cuối, rồi chạy script thực tế và lưu stdout/stderr trước khi có thể ghi nhận kết quả định lượng.
