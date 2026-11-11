# Ghi chú thông tin cần xác nhận — CV Triển khai và Tester

Ngày lập: 27/10/2026.

Bốn CV đã được hoàn thiện chỉ dựa trên dữ liệu có trong CV BA. Những điểm chưa đủ căn cứ được viết theo cách hẹp nhất hoặc bỏ khỏi CV. Lan Anh xác nhận các câu dưới đây để chỉnh tiếp nếu cần.

## File bàn giao

| Vị trí | PDF | Nguồn dàn trang |
| --- | --- | --- |
| Chuyên viên Triển khai phần mềm (VI) | `CV-Pham-Tan-Lan-Anh-Trien-khai-VI.pdf` | `CV-Pham-Tan-Lan-Anh-Trien-khai-VI.html` |
| Software Implementation Specialist (EN) | `CV-Pham-Tan-Lan-Anh-Implementation-EN.pdf` | `CV-Pham-Tan-Lan-Anh-Implementation-EN.html` |
| Nhân viên Kiểm thử phần mềm / Manual Tester (VI) | `CV-Pham-Tan-Lan-Anh-Tester-VI.pdf` | `CV-Pham-Tan-Lan-Anh-Tester-VI.html` |
| Manual QA Tester (EN) | `CV-Pham-Tan-Lan-Anh-Tester-EN.pdf` | `CV-Pham-Tan-Lan-Anh-Tester-EN.html` |

Nội dung văn bản của cả bốn bản nằm trong `Noi-dung-CV-Trien-khai-va-Tester.md`. Hai CV BA không bị ghi đè.

## Cách đã xử lý các điểm chưa xác nhận

| Nội dung | Cách viết trong 4 CV | Cần xác nhận |
| --- | --- | --- |
| Kiểm thử staging/production | Chỉ ghi “kiểm thử chức năng, hồi quy và tham gia UAT trước mỗi lần phát hành”; bỏ tên môi trường, không thêm kiểm tra sau triển khai. | Kiểm thử trên môi trường nào? Production được kiểm tra trước hay sau triển khai? |
| Vai trò UAT tại KAS | “Tham gia UAT” / “take part in UAT”. | Chuẩn bị kịch bản, hỗ trợ người dùng hay trực tiếp tổ chức UAT? |
| “3 sản phẩm / 3 dự án” | Không dùng con số; chỉ liệt kê ba dự án trong phần kinh nghiệm. | Ba hạng mục là ba dự án riêng hay thuộc cùng một sản phẩm? |
| Đối soát VPBank | Giữ ở mức “đề xuất”. | Chức năng đã được triển khai chưa? Nếu có, Lan Anh tham gia phần nào? |
| Tài khoản VPBank | “Luồng đăng ký mở tài khoản”. | Là đăng ký mở tài khoản, chuyển tiếp sang quy trình của VPBank hay liên kết tài khoản có sẵn? |
| KSign | Tách xác thực thành viên (OTP email) và phương thức ký của hợp tác xã (USB token hoặc HSM). | Đúng thiết kế thực tế chưa? |
| Công nợ | Giữ “công nợ”; bản Anh dùng “debt management”. | Gồm phải thu, phải trả hay cả hai? |
| Khuyến mãi (CV Tester) | Ghi là phân tích và đặc tả, không khẳng định đã kiểm thử mọi tình huống. | Có trực tiếp kiểm thử các quy tắc cộng dồn và tình huống biên không? |

## Câu hỏi để bổ sung cho CV Tester (mục 5.4 của yêu cầu)

Chưa đưa vào CV:

1. Có trực tiếp tạo bug report (bước tái hiện, phân loại mức độ, theo dõi trạng thái) không? Dùng công cụ nào?
2. Có retest sau khi lỗi được sửa và phối hợp với developer để xác minh không?
3. Postman được dùng để đọc/gửi thử request hay để thiết kế và chạy bộ kiểm thử API?
4. SQL được dùng để truy vấn nghiệp vụ, đối chiếu dữ liệu hay kiểm thử dữ liệu?
5. Có áp dụng phân vùng tương đương, giá trị biên, bảng quyết định hoặc chuyển trạng thái không?
6. Có lập test plan, test report hoặc tham gia đánh giá điều kiện phát hành không?

## Câu hỏi để bổ sung cho CV Triển khai (mục 4.4 của yêu cầu)

Chưa đưa vào CV:

1. Có import/migration dữ liệu hoặc cấu hình hệ thống cho khách hàng không?
2. Có xử lý ticket hỗ trợ, trực hỗ trợ sau go-live hoặc đi triển khai tại chỗ không?
3. Đào tạo hơn 100 thành viên hợp tác xã: trực tiếp hướng dẫn hay hỗ trợ buổi đào tạo?
4. 10 khách hàng go-live là doanh nghiệp, hợp tác xã hay điểm bán?

## Lưu ý về CV BA

CV BA hiện có câu “kiểm tra chức năng sau triển khai trên production”. Câu này lấy từ gợi ý có điều kiện trong file đề xuất, nhưng chưa được xác nhận. Nếu chưa thực hiện, nên đổi giống cách viết của 4 CV mới.
