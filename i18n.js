// Chuyển ngôn ngữ VI / EN.
// Tiếng Việt là nội dung gốc trong index.html; bản tiếng Anh nằm trong I18N.en, theo khoá data-i18n.
//   data-i18n="key"       thay nội dung (cho phép thẻ <b>, <a>, <br>)
//   data-i18n-aria="key"  thay aria-label
//   data-i18n-alt="key"   thay alt của ảnh
//   data-href-en="url"    đổi link khi xem tiếng Anh

const I18N = {
    en: {
        'meta.title': 'Pham Tan Lan Anh · Business Analyst · QA / QC',
        'meta.description': 'Portfolio of Pham Tan Lan Anh, Business Analyst and QA / QC: POS for retail and F&B, bank payment integration, digital signature.',

        'nav.label': 'Navigation',
        'role.label': 'Portfolio by role',
        'role.impl': 'Implementation',
        'role.support': 'B2B Support',
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.services': 'How I work',
        'nav.experience': 'Experience',
        'nav.work': 'Projects',
        'nav.skills': 'Skills',
        'nav.contact': 'Contact',
        'nav.copyright': '&#169; 2026 Pham Tan Lan Anh',

        'hero.name': 'Pham Tan Lan Anh',
        'hero.portrait': 'Portrait of Pham Tan Lan Anh',
        'hero.typing': "I'm a <b>Business Analyst &amp; QC</b>",
        'hero.tagline': 'I turn complex operations such as inventory, promotions, accounting, bank payments and digital signing into clear specifications and precise test cases: developers can build them, QC can test them, users can follow them.',
        'hero.contact': 'Contact me',
        'hero.work': 'See projects',
        'social.email': 'Send an email',
        'social.phone': 'Call',
        'social.cv': 'View Business Analyst CV',

        'about.title': 'About Me',
        'about.p1': "Hi, I'm <b>Lan Anh</b>, a Business Analyst with over a year of experience delivering POS software for retail and F&amp;B, accounting for household businesses, bank payment integration and digital signing.",
        'about.p2': 'As the only BA in a cross-functional team of five, I own three products from discovery through go-live and define the work myself rather than waiting to be assigned.',
        'about.p3': 'My Data Science engineering background lets me work with SQL, read partner API flows and run UAT end to end.',
        'about.p4': 'Alongside the BA role I also do QC: 2,500+ test cases for money-sensitive flows such as inventory, promotions, payments, e-invoicing and digital signature, with functional, regression and UAT testing before every release.',
        'about.cv': 'Business Analyst CV',
        'about.hlTitle': 'Areas I have specified',
        'about.hl1': 'Inventory: goods receipt, issue, transfers, BOM-based consumption',
        'about.hl2': 'Promotions: vouchers, flash sales, combos',
        'about.hl3': 'Cash book, receivables, household-business accounting',
        'about.hl4': 'Tax and e-invoicing',
        'about.hl5': 'Bank payments and automatic reconciliation',
        'about.hl6': 'Digital signature and e-contracts',
        'about.stat1': 'Products owned',
        'about.stat2': 'Test cases written',
        'about.stat3': 'Customers live',
        'about.stat4': 'Users trained',

        'services.title': 'How I Work',
        'services.s1Title': 'Finding the real problem behind the request',
        'services.s1Text': "Asked to integrate a bank API, I found the merchant's real pain was checking incoming money by hand every day, and proposed automatic reconciliation: when a transfer matches an order, the order moves to Paid on its own.",
        'services.s2Title': 'Owning the whole line',
        'services.s2Text': 'As the only BA in a cross-functional team of five, I handle three products from discovery to go-live and define the work myself rather than waiting to be assigned.',
        'services.s3Title': 'Picking up a new domain from zero',
        'services.s3Text': 'With no accounting or tax background, I worked through every e-invoicing regulation for household businesses and turned it into rules developers could build and non-accountants could follow.',
        'services.footer': 'Looking for a proactive BA or QC who sees things through from discovery and testing to go-live? <a href="#touch">Contact me!</a>',

        'exp.title': 'Experience',
        'exp.kasTime': '08/2025 – 11/2026',
        'exp.kasCompany': 'KAS Company',
        'exp.kasDetail': 'The only BA in a team of five, owning three products: a POS platform for retail and F&amp;B, VPBank payment integration for a Cooperative Alliance, and KSign (digital signature, e-contracts). I write specifications and 2,500+ test cases, run functional, regression and UAT testing, log defects in Jira, produce documentation and supported go-live for 10 customers.',
        'exp.tadaRole': 'Product Owner Intern',
        'exp.tadaDetail': 'Built and prioritised the product backlog for website and e-commerce projects so the team stayed on the highest-value features. Gathered stakeholder requirements, wrote business documents and ran UAT before release; tracked progress through meeting minutes, task boards and regular reports.',
        'exp.ibtRole': 'Data Analyst Intern',
        'exp.ibtCompany': 'IBT, Vietnam National University HCMC',
        'exp.ibtDetail': 'Analysed the performance and investment potential of S&amp;P 500 companies from income statements, balance sheets and cash flow statements. Collected and cleaned data with Python, applied statistical and forecasting models and presented investment recommendations.',
        'exp.eduDegree': "Engineer's Degree in Data Science",
        'exp.eduSchool': 'Industrial University of Ho Chi Minh City',
        'exp.eduDetail': 'A data background that lets me work with SQL, read partner API flows and analyse figures when specifying business requirements.',
        'exp.langTime': 'Languages',
        'exp.langTitle': 'Vietnamese · English',
        'exp.langDetail': 'Vietnamese: native. English: intermediate, enough to read partner API documentation and specifications.',
        'exp.docsTime': 'Documents I write',
        'exp.docAcceptance': 'Acceptance criteria',
        'exp.docTests': 'Test cases',
        'exp.docBugs': 'Defect reports',
        'exp.docGuides': 'User guides',
        'exp.docRelease': 'Release notes',

        'work.title': 'Selected Projects',
        'work.lead': 'Three products I own at KAS Company. Each comes with its context, what I did and diagrams of the key business flows.',
        'work.filterAll': 'All',
        'work.filterPos': 'POS &amp; Retail',
        'work.filterEsign': 'Digital signature',
        'work.hint': "<i class='bx bx-pointer' aria-hidden=\"true\"></i>Hover (or tap) a stall to step inside, click it to see the project",
        'work.listLabel': 'Open project details',

        'case.context': 'Context',
        'case.role': 'My role',
        'case.results': 'Results',
        'case.did': 'What I did',
        'case.metaKas': 'KAS Company · Business Analyst / QA',
        'flow.yes': 'Yes',
        'flow.no': 'No',

        'pos.tag': 'POS · Retail &amp; F&amp;B',
        'pos.meta': 'KAS Company · 08/2025 – 11/2026 · Business Analyst / QA',
        'pos.title': 'POS platform for retail and F&amp;B',
        'pos.desc': "The company's core product: sales software for retail stores, F&amp;B outlets and household businesses, with inventory, promotions, cash book, receivables and e-invoicing. I own the product's requirements from discovery and specification through acceptance and go-live.",
        'pos.context': 'One system has to sell, manage stock, promotions and receivables, and issue compliant invoices for household businesses.',
        'pos.role': 'The only BA in a team of five, also doing QA: specifications, test cases, user documentation and go-live support.',
        'pos.results': '<b>2,500+</b> test cases · <b>10</b> customers live · <b>100+</b> cooperative members trained.',
        'pos.did1': '<b>Inventory:</b> goods receipt, goods issue, warehouse transfers; production and subcontracting against a bill of materials, where a production order deducts raw material stock and creates finished goods.',
        'pos.did2': '<b>Promotions:</b> vouchers, flash sales and combos with stacking rules, eligibility conditions and checkout edge cases, so overlapping campaigns still produce a predictable result.',
        'pos.did3': '<b>Finance and accounting:</b> cash book receipts and payments, customer receivables and simplified accounting for household businesses.',
        'pos.did4': '<b>Tax and e-invoicing:</b> learned the regulations from zero and specified how household businesses issue invoices straight from the POS while staying compliant.',
        'pos.did5': '<b>Testing:</b> wrote 2,500+ test cases from requirements, business rules and acceptance criteria, covering happy paths, boundary values and edge cases; ran functional, regression and UAT cycles on staging and production; logged defects in Jira (steps, expected vs actual, evidence, severity) and retested every fix before release; verified stock figures with SQL.',
        'pos.did6': '<b>Rollout:</b> user guides, release notes and training material; go-live support for 10 customers. Drafted with ChatGPT and NotebookLM, then checked against real business rules.',
        'pos.bomTitle': 'Production against the bill of materials',
        'pos.bomDesc': 'A production or subcontracting order takes the BOM as input, deducts the matching raw material stock and then creates finished goods in the warehouse.',
        'pos.bomN1': 'Bill of materials (BOM)',
        'pos.bomN2': 'Production or subcontracting order',
        'pos.bomN3': 'Deduct raw material stock',
        'pos.bomN4': 'Create finished goods in stock',
        'pos.bomInput': 'input',
        'pos.bomNote': 'One order updates both sides of stock at once: raw materials go down, finished goods go up.',
        'pos.qaTitle': 'Test cycle before every release',
        'pos.qaDesc': 'Test cases run through functional, regression and UAT testing. Defects are logged and retested; only when none remain do we release, go live and train users.',
        'pos.qaN1': 'Write test cases',
        'pos.qaN2': 'Functional, regression testing',
        'pos.qaN3': 'UAT on staging, production',
        'pos.qaN4': 'Defects left?',
        'pos.qaN5': 'Log defect, retest',
        'pos.qaN6': 'Release, go-live, training',
        'pos.qaNote': 'Every defect is logged and retested until it passes, and only then released.',

        'vp.tag': 'Fintech · Bank integration',
        'vp.title': 'VPBank payment integration for a Cooperative Alliance',
        'vp.desc': 'Payments between the cooperative, its member household businesses and VPBank. Money moves both ways and many sales operations depend on it, so the flow has to be clear about who does what, when and with which data.',
        'vp.reqLabel': 'Initial request',
        'vp.req': 'Integrate the VPBank API.',
        'vp.problemLabel': 'The real problem',
        'vp.problem': 'Merchants checked incoming money by hand every day.',
        'vp.solutionLabel': 'The solution I proposed',
        'vp.solution': 'Automatic reconciliation: when a transfer matches an order, the order moves to Paid on its own.',
        'vp.did1': 'Mapped the payment flow between the cooperative and its member household businesses, covering money moving both ways and the sales operations that depend on it.',
        'vp.did2': 'Defined automatic reconciliation to replace the daily manual check.',
        'vp.did3': "Designed onboarding: creating a household business under a cooperative automatically opens a VPBank account carrying that cooperative's referral code, so ownership is traceable from day one.",
        'vp.did4': 'Specified the handover of customer code and customer key used to initiate transactions and subscribe to transaction status and balance-change notifications.',
        'vp.reconTitle': 'Automatic reconciliation',
        'vp.reconDesc': 'Four parties, one lane each. When VPBank reports an incoming transfer, the POS matches it to an order and updates the status, so the merchant no longer checks by hand.',
        'vp.reconN1': 'Customer transfers money',
        'vp.reconN2': 'Balance-change notification',
        'vp.reconN3': 'Match transaction to order',
        'vp.reconN4': 'Order moves to Paid',
        'vp.reconN5': 'No more manual checks',
        'vp.laneCustomer': 'Customer',
        'vp.lanePos': 'POS system',
        'vp.laneMerchant': 'Merchant',
        'vp.viaApi': 'via API',
        'vp.onbTitle': 'Household business onboarding',
        'vp.onbDesc': 'A bank account is opened as soon as the household business is created, already tagged with a referral code that shows which cooperative it belongs to.',
        'vp.onbN1': 'Create household business under a cooperative',
        'vp.onbN2': 'Automatically open a VPBank account',
        'vp.onbN3': "Attach the cooperative's referral code",
        'vp.onbN4': 'Hand over customer code and customer key',
        'vp.onbN5': 'Initiate transactions, receive notifications',

        'ks.tag': 'E-signature · Digital signature',
        'ks.title': 'KSign: digital signature and e-contracts',
        'ks.desc': 'The contract signing flow between the cooperative and its members, from draft to completed document. The two signers carry different levels of risk, so each is authenticated in its own way.',
        'ks.memberLabel': 'Cooperative members',
        'ks.member': 'E-signature with two-step email OTP',
        'ks.coopLabel': 'The cooperative',
        'ks.coop': 'USB token and remote signing through an HSM',
        'ks.did1': 'Analysed the contract signing flow between the cooperative and its members, from draft to completed document.',
        'ks.did2': 'Specified two authentication methods matched to two risk levels.',
        'ks.did3': 'Tested the full signing journey: invitation, authentication, signature placement, storage of signed documents and the audit log.',
        'ks.flowTitle': 'Contract signing flow',
        'ks.flowDesc': 'After the invitation, the flow branches by signer: members take the upper path, the cooperative the lower one. Both paths meet at signature placement, then the document is stored and logged before it is complete.',
        'ks.n1': 'Contract draft',
        'ks.n2': 'Send signing invitation',
        'ks.n3': 'Who signs?',
        'ks.n4': '<span><b>Auth level 1</b><br>E-signature, two-step email OTP</span>',
        'ks.n5': '<span><b>Auth level 2</b><br>USB token and remote HSM signing</span>',
        'ks.n6': 'Place signature',
        'ks.n7': 'Store signed document',
        'ks.n8': 'Write audit log',
        'ks.n9': 'Contract completed',
        'ks.branchMember': 'Member',
        'ks.branchCoop': 'Cooperative',
        'ks.note': '<b>Two risk levels, two ways to authenticate:</b> members sign electronically with two-step email OTP; the cooperative signs with a USB token and remotely through an HSM.',

        'skills.title': 'Skills',
        'skills.lead': 'Two roles on the same products: specifying the business rules and testing what I specified.',

        'touch.title': 'Contact',
        'touch.heading': "Let's talk about working together!",
        'touch.desc': 'I am looking for a Business Analyst or QA / QC role where I can keep working on products with real business logic. Don’t like forms? Send me an <a href="mailto:phamtanlananh0810@gmail.com">email</a>.',
        'touch.address': 'An Nhon Ward, Ho Chi Minh City',
        'touch.name': 'Name',
        'touch.message': 'Message',
        'touch.send': 'Send message',
        'touch.hint': 'The send button opens your email app with your message filled in.',
    },
};

const i18n = {
    lang: 'vi',
    originals: new Map(),

    // Lưu nội dung tiếng Việt gốc của một phần tử trước lần đổi đầu tiên
    original(el, kind) {
        if (!this.originals.has(el)) this.originals.set(el, {});
        const store = this.originals.get(el);
        if (!(kind in store)) {
            store[kind] =
                kind === 'html' ? el.innerHTML :
                kind === 'href' ? el.getAttribute('href') :
                el.getAttribute(kind);
        }
        return store[kind];
    },

    text(key) {
        return this.lang === 'en' ? I18N.en[key] : undefined;
    },

    apply(lang) {
        this.lang = lang === 'en' ? 'en' : 'vi';
        const en = this.lang === 'en';
        document.documentElement.lang = this.lang;

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const vi = this.original(el, 'html');
            const value = en ? I18N.en[el.dataset.i18n] : undefined;
            el.innerHTML = value !== undefined ? value : vi;
        });

        const attrs = [['data-i18n-aria', 'aria-label'], ['data-i18n-alt', 'alt']];
        attrs.forEach(([marker, attr]) => {
            document.querySelectorAll(`[${marker}]`).forEach((el) => {
                const vi = this.original(el, attr);
                const value = en ? I18N.en[el.getAttribute(marker)] : undefined;
                el.setAttribute(attr, value !== undefined ? value : vi);
            });
        });

        document.querySelectorAll('[data-href-en]').forEach((el) => {
            const vi = this.original(el, 'href');
            el.setAttribute('href', en ? el.dataset.hrefEn : vi);
        });

        const meta = document.querySelector('meta[name="description"]');
        if (!this.viTitle) {
            this.viTitle = document.title;
            this.viDescription = meta ? meta.content : '';
        }
        document.title = en ? I18N.en['meta.title'] : this.viTitle;
        if (meta) meta.content = en ? I18N.en['meta.description'] : this.viDescription;

        document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
            const active = btn.dataset.lang === this.lang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active);
        });

        try {
            localStorage.setItem('lang', this.lang);
        } catch (e) {
            // Trình duyệt chặn lưu trữ: vẫn đổi được, chỉ không nhớ lựa chọn
        }

        document.dispatchEvent(new CustomEvent('languagechange', { detail: this.lang }));
    },

    // Ưu tiên ?lang=en trên URL, sau đó là lựa chọn đã lưu, mặc định tiếng Việt
    initialLang() {
        const fromUrl = new URLSearchParams(window.location.search).get('lang');
        if (fromUrl === 'en' || fromUrl === 'vi') return fromUrl;
        try {
            return localStorage.getItem('lang') || 'vi';
        } catch (e) {
            return 'vi';
        }
    },

    start() {
        document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
            btn.onclick = () => this.apply(btn.dataset.lang);
        });
        const lang = this.initialLang();
        if (lang !== 'vi') this.apply(lang);
    },
};
