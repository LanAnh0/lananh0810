// Portfolio vị trí Chuyên viên Triển khai phần mềm (đường dẫn /trien-khai/).
// vi: chữ tiếng Việt thay vào index.html khi chạy tools/build-roles.js (theo khoá data-i18n).
// en: chữ tiếng Anh ghi đè I18N.en khi trang chạy trên trình duyệt.
// Sửa xong file này thì chạy lại: node tools/build-roles.js
var ROLE = {
    slug: 'trien-khai',
    title: 'Phạm Tấn Lan Anh · Chuyên viên Triển khai Phần mềm',
    description: 'Portfolio của Phạm Tấn Lan Anh, Chuyên viên Triển khai Phần mềm: triển khai cho 10 khách hàng, đào tạo hơn 100 người dùng phần mềm POS, thanh toán ngân hàng, chữ ký số.',
    cv: { vi: './new-cv/CV-Pham-Tan-Lan-Anh-Trien-khai-VI.pdf', en: './new-cv/CV-Pham-Tan-Lan-Anh-Implementation-EN.pdf' },
    vi: {
        'hero.typing': 'Tôi là <b>Chuyên viên Triển khai</b>',
        'hero.tagline': 'Tôi đưa phần mềm POS, kế toán, thanh toán ngân hàng và chữ ký số vào vận hành thực tế: khảo sát nhu cầu, đào tạo người dùng, soạn tài liệu dễ hiểu và đồng hành đến khi khách hàng tự tin sử dụng.',
        'social.cv': 'Xem CV Chuyên viên Triển khai Phần mềm',
        'about.p1': 'Xin chào, tôi là <b>Lan Anh</b>, chuyên viên triển khai với hơn 1 năm kinh nghiệm đưa phần mềm POS cho bán lẻ và F&amp;B, kế toán hộ kinh doanh, thanh toán ngân hàng và chữ ký số vào sử dụng thực tế.',
        'about.p2': 'Tôi đã triển khai cho 10 khách hàng kèm hỗ trợ go-live, đào tạo hơn 100 thành viên hợp tác xã và soạn hướng dẫn sử dụng, tài liệu đào tạo, release note cho từng phân hệ.',
        'about.p3': 'Kinh nghiệm phân tích nghiệp vụ giúp tôi hiểu sâu quy trình bán hàng, kho, công nợ, hóa đơn điện tử và chuyển nhu cầu phát sinh của khách hàng thành yêu cầu rõ ràng cho đội phát triển.',
        'about.p4': 'Song song, tôi viết hơn 2.500 test case và kiểm thử trước mỗi lần phát hành, nên phần mềm đến tay khách hàng đã được kiểm tra kỹ.',
        'about.cv': 'CV Triển khai Phần mềm',
        'about.hlTitle': 'Nghiệp vụ tôi hướng dẫn khách hàng',
        'services.s1Title': 'Hiểu đúng vấn đề của khách hàng',
        'services.s1Text': 'Được giao tích hợp API ngân hàng, tôi nhận ra chủ cửa hàng đang phải kiểm tra tiền về thủ công mỗi ngày và đề xuất đối soát tự động: tiền về khớp đơn thì đơn tự chuyển sang Đã thanh toán.',
        'services.s2Title': 'Giải thích nghiệp vụ bằng ngôn ngữ đơn giản',
        'services.s2Text': 'Chưa có nền tảng kế toán hay thuế, tôi nghiên cứu quy định hóa đơn điện tử cho hộ kinh doanh và chuyển thành hướng dẫn từng bước mà người không chuyên làm theo được.',
        'services.s3Title': 'Đồng hành đến khi khách hàng tự vận hành',
        'services.s3Text': 'Từ đào tạo, soạn tài liệu đến hỗ trợ go-live, tôi theo sát 10 khách hàng trong giai đoạn đầu và chuyển phản hồi của họ thành yêu cầu cho đội phát triển.',
        'services.footer': 'Bạn đang tìm một chuyên viên triển khai hiểu nghiệp vụ, đồng hành cùng khách hàng đến khi go-live? <a href="#touch">Liên hệ với tôi!</a>',
        'exp.kasDetail': 'Phụ trách 3 sản phẩm: nền tảng POS cho bán lẻ và F&amp;B, tích hợp thanh toán VPBank cho Liên minh Hợp tác xã, và KSign (chữ ký số, hợp đồng điện tử). Triển khai cho 10 khách hàng kèm hỗ trợ go-live, đào tạo hơn 100 thành viên hợp tác xã, soạn hướng dẫn sử dụng và release note; đặc tả yêu cầu và viết hơn 2.500 test case.',
        'work.lead': 'Ba sản phẩm tôi phụ trách và triển khai ở Công ty KAS. Mỗi dự án có bối cảnh, việc tôi làm và sơ đồ các luồng nghiệp vụ chính.',
        'pos.role': 'Phụ trách nghiệp vụ và triển khai trong nhóm 5 người: tài liệu người dùng, đào tạo, hỗ trợ go-live, đặc tả và test case.',
        'skills.lead': 'Triển khai dựa trên nền tảng nghiệp vụ và kiểm thử: hiểu sản phẩm đủ sâu để hướng dẫn khách hàng.',
        'touch.desc': 'Tôi đang tìm vị trí Chuyên viên Triển khai phần mềm để đưa những sản phẩm có nghiệp vụ thật đến tay khách hàng. Không thích điền form? Gửi <a href="mailto:phamtanlananh0810@gmail.com">email</a> cho tôi nhé.',
    },
    en: {
        'meta.title': 'Pham Tan Lan Anh · Software Implementation Executive',
        'meta.description': 'Portfolio of Pham Tan Lan Anh, Software Implementation Executive: 10 customers onboarded and 100+ users trained on POS software, bank payments and digital signature.',
        'hero.typing': "I'm an <b>Implementation Executive</b>",
        'hero.tagline': 'I bring POS, accounting, bank payment and digital signature software into daily use: assessing needs, training users, writing clear documentation and staying with customers until they run it with confidence.',
        'social.cv': 'View Software Implementation Executive CV',
        'about.p1': "Hi, I'm <b>Lan Anh</b>, a software implementation executive with over a year of experience bringing POS software for retail and F&amp;B, household-business accounting, bank payments and digital signing into daily use.",
        'about.p2': 'I have onboarded 10 customers with go-live support, trained 100+ cooperative members and written user guides, training material and release notes for every module.',
        'about.p3': 'My business analysis experience gives me a deep understanding of sales, inventory, receivables and e-invoicing, and lets me turn new customer needs into clear requirements for developers.',
        'about.p4': 'I also write test cases (2,500+ so far) and test before every release, so the software reaches customers well checked.',
        'about.cv': 'Implementation Executive CV',
        'about.hlTitle': 'Operations I guide customers through',
        'services.s1Title': "Understanding the customer's real problem",
        'services.s1Text': 'Asked to integrate a bank API, I saw that store owners were checking incoming money by hand every day and proposed automatic reconciliation: when money matches an order, the order moves to Paid on its own.',
        'services.s2Title': 'Explaining complex rules in plain language',
        'services.s2Text': 'With no accounting or tax background, I studied the e-invoicing rules for household businesses and turned them into step-by-step guides that non-specialists can follow.',
        'services.s3Title': 'Staying until customers run it themselves',
        'services.s3Text': 'From training and documentation to go-live support, I stayed close to 10 customers in their first weeks and turned their feedback into requirements for the development team.',
        'services.footer': 'Looking for an implementation executive who understands the business and stays with customers through go-live? <a href="#touch">Contact me!</a>',
        'exp.kasDetail': 'Owning three products: a POS platform for retail and F&amp;B, VPBank payment integration for a Cooperative Alliance, and KSign (digital signature, e-contracts). Onboarded 10 customers with go-live support, trained 100+ cooperative members, wrote user guides and release notes; also wrote specifications and 2,500+ test cases.',
        'work.lead': 'Three products I own and roll out at KAS Company. Each comes with its context, what I did and diagrams of the key business flows.',
        'pos.role': 'Business and rollout owner in a team of five: user documentation, training, go-live support, specifications and test cases.',
        'skills.lead': 'Implementation built on business analysis and testing: knowing the product well enough to guide customers.',
        'touch.desc': 'I am looking for a Software Implementation Executive role where I can bring products with real business logic to customers. Don’t like forms? Send me an <a href="mailto:phamtanlananh0810@gmail.com">email</a>.',
    },
    // Thẻ triển khai lên đầu; thẻ thứ hai gộp phân tích nghiệp vụ và kiểm thử
    skills: function (base) {
        var rollout = {
            group: ['Triển khai phần mềm', 'Software implementation'],
            role: ['Đào tạo · Go-live · Tài liệu', 'Training · Go-live · Documentation'],
            icon: 'bx-rocket',
            color: 'pink',
            sections: [
                { title: ['Khảo sát', 'Discovery'], items: [['Khảo sát nhu cầu', 'Needs assessment'], ['As-Is / To-Be', 'As-Is / To-Be']] },
                { title: ['Đào tạo & go-live', 'Training & go-live'], items: [['Đào tạo người dùng', 'User training'], ['Hỗ trợ go-live', 'Go-live support'], ['Hỗ trợ sau triển khai', 'Post-go-live support'], ['Nghiệm thu (UAT)', 'UAT and sign-off']] },
                { title: ['Tài liệu', 'Documentation'], items: [['Hướng dẫn sử dụng', 'User guides'], ['Tài liệu đào tạo', 'Training material'], ['Release note', 'Release notes']] },
            ],
        };
        var ba = Object.assign({}, base[0], {
            group: ['Nghiệp vụ & kiểm thử', 'Business & testing'],
            role: ['Nền tảng để hướng dẫn đúng', 'The base for guiding customers right'],
            color: 'purple',
            sections: base[0].sections.concat([
                { title: ['Kiểm thử', 'Testing'], items: [['Thiết kế test case', 'Test case design'], ['Chức năng, hồi quy', 'Functional, regression'], ['Báo lỗi, kiểm thử lại', 'Defect report, retest']] },
            ]),
        });
        return [rollout, ba].concat(base.slice(2));
    },
};

if (typeof I18N !== 'undefined') Object.assign(I18N.en, ROLE.en);
if (typeof module !== 'undefined') module.exports = ROLE;
