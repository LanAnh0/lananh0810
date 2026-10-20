# Portfolio – Phạm Tấn Lan Anh

Trang portfolio tĩnh (HTML, CSS, JavaScript thuần), dựng lại từ mã nguồn [Toanf2103/portfolio](https://github.com/Toanf2103/portfolio) với nội dung của Business Analyst Phạm Tấn Lan Anh.

## Chạy thử

Mở `index.html` bằng trình duyệt, hoặc chạy một server tĩnh trong thư mục này:

```bash
npx serve .
```

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `index.html` | Toàn bộ các mục: trang đầu, giới thiệu, cách làm việc, kinh nghiệm, dự án, kỹ năng, liên hệ |
| `i18n.js` | Bản tiếng Anh của mọi đoạn chữ và nút chuyển VI / EN |
| `app.js` | Dữ liệu kỹ năng (hai ngôn ngữ), lọc dự án, hiệu ứng khi cuộn, bộ đếm số liệu, form liên hệ |
| `style.css` | Kiểu chung, nút, nút chuyển ngôn ngữ, các class hiệu ứng (`leftToRight`, `RightToLeft`, `zoom`, `fadeUp`) |
| `assets/css/*.css` | Kiểu riêng cho từng mục; `flow.css` cho sơ đồ luồng; `decor.css` cho icon trang trí |
| `img/avatar.jpg` | Ảnh đại diện |
| `img/favicon.svg` | Icon tab trình duyệt (sơ đồ luồng) |
| `cv/` | CV tiếng Việt, tiếng Anh và portfolio bản in (mở rồi Ctrl + P để lưu PDF) |

## Hiệu ứng

- Icon trang trí liên quan tới BA ở mọi mục, di chuyển theo chuột (Parallax.js). Mục dự án dùng icon theo từng dự án: POS ở phần trên, fintech ở giữa, chữ ký số ở dưới. Màn hình dưới 1024px chỉ giữ icon ở trang đầu.
- Dòng "Tôi là Business Analyst" gõ chữ với con trỏ nhấp nháy.
- Phần tử có class `onScroll` trượt vào hoặc phóng to khi cuộn tới.
- Số liệu ở mục Giới thiệu đếm từ 0 khi xuất hiện.
- Rê chuột: nút phóng to, thẻ nhích lên, icon menu đổi vàng, kỹ năng từ xám sang màu.
- Người dùng bật "giảm chuyển động" trong hệ điều hành sẽ không thấy hiệu ứng.

## Sửa nội dung

- Chữ tiếng Việt: sửa thẳng trong `index.html`.
- Chữ tiếng Anh: sửa trong `i18n.js`, theo khoá `data-i18n` của phần tử tương ứng. Thêm đoạn chữ mới thì gắn `data-i18n="khoa.moi"` trong HTML và thêm khoá đó vào `I18N.en`. Đoạn không có khoá sẽ giữ nguyên ở cả hai ngôn ngữ.
- Mở thẳng bản tiếng Anh: thêm `?lang=en` vào cuối đường dẫn. Lựa chọn ngôn ngữ được nhớ cho lần sau.
- Danh sách kỹ năng: sửa mảng `skills` trong `app.js` (mỗi mục gồm `[tiếng Việt, tiếng Anh]`).
- Icon trang trí: mỗi mục có một khối `div.decor`; đổi icon bằng tên class Boxicons (`bx-...`), đổi vị trí bằng các class `h1`–`h14`, `g1`–`g8`, `w1`–`w18` trong `decor.css`.
- Sơ đồ luồng: mỗi ô là một `div.node` đặt bằng `left`/`top` (px) trong khung `div.flow`; mỗi mũi tên là một `svg.arrow`. Khi dời một ô, cần tính lại các mũi tên nối vào ô đó.
- Form liên hệ không cần server: nút gửi mở ứng dụng email với nội dung đã điền.
