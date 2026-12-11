// Portfolio vị trí Manual Tester (đường dẫn /tester/).
// vi: chữ tiếng Việt thay vào index.html khi chạy tools/build-roles.js (theo khoá data-i18n).
// en: chữ tiếng Anh ghi đè I18N.en khi trang chạy trên trình duyệt.
// Sửa xong file này thì chạy lại: node tools/build-roles.js
var ROLE = {
    slug: 'tester',
    title: 'Phạm Tấn Lan Anh · Manual Tester',
    description: 'Portfolio của Phạm Tấn Lan Anh, Manual Tester: hơn 2.500 test case cho phần mềm POS bán lẻ và F&B, thanh toán ngân hàng, chữ ký số.',
    cv: { vi: './new-cv/CV-Pham-Tan-Lan-Anh-Tester-VI.pdf', en: './new-cv/CV-Pham-Tan-Lan-Anh-Tester-EN.pdf' },
    vi: {
        'hero.typing': 'Tôi là <b>Manual Tester</b>',
        'hero.tagline': 'Tôi kiểm thử những luồng nghiệp vụ dễ sai nhất như kho, khuyến mãi, kế toán, thanh toán ngân hàng và chữ ký số bằng test case bám sát quy tắc nghiệp vụ và trường hợp biên, để lỗi được phát hiện trước khi đến tay người dùng.',
        'social.cv': 'Xem CV Manual Tester',
        'about.p1': 'Xin chào, tôi là <b>Lan Anh</b>, chuyên viên kiểm thử với hơn 1 năm kinh nghiệm kiểm thử thủ công phần mềm POS cho bán lẻ và F&amp;B, kế toán hộ kinh doanh, tích hợp thanh toán ngân hàng và chữ ký số.',
        'about.p2': 'Tôi đã viết hơn 2.500 test case và thực hiện kiểm thử chức năng, hồi quy và UAT trước mỗi lần phát hành; ghi nhận lỗi trên Jira và kiểm thử lại đến khi đạt.',
        'about.p3': 'Vì kiêm vai trò BA, tôi viết test case từ chính quy tắc nghiệp vụ và tiêu chí chấp nhận, nên kiểm được cả những trường hợp biên mà giao diện không cho thấy.',
        'about.p4': 'Nền tảng Kỹ sư Khoa học Dữ liệu giúp tôi dùng SQL để đối chiếu dữ liệu và Postman để kiểm tra phản hồi API của đối tác.',
        'about.cv': 'CV Manual Tester',
        'about.hlTitle': 'Nghiệp vụ tôi đã kiểm thử',
        'about.stat1': 'Sản phẩm đã kiểm thử',
        'services.s1Title': 'Kiểm thử từ góc nhìn nghiệp vụ',
        'services.s1Text': 'Tôi viết test case từ quy tắc nghiệp vụ và tiêu chí chấp nhận: khuyến mãi cộng dồn, tồn kho sau lệnh sản xuất, đơn hàng khi tiền về khớp hoặc không khớp, chứ không chỉ kiểm tra giao diện có chạy hay không.',
        'services.s2Title': 'Báo lỗi rõ, kiểm thử lại đến cùng',
        'services.s2Text': 'Mỗi lỗi có bước tái hiện, kết quả mong đợi và thực tế, bằng chứng và mức độ ưu tiên trên Jira. Tôi kiểm thử lại sau khi sửa và chạy hồi quy trước mỗi lần phát hành.',
        'services.s3Title': 'Hiểu người dùng thật thao tác thế nào',
        'services.s3Text': 'Trực tiếp đào tạo hơn 100 người dùng và hỗ trợ go-live cho 10 khách hàng giúp tôi biết người dùng hay nhầm ở bước nào, từ đó bổ sung các kịch bản kiểm thử sát thực tế.',
        'services.footer': 'Bạn đang tìm một tester hiểu nghiệp vụ, kiểm thử kỹ trước mỗi lần phát hành? <a href="#touch">Liên hệ với tôi!</a>',
        'exp.kasDetail': 'Kiêm BA và QA cho 3 sản phẩm: nền tảng POS cho bán lẻ và F&amp;B, tích hợp thanh toán VPBank cho Liên minh Hợp tác xã, và KSign (chữ ký số, hợp đồng điện tử). Viết hơn 2.500 test case; kiểm thử chức năng, hồi quy và UAT; ghi nhận lỗi trên Jira, kiểm thử lại trước mỗi lần phát hành và hỗ trợ go-live cho 10 khách hàng.',
        'work.lead': 'Ba sản phẩm tôi kiểm thử ở Công ty KAS. Mỗi dự án có bối cảnh, việc tôi làm và sơ đồ các luồng nghiệp vụ đã kiểm thử.',
        'pos.role': 'Kiêm BA và QA trong nhóm 5 người: viết test case, kiểm thử chức năng, hồi quy, UAT và hỗ trợ go-live.',
        'skills.lead': 'Kiểm thử là vai trò chính; nền tảng nghiệp vụ giúp tôi biết cần kiểm thử điều gì.',
        'touch.desc': 'Tôi đang tìm vị trí Manual Tester / QA để tiếp tục kiểm thử những sản phẩm có nghiệp vụ thật. Không thích điền form? Gửi <a href="mailto:phamtanlananh0810@gmail.com">email</a> cho tôi nhé.',
    },
    en: {
        'meta.title': 'Pham Tan Lan Anh · Manual QA Tester',
        'meta.description': 'Portfolio of Pham Tan Lan Anh, Manual QA Tester: 2,500+ test cases for retail and F&B POS software, bank payments and digital signature.',
        'hero.typing': "I'm a <b>Manual QA Tester</b>",
        'hero.tagline': 'I test the business flows that break most easily, such as inventory, promotions, accounting, bank payments and digital signing, with test cases built on real business rules and edge cases, so defects are caught before they reach users.',
        'social.cv': 'View Manual QA Tester CV',
        'about.p1': "Hi, I'm <b>Lan Anh</b>, a QA tester with over a year of manual testing experience on POS software for retail and F&amp;B, household-business accounting, bank payment integration and digital signing.",
        'about.p2': 'I have written 2,500+ test cases and run functional, regression and UAT testing before every release, logging defects in Jira and retesting until they pass.',
        'about.p3': 'Because I also work as the BA, I write test cases straight from business rules and acceptance criteria, which lets me cover edge cases the screen never shows.',
        'about.p4': 'My Data Science degree lets me verify data with SQL and check partner API responses with Postman.',
        'about.cv': 'Manual QA Tester CV',
        'about.hlTitle': 'Business flows I have tested',
        'about.stat1': 'Products tested',
        'services.s1Title': 'Testing from the business side',
        'services.s1Text': "I write test cases from business rules and acceptance criteria: stacked promotions, stock after a production order, orders when incoming money matches or doesn't, not just whether the screen works.",
        'services.s2Title': 'Clear bug reports, retested to the end',
        'services.s2Text': 'Every defect has steps to reproduce, expected and actual results, evidence and priority in Jira. I retest after each fix and run regression before every release.',
        'services.s3Title': 'Knowing how real users work',
        'services.s3Text': 'Training 100+ users and supporting go-live for 10 customers showed me where people actually make mistakes, and I turn those moments into test scenarios.',
        'services.footer': 'Looking for a tester who understands the business and tests thoroughly before every release? <a href="#touch">Contact me!</a>',
        'exp.kasDetail': 'BA and QA for three products: a POS platform for retail and F&amp;B, VPBank payment integration for a Cooperative Alliance, and KSign (digital signature, e-contracts). I wrote 2,500+ test cases, run functional, regression and UAT testing, log defects in Jira, retest before every release and supported go-live for 10 customers.',
        'work.lead': 'Three products I test at KAS Company. Each comes with its context, what I did and diagrams of the business flows I tested.',
        'pos.role': 'BA and QA in a team of five: test cases, functional, regression and UAT testing, and go-live support.',
        'skills.lead': 'Testing comes first; knowing the business tells me what to test.',
        'touch.desc': 'I am looking for a Manual Tester / QA role where I can keep testing products with real business logic. Don’t like forms? Send me an <a href="mailto:phamtanlananh0810@gmail.com">email</a>.',
    },
    // Thẻ kiểm thử lên đầu, thẻ phân tích nghiệp vụ xếp sau
    skills: function (base) {
        var qa = Object.assign({}, base[1], {
            group: ['Kiểm thử phần mềm', 'Software testing'],
            role: ['Manual Tester · 2.500+ test case', 'Manual QA Tester · 2,500+ test cases'],
        });
        var ba = Object.assign({}, base[0], { role: ['Nền tảng nghiệp vụ', 'Business foundation'] });
        return [qa, ba].concat(base.slice(2));
    },
};

if (typeof I18N !== 'undefined') Object.assign(I18N.en, ROLE.en);
if (typeof module !== 'undefined') module.exports = ROLE;
