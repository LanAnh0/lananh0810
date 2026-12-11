const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

// skill
const skillContainer = $('.technologies__container');

// recent work (case study)
const filterButtons = $$('.recentWork__filter');
const caseCards = $$('.case-card');

// animated
const listElementCount = $$('.counter');

// Mỗi chữ có bản tiếng Việt [0] và tiếng Anh [1]
const app = {
    // Hai thẻ vai trò (BA, QA / QC) nằm hàng trên; công cụ và lĩnh vực là thẻ gọn ở hàng dưới
    skills: [
        {
            group: ['Phân tích nghiệp vụ', 'Business analysis'],
            role: ['Business Analyst', 'Business Analyst'],
            icon: 'bx-sitemap',
            color: 'purple',
            sections: [
                {
                    title: ['Khơi gợi yêu cầu', 'Elicitation'],
                    items: [
                        ['Khơi gợi, làm rõ yêu cầu', 'Requirement elicitation'],
                        ['As-Is / To-Be', 'As-Is / To-Be'],
                    ],
                },
                {
                    title: ['Đặc tả', 'Specification'],
                    items: [
                        ['BRD, SRS, user story', 'BRD, SRS, user stories'],
                        ['Quy tắc nghiệp vụ', 'Business rules'],
                        ['Tiêu chí chấp nhận', 'Acceptance criteria'],
                    ],
                },
                {
                    title: ['Mô hình hóa', 'Modelling'],
                    items: [
                        ['Luồng quy trình, dữ liệu', 'Process and data flows'],
                        ['Phân tích API bên thứ ba', 'Third-party API analysis'],
                    ],
                },
            ],
        },
        {
            group: ['QA / QC & triển khai', 'QA / QC & rollout'],
            role: ['Kiểm thử thủ công · 2.500+ test case', 'Manual testing · 2,500+ test cases'],
            icon: 'bx-check-shield',
            color: 'pink',
            sections: [
                {
                    title: ['Thiết kế test', 'Test design'],
                    items: [
                        ['Thiết kế test case', 'Test case design'],
                        ['Phân vùng tương đương', 'Equivalence'],
                        ['Giá trị biên', 'Boundary'],
                        ['Bảng quyết định', 'Decision table'],
                    ],
                },
                {
                    title: ['Thực thi & theo dõi lỗi', 'Execution & defects'],
                    items: [
                        ['Chức năng, hồi quy', 'Functional, regression'],
                        ['Smoke / Sanity', 'Smoke / Sanity'],
                        ['UAT', 'UAT'],
                        ['Kiểm thử khám phá', 'Exploratory'],
                        ['Báo lỗi, kiểm thử lại', 'Defect report, retest'],
                        ['Đối chiếu SQL', 'SQL data checks'],
                    ],
                },
                {
                    title: ['Triển khai', 'Rollout'],
                    items: [
                        ['Hướng dẫn sử dụng', 'User guides'],
                        ['Đào tạo, go-live', 'Training, go-live'],
                    ],
                },
            ],
        },
        {
            group: ['Công cụ', 'Tools'],
            color: 'yellow',
            compact: true,
            sections: [
                {
                    title: ['Quản lý', 'Management'],
                    items: [
                        ['Jira', 'Jira'],
                        ['Agile / Scrum', 'Agile / Scrum'],
                        ['Figma', 'Figma'],
                        ['Draw.io', 'Draw.io'],
                    ],
                },
                {
                    title: ['Dữ liệu, API', 'Data, API'],
                    items: [
                        ['SQL', 'SQL'],
                        ['Postman', 'Postman'],
                        ['Python', 'Python'],
                        ['Power BI', 'Power BI'],
                        ['Excel', 'Excel'],
                    ],
                },
                {
                    title: ['AI', 'AI'],
                    items: [
                        ['ChatGPT', 'ChatGPT'],
                        ['NotebookLM', 'NotebookLM'],
                    ],
                },
            ],
        },
        {
            group: ['Lĩnh vực', 'Domains'],
            color: 'teal',
            compact: true,
            sections: [
                {
                    title: ['Bán hàng', 'Sales'],
                    items: [
                        ['POS, bán lẻ', 'POS, retail'],
                        ['F&B', 'F&B'],
                        ['Khuyến mãi', 'Promotions'],
                        ['Kho, định mức BOM', 'Inventory, BOM'],
                    ],
                },
                {
                    title: ['Tài chính', 'Finance'],
                    items: [
                        ['Kế toán, công nợ', 'Accounting, receivables'],
                        ['Hóa đơn điện tử, thuế', 'E-invoicing, tax'],
                        ['Cổng thanh toán', 'Payment gateway'],
                    ],
                },
                {
                    title: ['Bảo mật', 'Security'],
                    items: [
                        ['Chữ ký số, HSM', 'Digital signature, HSM'],
                    ],
                },
            ],
        },
    ],

    langIndex: function () {
        return i18n.lang === 'en' ? 1 : 0;
    },

    escape: function (text) {
        return text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    },

    // render skills: mỗi thẻ gồm tiêu đề (kèm icon, vai trò nếu có) và các nhóm nhỏ, mỗi nhóm một dãy chip
    renderSkills: function (skills) {
        const l = this.langIndex();
        const htmls = skills.map((skill, index) => {
            const sections = skill.sections
                .map((section) => {
                    const chips = section.items
                        .map((item) => `<li class="skill__chip">${this.escape(item[l])}</li>`)
                        .join('');
                    return `
                        <div class="skill__section">
                            <p class="skill__sub">${this.escape(section.title[l])}</p>
                            <ul>${chips}</ul>
                        </div>
                    `;
                })
                .join('');
            const icon = skill.icon
                ? `<span class="skill__icon"><i class='bx ${skill.icon}' aria-hidden="true"></i></span>`
                : '';
            const role = skill.role
                ? `<p class="skill__role">${this.escape(skill.role[l])}</p>`
                : '';
            const variant = skill.compact ? 'skill__group--compact' : 'skill__group--role';
            return `
                <div class="skill__group skill__group--${skill.color} ${variant} zoom onScroll" data-index="${index}">
                    <div class="skill__head">
                        ${icon}
                        <div>
                            <h3>${this.escape(skill.group[l])}</h3>
                            ${role}
                        </div>
                    </div>
                    ${sections}
                </div>
            `;
        });
        skillContainer.innerHTML = htmls.join('');
    },

    // lọc case study theo data-category
    filterRecentWork: function () {
        filterButtons.forEach((button) => {
            button.onclick = () => {
                const filter = button.dataset.filter;
                filterButtons.forEach((other) => {
                    const active = other === button;
                    other.classList.toggle('is-active', active);
                    other.setAttribute('aria-pressed', active);
                });
                caseCards.forEach((card) => {
                    card.hidden =
                        filter !== 'all' && card.dataset.category !== filter;
                });
                checkAnimated();
            };
        });
    },

    // form liên hệ: mở ứng dụng email với nội dung đã điền
    contactForm: function () {
        const form = $('.touch__form form');
        if (!form) return;
        form.onsubmit = (event) => {
            event.preventDefault();
            const data = new FormData(form);
            const name = data.get('name');
            const email = data.get('email');
            const message = data.get('message');
            const subject = (i18n.lang === 'en'
                ? 'Message from your portfolio - '
                : 'Liên hệ từ portfolio - ') + name;
            const body = `${message}\n\n${name}\n${email}`;
            window.location.href =
                'mailto:phamtanlananh0810@gmail.com' +
                `?subject=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(body)}`;
        };
    },

    // đổi ngôn ngữ: vẽ lại kỹ năng và viết lại số theo kiểu của ngôn ngữ đó
    onLanguageChange: function () {
        document.addEventListener('languagechange', () => {
            this.renderSkills(this.skills);
            listElementCount.forEach((item) => {
                const number = item.querySelector('.number');
                number.innerText =
                    formatNumber(parseInt(number.dataset.target, 10)) +
                    (number.dataset.suffix || '');
            });
            checkAnimated();
        });
    },

    start: function () {
        // Trang portfolio theo vị trí (roles/*.js) có thể sắp xếp lại các thẻ kỹ năng
        if (window.ROLE && typeof window.ROLE.skills === 'function') this.skills = window.ROLE.skills(this.skills);
        this.renderSkills(this.skills);
        this.filterRecentWork();
        this.contactForm();
        this.onLanguageChange();
    },
};

function formatNumber(value) {
    return value.toLocaleString(i18n.lang === 'en' ? 'en-US' : 'vi-VN');
}

// ANIMATED
// Các phần tử render từ JS (skill) cũng cần hiệu ứng nên lấy lại danh sách mỗi lần kiểm tra
function handleElement(element) {
    const rect = element.getBoundingClientRect();
    // Lấy ra độ dài của màn hình
    const heightScreen = window.innerHeight;
    // Kiểm tra element có bên trong màn hình hay không
    if (!(rect.bottom < 0 || rect.top > heightScreen)) {
        element.classList.add('default');
    } else {
        element.classList.remove('default');
    }
}

function checkAnimated() {
    $$('.onScroll').forEach((element) => {
        handleElement(element);
    });
    countVisible();
    markCurrentNav();
}

window.addEventListener('scroll', checkAnimated, { passive: true });
window.addEventListener('resize', checkAnimated);
window.addEventListener('load', checkAnimated);

// COUNT ANIMATED: đếm từ 0 lên khi số liệu lần đầu xuất hiện
function count(element) {
    const number = element.querySelector('.number');
    const finish = parseInt(number.dataset.target, 10);
    const suffix = number.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        number.innerText = formatNumber(Math.round(finish * eased)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

function countVisible() {
    listElementCount.forEach((item) => {
        if (item.dataset.counted) return;
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            item.dataset.counted = 'true';
            count(item);
        }
    });
}

// Tô vàng icon menu của mục đang xem
const navLinks = $$('.navbar-nav a');
function markCurrentNav() {
    let current = null;
    navLinks.forEach((link) => {
        const section = $(link.getAttribute('href'));
        if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
            current = link;
        }
    });
    navLinks.forEach((link) => link.classList.toggle('is-current', link === current));
}

app.start();
i18n.start();
checkAnimated();
