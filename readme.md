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
| `work3d.js` | Mục Dự án dạng quầy tạp hóa 3D (three.js): mỗi dự án là một gian hàng, rê chuột vào thì camera tiến vào gian, bấm thì mở thẻ chi tiết |
| `style.css` | Kiểu chung, nút, nút chuyển ngôn ngữ, các class hiệu ứng (`leftToRight`, `RightToLeft`, `zoom`, `fadeUp`) |
| `assets/css/*.css` | Kiểu riêng cho từng mục; `flow.css` cho sơ đồ luồng; `decor.css` cho icon trang trí |
| `img/avatar.jpg` | Ảnh đại diện |
| `img/favicon.svg` | Icon tab trình duyệt (sơ đồ luồng) |
| `cv/` | CV tiếng Việt, tiếng Anh và portfolio bản in (mở rồi Ctrl + P để lưu PDF) |
| `new-cv/` | CV PDF đang gắn trên trang, mỗi vị trí một bản tiếng Việt và một bản tiếng Anh: `BA-VI/EN`, `Tester-VI/EN`, `Trien-khai-VI` / `Implementation-EN`, `Ho-tro-B2B-VI` / `B2B-Support-EN` |
| `roles/*.js` | Nội dung riêng của từng portfolio theo vị trí (Tester, Triển khai): chữ tiếng Việt, tiếng Anh, link CV, thứ tự thẻ kỹ năng |
| `tools/build-roles.js` | Sinh `tester/index.html` và `trien-khai/index.html` từ `index.html` + `roles/*.js` |
| `tester/`, `trien-khai/`, `ho-tro-b2b/` | Trang portfolio Tester, Triển khai và Hỗ trợ B2B (file sinh tự động, không sửa trực tiếp) |

## Portfolio theo vị trí

- Trang chính `/` là portfolio Business Analyst. Các trang còn lại: `/tester` (Manual Tester), `/trien-khai` (Chuyên viên Triển khai Phần mềm, tiếng Anh là Software Implementation Executive) và `/ho-tro-b2b` (Chuyên viên Hỗ trợ Khách hàng B2B, tiếng Anh là B2B Customer Support Executive).
- Thanh "BA · Tester · Triển khai · Hỗ trợ B2B" ở góc trên dùng để chuyển giữa các trang; ngôn ngữ đã chọn được giữ nguyên khi chuyển.
- Mỗi CV ghi link portfolio đúng vị trí, bản tiếng Anh thêm `?lang=en`.
- Sửa nội dung chung (dự án, sơ đồ, liên hệ...) trong `index.html` / `i18n.js`; sửa nội dung riêng của vị trí trong `roles/<vị trí>.js`. Sau đó chạy `node tools/build-roles.js` để sinh lại hai trang con rồi mới deploy.

## Hiệu ứng

- Mục Dự án là một quầy tạp hóa 3D (three.js r128 từ cdnjs): mái hiên sọc hồng trắng với dây đèn, bảng tên tiệm, và mỗi dự án là một gian hàng gồm bảng hiệu, ba tầng kệ bày hàng và quầy in số thứ tự. Rê chuột vào gian nào thì camera tiến vào gian đó và hàng trên kệ nhảy nhẹ; rời chuột thì lùi ra nhìn cả quầy. Bấm vào gian (hoặc Tab tới rồi Enter, hoặc chạm trên điện thoại) thì camera bay sát bảng hiệu rồi mở thẻ case study toàn màn hình, Esc hoặc nút X để quay ra. Lọc bỏ dự án nào thì gian đó kéo cửa cuốn xuống. Chữ trên bảng hiệu lấy từ thẻ case study nên đổi VI / EN là vẽ lại. Màn hình hẹp đứng sẵn trước một gian thay vì nhìn cả quầy. Trình duyệt không có WebGL thì mục này hiện danh sách thẻ như cũ. Kiểu nằm ở `assets/css/work3d.css`.
- Icon trang trí liên quan tới BA ở mọi mục, di chuyển theo chuột (Parallax.js). Mục dự án dùng icon theo từng dự án: POS ở phần trên, fintech ở giữa, chữ ký số ở dưới. Màn hình dưới 1024px chỉ giữ icon ở trang đầu.
- Dòng "Tôi là Business Analyst & QC" gõ chữ với con trỏ nhấp nháy.
- Phần tử có class `onScroll` trượt vào hoặc phóng to khi cuộn tới.
- Số liệu ở mục Giới thiệu đếm từ 0 khi xuất hiện.
- Rê chuột: nút phóng to, thẻ nhích lên, icon menu đổi vàng, chip kỹ năng phóng nhẹ (chip luôn có màu theo nhóm; mục Kỹ năng gồm hai thẻ vai trò BA, QA / QC và hai thẻ gọn Công cụ, Lĩnh vực).
- Người dùng bật "giảm chuyển động" trong hệ điều hành sẽ không thấy hiệu ứng.

## Sửa nội dung

- Chữ tiếng Việt: sửa thẳng trong `index.html`.
- Chữ tiếng Anh: sửa trong `i18n.js`, theo khoá `data-i18n` của phần tử tương ứng. Thêm đoạn chữ mới thì gắn `data-i18n="khoa.moi"` trong HTML và thêm khoá đó vào `I18N.en`. Đoạn không có khoá sẽ giữ nguyên ở cả hai ngôn ngữ.
- Mở thẳng bản tiếng Anh: thêm `?lang=en` vào cuối đường dẫn. Lựa chọn ngôn ngữ được nhớ cho lần sau.
- Danh sách kỹ năng: sửa mảng `skills` trong `app.js` (mỗi mục gồm `[tiếng Việt, tiếng Anh]`).
- Icon trang trí: mỗi mục có một khối `div.decor`; đổi icon bằng tên class Boxicons (`bx-...`), đổi vị trí bằng các class `h1`–`h14`, `g1`–`g8`, `w1`–`w18` trong `decor.css`.
- Sơ đồ luồng: mỗi ô là một `div.node` đặt bằng `left`/`top` (px) trong khung `div.flow`; mỗi mũi tên là một `svg.arrow`. Khi dời một ô, cần tính lại các mũi tên nối vào ô đó.
- Form liên hệ không cần server: nút gửi mở ứng dụng email với nội dung đã điền.
