# DESIGN SYSTEM STANDARD — LotoLab / Nocturne Aurum

> **Mục đích:** Ghi lại ngôn ngữ thiết kế đã được tinh chỉnh trong LotoLab để tái sử dụng làm chuẩn giao diện cho các dự án web/app khác. Đây là tài liệu tham chiếu về thẩm mỹ và bố cục, không phải yêu cầu sao chép nguyên xi cấu trúc hay chức năng LotoLab.
>
> **Nguồn tham chiếu trong repository:** `lotolab-nocturne.css` (ghi chú phiên bản 17/12/2026), `lotolab-luxury.css` (lớp giao diện trước đó), và `index.html` (DOM/chức năng thực tế). Khi áp dụng cho dự án mới, ưu tiên tinh thần và token trong tài liệu này; chỉ lấy CSS trực tiếp khi cấu trúc HTML tương thích.

## 1. Tên phong cách và định hướng

**Tên chuẩn:** Nocturne Aurum — Dark Luxury / Champagne Gold / Emerald-Aqua Accent.

- Giao diện tối cao cấp, hiện đại, điềm tĩnh; không quá rực hoặc quá nhiều màu.
- Nền than chì pha xanh đêm và ánh tím rất nhẹ; điểm nhấn vàng champagne.
- Màu aqua/ngọc bích chỉ làm màu phụ để tạo tương phản và trạng thái.
- Thẻ kính mờ (glassmorphism) có chiều sâu, viền mảnh, ánh sáng tinh tế.
- Typography kết hợp sans-serif dễ đọc với serif sang trọng cho tiêu đề và số liệu lớn.
- Ưu tiên cảm giác gọn, rõ cấp bậc, có khoảng thở; không nhồi quá nhiều nội dung vào một màn hình.

## 2. Bảng màu chuẩn

Dùng các token sau làm nguồn màu thống nhất. Không tự ý thêm xanh dương sáng, xanh lá neon hoặc nhiều màu nhấn cạnh tranh.

| Vai trò | Token / màu | Cách dùng |
|---|---|---|
| Nền chính | `#070811` | Nền tổng thể, nền đêm than chì |
| Nền phụ | `#0B0D1A` | Vùng sâu, thanh đầu, lớp nền phụ |
| Nền chuyển sắc | `#080913` | Kết thúc gradient nền |
| Chữ chính | `#F4EFE4` | Nội dung chính, màu ngà ấm |
| Chữ tiêu đề | `#FBF6EA` | Heading nổi bật |
| Chữ phụ | `#9B9DB4` | Mô tả, chú thích, metadata |
| Vàng champagne | `#EFD194` | Accent chính, tiêu đề nhấn, focus |
| Vàng trung | `#C9994D` | Gradient nút, số liệu, viền nhấn |
| Vàng sâu | `#8F6A2E` | Chiều sâu gradient vàng |
| Aqua/ngọc bích | `#6FE6CF` | Accent phụ, trạng thái tích cực |
| Aqua đậm | `#2FB6A3` | Biểu đồ hoặc trạng thái phụ |
| Viền trung tính | `rgba(255,255,255,.08)` | Viền card, sidebar |
| Viền vàng | `rgba(239,209,148,.26)` | Viền nhấn, đường phân cách |

### Nguyên tắc phân bổ màu

- 80–90% diện tích là các sắc độ tối; vàng champagne là điểm nhấn, không phải màu nền phủ rộng.
- Aqua/ngọc bích chỉ chiếm tỷ lệ nhỏ; không dùng đồng thời nhiều accent có độ bão hòa cao.
- Tránh dùng màu nhấn cho toàn bộ văn bản. Nội dung dài luôn dùng màu chữ chính hoặc chữ phụ.
- Trạng thái cảnh báo/lỗi có thể dùng đỏ đất dịu, nhưng chỉ trong đúng ngữ cảnh.
- Dùng gradient vàng có tiết chế cho CTA chính, mục menu đang chọn và số liệu quan trọng.

## 3. Typography — hệ chữ

**Font sans chính:** Be Vietnam Pro  
**Font serif tiêu đề:** Playfair Display  
**Fallback:** Inter, system-ui, Segoe UI, Roboto, Arial; serif fallback Georgia, Times New Roman.

- Be Vietnam Pro cho nội dung, menu, nút, biểu mẫu, bảng và mô tả tiếng Việt.
- Playfair Display cho tiêu đề trang, tiêu đề section, thương hiệu và số liệu lớn cần nhấn.
- Nội dung thường: 13–14px trên desktop; không giảm quá nhỏ trên mobile.
- Menu desktop: khoảng 13.5px, weight 500; mục đang chọn weight 700.
- Heading section: khoảng 22px, serif, weight 700.
- Heading trang: khoảng 30px, serif, weight 700.
- Mô tả section: khoảng 12px, line-height 1.55.
- Nội dung đoạn: line-height khoảng 1.65–1.7.
- Số liệu lớn: khoảng 38px, serif, weight 700; dùng tabular numerals khi là số đếm/thống kê.
- Nhãn nhỏ: 9.5–11px, letter-spacing vừa phải; không dùng chữ hoa cho mọi nội dung.

**Lưu ý tải font:** Nếu dùng Google Fonts, tải Be Vietnam Pro (400, 500, 600, 700, 800) và Playfair Display (ưu tiên 600, 700). Có fallback hệ thống để giao diện vẫn ổn khi mất mạng.

## 4. Bố cục tổng thể

### Desktop / màn hình rộng

- Khung nội dung tối đa khoảng 1,460px, căn giữa.
- Bố cục hai cột: sidebar khoảng 268px và vùng nội dung linh hoạt.
- Khoảng cách giữa hai cột khoảng 24px; padding ngoài khoảng 22px.
- Sidebar sticky, bo góc lớn, nền kính tối, có thể cuộn độc lập nếu menu dài.
- Topbar dạng panel kính mờ, sticky, đặt phía trên vùng nội dung.
- Lưới KPI mặc định 4 cột; các vùng nội dung có thể dùng tỷ lệ hai cột khoảng 1.45:1.

### Tablet / mobile

- Không ép bố cục desktop thu nhỏ nguyên trạng.
- Chuyển sang một cột khi không đủ chiều rộng; KPI có thể chuyển 2 cột.
- Menu phải dễ truy cập, không che nội dung hoặc làm trang bị co hẹp bất thường.
- Nếu dùng drawer: nút mở/đóng rõ ràng, lớp phủ nền, đóng sau khi chọn mục hoặc chạm ra ngoài; khóa cuộn nền khi cần.
- Bảo đảm mọi mục menu đều cuộn tới được, không bị cắt ở cuối màn hình.
- Tránh menu quá cao, khoảng cách dọc quá lớn hoặc chữ quá nhỏ.
- Kiểm tra riêng chiều rộng 320–390px, 700px, 900px và desktop lớn.

## 5. Sidebar và điều hướng

- Sidebar nền gradient than chì/tím đêm, viền trắng mờ, bo góc khoảng 26px.
- Logo khoảng 42px; tên thương hiệu dùng Playfair Display khoảng 21px.
- Nhãn nhóm menu nhỏ, letter-spacing rộng, màu tím xám dịu.
- Nút menu cao tối thiểu khoảng 46px, bo góc khoảng 14px.
- Icon nằm trong vùng khoảng 26px, nền mờ nhẹ.
- Trạng thái thường: chữ tím xám sáng, nền trong suốt.
- Hover: nền trắng rất nhẹ, viền trung tính.
- Active: gradient vàng champagne, chữ nâu đậm, shadow vàng vừa phải.
- Chuyển trạng thái mượt khoảng 0.2s; không dùng hiệu ứng nảy hoặc phóng to quá mức.

## 6. Topbar, card và bề mặt

### Topbar
- Nền tối bán trong suốt, blur khoảng 22px.
- Viền trắng mờ, bo góc khoảng 22px, padding khoảng 16–22px.
- Tiêu đề serif; eyebrow màu champagne, letter-spacing rộng.
- Nút thao tác đặt bên phải, không làm tiêu đề bị ép hoặc tràn.

### Card
- Nền gradient tím than/đen, bán trong suốt.
- Viền trắng mờ khoảng 8%; radius khoảng 22px.
- Padding desktop khoảng 22px; mobile có thể giảm theo không gian.
- Shadow sâu nhưng mềm; có inner highlight mảnh ở cạnh trên.
- Blur khoảng 14px; chỉ dùng khi có lợi cho phân lớp, tránh lạm dụng trên thiết bị yếu.
- Hover chỉ tăng nhẹ độ rõ của viền và shadow; không làm card nhảy mạnh.

### KPI card
- Có thể dùng đường sáng mảnh trên cạnh trên.
- Nhãn nhỏ uppercase, chữ phụ; icon trong ô vuông bo góc.
- Số liệu lớn serif, gradient ngà-vàng.
- Phần diễn giải ngắn, dễ quét mắt.

## 7. Nút, biểu mẫu, bảng và dữ liệu

- Nút thường: nền trong suốt hoặc vàng rất nhạt, viền vàng mờ, chữ ngà.
- Nút chính: gradient champagne `#F7E2B3 → #E9C37E → #C9994D`, chữ nâu đậm.
- Nút có chiều cao tối thiểu khoảng 40px; vùng chạm mobile nên đạt 44px trở lên.
- Input/select: nền trắng mờ 5%, viền trắng mờ 12%, chữ sáng, radius khoảng 11px.
- Bảng: header chữ vàng nhạt, uppercase nhỏ; hàng dữ liệu chữ ngà; đường phân cách trắng mờ.
- Bảng rộng phải nằm trong vùng cuộn ngang có kiểm soát, không phá vỡ chiều rộng toàn trang.
- Chip/tag dạng pill, nền vàng mờ, viền vàng mảnh, chữ champagne.
- Dữ liệu số dùng font-variant-numeric: tabular-nums; căn chỉnh nhất quán.
- Số hoặc kết quả đặc biệt có thể dùng nền gradient vàng để tạo phân cấp thị giác.

## 8. Biểu đồ và trạng thái

- Biểu đồ ưu tiên vàng champagne; aqua là màu phụ để so sánh series hoặc trạng thái.
- Không dùng bảng màu cầu vồng.
- Gridline và trục mờ, nhãn đủ tương phản.
- Màu nóng/lạnh phải có nhãn hoặc ký hiệu hỗ trợ; không chỉ dựa vào màu.
- Loading, empty, success, warning, error cần có trạng thái riêng, văn bản ngắn và dễ hiểu.
- Có focus-visible rõ ràng bằng viền vàng; hỗ trợ prefers-reduced-motion.

## 9. Motion, bo góc và khoảng cách

- Radius tham chiếu: 8–12px cho input/nút nhỏ; 14px cho menu; 22px cho card/topbar; 26px cho sidebar.
- Khoảng cách nội dung theo nhịp 4/8/12/16/22/24px.
- Transition phổ biến 0.18–0.25s, ưu tiên ease; chỉ translateY khoảng 1–2px khi hover.
- Tránh animation liên tục, glow mạnh, blur quá dày hoặc shadow đen nặng.
- Tôn trọng `prefers-reduced-motion`.

## 10. Quy tắc triển khai cho dự án mới

1. Tách design tokens khỏi CSS của từng component; dùng CSS variables làm nguồn màu duy nhất.
2. Xây dựng typography và spacing trước, sau đó mới làm card, menu, biểu đồ.
3. Chỉ thay đổi presentation layer; không trộn chỉnh màu với thay đổi logic nghiệp vụ.
4. Dùng component dùng chung cho button, card, badge, input, table và page header.
5. Không dùng `!important` tràn lan. Chỉ dùng khi tích hợp vào legacy CSS có xung đột và phải ghi rõ lý do.
6. Kiểm tra contrast, focus, keyboard navigation, vùng chạm và responsive trước khi bàn giao.
7. Kiểm tra giao diện trên dữ liệu thật, nội dung dài, trạng thái rỗng, lỗi tải và tên mục dài.
8. Không thay đổi toàn bộ bảng màu chỉ để xử lý một component; sửa bằng token hoặc biến theo vai trò.
9. Với dự án có theme riêng, tạo theme adapter: giữ nguyên cấu trúc component, chỉ thay token.
10. Không mặc định mọi dự án đều phải dùng sidebar 268px hoặc nền Nocturne; giữ ngôn ngữ thị giác, điều chỉnh layout theo loại sản phẩm.

## 11. Design tokens tham khảo

```css
:root {
  color-scheme: dark;

  --color-bg: #070811;
  --color-bg-raised: #0b0d1a;
  --color-text: #f4efe4;
  --color-heading: #fbf6ea;
  --color-muted: #9b9db4;

  --color-accent: #efd194;
  --color-accent-strong: #c9994d;
  --color-accent-deep: #8f6a2e;
  --color-secondary: #6fe6cf;
  --color-secondary-strong: #2fb6a3;

  --color-border: rgba(255,255,255,.08);
  --color-border-accent: rgba(239,209,148,.26);

  --surface-card: linear-gradient(
    160deg,
    rgba(31,32,54,.82) 0%,
    rgba(13,15,29,.92) 100%
  );

  --font-sans: 'Be Vietnam Pro', Inter, ui-sans-serif, system-ui, sans-serif;
  --font-display: 'Playfair Display', Georgia, 'Times New Roman', serif;

  --radius-control: 11px;
  --radius-menu: 14px;
  --radius-card: 22px;
  --radius-sidebar: 26px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 22px;
  --space-6: 24px;

  --shadow-card: 0 20px 50px rgba(0,0,0,.42);
  --shadow-sidebar: 0 26px 70px rgba(0,0,0,.55);
}
```

## 12. Checklist nghiệm thu giao diện

- [ ] Nền tối đồng nhất, không sót mảng màu sáng ngoài chủ ý.
- [ ] Vàng champagne là accent chính; aqua chỉ làm accent phụ.
- [ ] Be Vietnam Pro dùng cho nội dung; Playfair Display chỉ nhấn tiêu đề/số liệu.
- [ ] Chữ phụ vẫn đọc được; không thu nhỏ font để nhét nội dung.
- [ ] Sidebar/menu không bị cắt, không che mục cuối, active state dễ nhận biết.
- [ ] Card có viền, radius và shadow thống nhất.
- [ ] Nút/input đủ lớn để thao tác cảm ứng.
- [ ] Bảng và biểu đồ không tràn vỡ layout.
- [ ] Responsive được kiểm tra ở màn hình nhỏ và lớn.
- [ ] Focus keyboard, reduced motion, loading/empty/error states đã được kiểm tra.
- [ ] Không có thay đổi logic nghiệp vụ ngoài phạm vi giao diện.

---

**Câu lệnh tái sử dụng ngắn cho dự án sau:**

> Áp dụng design system “Nocturne Aurum” theo tài liệu DESIGN_SYSTEM_STANDARD.md: giao diện Dark Luxury nền than chì/tím đêm, champagne gold làm accent chính, aqua/ngọc bích làm accent phụ; Be Vietnam Pro cho nội dung và Playfair Display cho tiêu đề/số liệu lớn; card kính mờ, viền mảnh, shadow mềm, radius lớn; bố cục responsive gọn, menu rõ ràng, chữ dễ đọc và không cắt nội dung. Giữ nguyên logic, dữ liệu và chức năng; chỉ thay đổi presentation layer. Điều chỉnh layout theo loại sản phẩm thay vì sao chép máy móc.
