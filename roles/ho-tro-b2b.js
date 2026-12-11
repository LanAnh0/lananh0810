// Portfolio vị trí Chuyên viên Hỗ trợ Khách hàng B2B (đường dẫn /ho-tro-b2b/).
// vi: chữ tiếng Việt thay vào index.html khi chạy tools/build-roles.js (theo khoá data-i18n).
// en: chữ tiếng Anh ghi đè I18N.en khi trang chạy trên trình duyệt.
// Sửa xong file này thì chạy lại: node tools/build-roles.js
var ROLE = {
    slug: 'ho-tro-b2b',
    title: 'Phạm Tấn Lan Anh · Chuyên viên Hỗ trợ Khách hàng B2B',
    description: 'Portfolio của Phạm Tấn Lan Anh, Chuyên viên Hỗ trợ Khách hàng B2B: hỗ trợ go-live cho 10 khách hàng doanh nghiệp, đào tạo hơn 100 người dùng phần mềm POS, thanh toán ngân hàng, chữ ký số.',
    cv: { vi: './new-cv/CV-Pham-Tan-Lan-Anh-Ho-tro-B2B-VI.pdf', en: './new-cv/CV-Pham-Tan-Lan-Anh-B2B-Support-EN.pdf' },
    vi: {
        'hero.typing': 'Tôi hỗ trợ <b>khách hàng B2B</b>',
        'hero.tagline': 'Tôi đồng hành cùng đối tác doanh nghiệp khi sử dụng phần mềm: tiếp nhận và xử lý yêu cầu đến khi giải quyết xong, hướng dẫn vận hành hệ thống và phối hợp với đội IT/Product để sản phẩm ngày càng tốt hơn.',
        'social.cv': 'Xem CV Chuyên viên Hỗ trợ Khách hàng B2B',
        'about.p1': 'Xin chào, tôi là <b>Lan Anh</b>, chuyên viên hỗ trợ khách hàng doanh nghiệp với hơn 1 năm kinh nghiệm đồng hành cùng hợp tác xã và hộ kinh doanh sử dụng phần mềm POS, kế toán, thanh toán ngân hàng và chữ ký số.',
        'about.p2': 'Tôi đã hỗ trợ go-live cho 10 khách hàng, đào tạo hơn 100 người dùng, soạn hướng dẫn sử dụng và theo dõi từng vướng mắc của khách hàng đến khi được giải quyết.',
        'about.p3': 'Vì kiêm vai trò BA và QA, tôi hiểu sản phẩm từ bên trong: mô tả lỗi cho đội phát triển kèm bước tái hiện rõ ràng, kiểm tra lại sau khi sửa và chuyển phản hồi của khách hàng thành đề xuất cải tiến.',
        'about.p4': 'Song song, tôi viết hơn 2.500 test case cho các luồng bán hàng, kho, khuyến mãi, thanh toán và hóa đơn điện tử, nên nhận diện nguyên nhân sự cố nhanh hơn.',
        'about.cv': 'CV Hỗ trợ Khách hàng B2B',
        'about.hlTitle': 'Nghiệp vụ tôi hỗ trợ khách hàng',
        'services.s1Title': 'Theo đến khi giải quyết xong',
        'services.s1Text': 'Mỗi yêu cầu được làm rõ nguyên nhân, hướng dẫn cách xử lý và theo dõi đến khi khách hàng xác nhận ổn. Lỗi của hệ thống được ghi nhận trên Jira và kiểm tra lại trước khi phản hồi.',
        'services.s2Title': 'Giải quyết tận gốc thay vì xử lý từng lần',
        'services.s2Text': 'Thấy chủ cửa hàng phải kiểm tra tiền về thủ công mỗi ngày, tôi đề xuất đối soát tự động: tiền về khớp đơn thì đơn tự chuyển sang Đã thanh toán, vấn đề không còn lặp lại.',
        'services.s3Title': 'Hướng dẫn bằng ngôn ngữ của người dùng',
        'services.s3Text': 'Chưa có nền tảng kế toán hay thuế, tôi nghiên cứu quy định hóa đơn điện tử cho hộ kinh doanh và chuyển thành hướng dẫn từng bước mà người không chuyên làm theo được.',
        'services.footer': 'Bạn đang tìm một chuyên viên hỗ trợ hiểu sản phẩm, đồng hành cùng đối tác đến khi vấn đề được giải quyết? <a href="#touch">Liên hệ với tôi!</a>',
        'exp.kasDetail': 'Phụ trách 3 sản phẩm: nền tảng POS cho bán lẻ và F&amp;B, tích hợp thanh toán VPBank cho Liên minh Hợp tác xã, và KSign (chữ ký số, hợp đồng điện tử). Hỗ trợ go-live cho 10 khách hàng, đào tạo hơn 100 thành viên hợp tác xã, tiếp nhận và theo dõi vướng mắc đến khi giải quyết, phối hợp với đội phát triển xử lý lỗi; đặc tả yêu cầu và viết hơn 2.500 test case.',
        'work.lead': 'Ba sản phẩm tôi phụ trách và hỗ trợ khách hàng ở Công ty KAS. Mỗi dự án có bối cảnh, việc tôi làm và sơ đồ các luồng nghiệp vụ chính.',
        'pos.role': 'Phụ trách nghiệp vụ và hỗ trợ khách hàng trong nhóm 5 người: đào tạo, hỗ trợ go-live, tài liệu người dùng, xử lý vướng mắc cùng đội phát triển.',
        'skills.lead': 'Hỗ trợ khách hàng dựa trên nền tảng nghiệp vụ và kiểm thử: hiểu sản phẩm đủ sâu để giải quyết đúng vấn đề.',
        'touch.desc': 'Tôi đang tìm vị trí Chuyên viên Hỗ trợ Khách hàng B2B để đồng hành cùng đối tác doanh nghiệp. Không thích điền form? Gửi <a href="mailto:phamtanlananh0810@gmail.com">email</a> cho tôi nhé.',
    },
    en: {
        'meta.title': 'Pham Tan Lan Anh · B2B Customer Support Executive',
        'meta.description': 'Portfolio of Pham Tan Lan Anh, B2B Customer Support Executive: go-live support for 10 business customers and 100+ users trained on POS software, bank payments and digital signature.',
        'hero.typing': "I'm a <b>B2B Support Executive</b>",
        'hero.tagline': 'I stand by business partners as they use the software: handling every request until it is resolved, guiding them through the system and working with IT/Product to make the product better.',
        'social.cv': 'View B2B Customer Support Executive CV',
        'about.p1': "Hi, I'm <b>Lan Anh</b>, a B2B customer support executive with over a year of experience helping cooperatives and household businesses run POS, accounting, bank payment and digital signature software.",
        'about.p2': 'I have supported go-live for 10 customers, trained 100+ users, written user guides and followed every customer issue through to resolution.',
        'about.p3': 'Because I also work as the BA and QA, I know the product from the inside: I describe defects to developers with clear steps, recheck them after the fix and turn customer feedback into improvement proposals.',
        'about.p4': 'I have also written 2,500+ test cases for sales, inventory, promotions, payments and e-invoicing, which helps me find the cause of an issue faster.',
        'about.cv': 'B2B Customer Support CV',
        'about.hlTitle': 'Areas I support customers in',
        'services.s1Title': 'Following through to resolution',
        'services.s1Text': 'Every request gets its cause clarified, a guided fix and follow-up until the customer confirms it works. System defects are logged in Jira and rechecked before I reply.',
        'services.s2Title': 'Fixing the root cause, not just the ticket',
        'services.s2Text': 'Seeing store owners check incoming money by hand every day, I proposed automatic reconciliation: when money matches an order, the order moves to Paid on its own, and the problem stops coming back.',
        'services.s3Title': "Guiding in the user's language",
        'services.s3Text': 'With no accounting or tax background, I studied the e-invoicing rules for household businesses and turned them into step-by-step guides that non-specialists can follow.',
        'services.footer': 'Looking for a support executive who knows the product and stays with partners until the issue is solved? <a href="#touch">Contact me!</a>',
        'exp.kasDetail': 'Owning three products: a POS platform for retail and F&amp;B, VPBank payment integration for a Cooperative Alliance, and KSign (digital signature, e-contracts). Supported go-live for 10 customers, trained 100+ cooperative members, handled and followed up customer issues to resolution and worked with developers on fixes; also wrote specifications and 2,500+ test cases.',
        'work.lead': 'Three products I own and support customers on at KAS Company. Each comes with its context, what I did and diagrams of the key business flows.',
        'pos.role': 'Business and customer support owner in a team of five: training, go-live support, user documentation, resolving issues with developers.',
        'skills.lead': 'Customer support built on business analysis and testing: knowing the product well enough to solve the right problem.',
        'touch.desc': 'I am looking for a B2B Customer Support Executive role where I can stand by business partners. Don’t like forms? Send me an <a href="mailto:phamtanlananh0810@gmail.com">email</a>.',
    },
    // Thẻ hỗ trợ khách hàng lên đầu; thẻ thứ hai gộp phân tích nghiệp vụ và kiểm thử
    skills: function (base) {
        var support = {
            group: ['Hỗ trợ khách hàng B2B', 'B2B customer support'],
            role: ['Xử lý yêu cầu · Hướng dẫn · Phối hợp IT', 'Requests · Guidance · IT liaison'],
            icon: 'bx-support',
            color: 'pink',
            sections: [
                { title: ['Xử lý yêu cầu', 'Request handling'], items: [['Tiếp nhận, làm rõ vấn đề', 'Intake, clarification'], ['Theo dõi đến khi giải quyết', 'Follow-up to resolution']] },
                { title: ['Hướng dẫn đối tác', 'Partner guidance'], items: [['Đào tạo người dùng', 'User training'], ['Hỗ trợ go-live', 'Go-live support'], ['Hướng dẫn sử dụng', 'User guides'], ['Release note', 'Release notes']] },
                { title: ['Phối hợp IT/Product', 'IT/Product liaison'], items: [['Báo lỗi, kiểm tra lại', 'Defect report, recheck'], ['Đề xuất cải tiến', 'Improvement proposals']] },
            ],
        };
        var ba = Object.assign({}, base[0], {
            group: ['Nghiệp vụ & kiểm thử', 'Business & testing'],
            role: ['Hiểu sản phẩm từ bên trong', 'Knowing the product inside out'],
            color: 'purple',
            sections: base[0].sections.concat([
                { title: ['Kiểm thử', 'Testing'], items: [['Thiết kế test case', 'Test case design'], ['Chức năng, hồi quy', 'Functional, regression'], ['UAT', 'UAT']] },
            ]),
        });
        return [support, ba].concat(base.slice(2));
    },
};

if (typeof I18N !== 'undefined') Object.assign(I18N.en, ROLE.en);
if (typeof module !== 'undefined') module.exports = ROLE;
