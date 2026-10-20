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
    skills: [
        {
            group: ['Phân tích nghiệp vụ', 'Business analysis'],
            color: 'purple',
            items: [
                ['Khơi gợi, làm rõ yêu cầu', 'Requirement elicitation'],
                ['As-Is / To-Be', 'As-Is / To-Be'],
                ['BRD, SRS, user story', 'BRD, SRS, user stories'],
                ['Quy tắc nghiệp vụ', 'Business rules'],
                ['Tiêu chí chấp nhận', 'Acceptance criteria'],
                ['Luồng quy trình, dữ liệu', 'Process and data flows'],
                ['Phân tích API bên thứ ba', 'Third-party API analysis'],
            ],
        },
        {
            group: ['Kiểm thử & triển khai', 'QA & rollout'],
            color: 'pink',
            items: [
                ['Thiết kế test case', 'Test case design'],
                ['Theo dõi lỗi', 'Defect tracking'],
                ['Kiểm thử chức năng, hồi quy', 'Functional, regression testing'],
                ['UAT staging, production', 'UAT on staging, production'],
                ['Hướng dẫn sử dụng', 'User guides'],
                ['Đào tạo khách hàng', 'Customer training'],
                ['Hỗ trợ go-live', 'Go-live support'],
            ],
        },
        {
            group: ['Công cụ', 'Tools'],
            color: 'yellow',
            items: [
                ['Jira', 'Jira'],
                ['Figma', 'Figma'],
                ['Draw.io', 'Draw.io'],
                ['Postman', 'Postman'],
                ['SQL', 'SQL'],
                ['Python', 'Python'],
                ['Power BI', 'Power BI'],
                ['Excel', 'Excel'],
                ['Agile / Scrum', 'Agile / Scrum'],
                ['ChatGPT', 'ChatGPT'],
                ['NotebookLM', 'NotebookLM'],
            ],
        },
        {
            group: ['Lĩnh vực', 'Domains'],
            color: 'teal',
            items: [
                ['POS, bán lẻ', 'POS, retail'],
                ['F&B', 'F&B'],
                ['Kho, định mức BOM', 'Inventory, BOM'],
                ['Khuyến mãi', 'Promotions'],
                ['Kế toán, công nợ', 'Accounting, receivables'],
                ['Hóa đơn điện tử, thuế', 'E-invoicing, tax'],
                ['Cổng thanh toán', 'Payment gateway'],
                ['Chữ ký số, HSM', 'Digital signature, HSM'],
            ],
        },
    ],

    langIndex: function () {
        return i18n.lang === 'en' ? 1 : 0;
    },

    escape: function (text) {
        return text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    },

    // render skills
    renderSkills: function (skills) {
        const l = this.langIndex();
        const htmls = skills.map((skill, index) => {
            const chips = skill.items
                .map((item) => `<li class="skill__chip">${this.escape(item[l])}</li>`)
                .join('');
            return `
                <div class="skill__group skill__group--${skill.color} zoom onScroll" data-index="${index}">
                    <h3>${this.escape(skill.group[l])}</h3>
                    <ul>${chips}</ul>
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
