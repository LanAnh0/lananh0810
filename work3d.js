// Mục Dự án dạng 3D (three.js): một quầy tạp hóa, mỗi dự án là một gian hàng.
// Rê chuột (hoặc chạm) vào gian nào thì camera tiến vào gian đó; bấm vào gian thì camera bay sát bảng hiệu
// rồi mở bảng chi tiết, chính là thẻ case study có sẵn trong index.html.
// Không có WebGL hoặc không tải được three.js thì trang giữ nguyên danh sách thẻ như cũ.
(function () {
    const section = document.getElementById('recentWork');
    const stage = document.querySelector('.work3d');
    const container = section && section.querySelector('.recentWork__container');
    if (!section || !stage || !container || !window.THREE || !webglAvailable()) return;

    const THREE = window.THREE;
    const cards = Array.from(container.querySelectorAll('.case-card'));
    const canvas = stage.querySelector('.work3d__canvas');
    const list = stage.querySelector('.work3d__list');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Màu theo class case-card--purple / --yellow / --pink, giống phần đầu thẻ
    const SCHEMES = {
        purple: { soft: '#ECECFC', accent: '#5B5BD6', strong: '#4B4BC8', tagText: '#fff' },
        yellow: { soft: '#FEF5CF', accent: '#F9D74C', strong: '#8A6D00', tagText: '#2E2600' },
        pink: { soft: '#FFE4E8', accent: '#D92D42', strong: '#B3172A', tagText: '#fff' },
    };
    const WOOD = '#D9B38C';
    const WOOD_DARK = '#B88B62';

    // Kích thước gian hàng (đơn vị trong scene)
    const SW = 3.2; // bề rộng một gian
    const GAP = 0.2;
    const SHELF_TOP = 3.05;
    const SHELVES = [1.3, 2.0, 2.7];
    const SIGN = { w: 3, h: 1.3, y: 3.75, z: 0.32 };
    const COUNTER = { h: 1.05, d: 0.6, z: 0.95 };
    const AWNING_Y = 4.95;
    const BOARD_Y = 5.55;

    const LABELS = {
        vi: { open: 'Xem chi tiết', close: 'Đóng', store: 'Tiệm tạp hóa dự án', closed: 'Tạm đóng' },
        en: { open: 'View details', close: 'Close', store: 'The Project Store', closed: 'Closed' },
    };
    const label = (key) => LABELS[i18n.lang === 'en' ? 'en' : 'vi'][key];

    // RENDERER, CAMERA, ÁNH SÁNG
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.05, 100);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d4ec, 0.85));
    const sun = new THREE.DirectionalLight(0xffffff, 0.65);
    sun.position.set(-3, 8, 7);
    scene.add(sun);

    const materials = {};
    function mat(color, extra) {
        const key = color + JSON.stringify(extra || {});
        if (!materials[key]) {
            materials[key] = new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.65, metalness: 0.02 }, extra));
        }
        return materials[key];
    }

    function box(w, h, d, color) {
        return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
    }

    function canvasTexture(width, height) {
        const c = document.createElement('canvas');
        c.width = width;
        c.height = height;
        const texture = new THREE.CanvasTexture(c);
        texture.encoding = THREE.sRGBEncoding;
        texture.anisotropy = maxAniso;
        return texture;
    }

    // QUẦY HÀNG
    const store = new THREE.Group();
    scene.add(store);
    const count = cards.length;
    const totalW = count * SW + (count - 1) * GAP;
    const stallX = (i) => (i - (count - 1) / 2) * (SW + GAP);

    // Sàn và bóng đổ dưới quầy
    const floor = box(totalW + 0.8, 0.14, 2.6, '#E7E3F4');
    floor.position.set(0, -0.07, 0.55);
    store.add(floor);
    const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(totalW + 2.4, 3.6),
        new THREE.MeshBasicMaterial({ map: makeShadowTexture(), transparent: true, opacity: 0.22, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -0.15, 0.6);
    store.add(shadow);

    // Tường sau
    const wall = box(totalW + 0.5, AWNING_Y + 0.2, 0.12, '#F6F3FB');
    wall.position.set(0, (AWNING_Y + 0.2) / 2, -0.62);
    store.add(wall);

    // Mái hiên sọc hồng trắng, mép trước có viền tròn
    const awning = new THREE.Group();
    const stripeW = 0.4;
    const stripes = Math.ceil((totalW + 0.6) / stripeW);
    const tilt = 0.38;
    const awningDepth = 1.5;
    const frontY = AWNING_Y - Math.sin(tilt) * awningDepth / 2;
    const frontZ = 0.3 + Math.cos(tilt) * awningDepth / 2;
    const scallop = new THREE.CircleGeometry(stripeW / 2, 16, Math.PI, Math.PI);
    const bulbs = [];
    for (let i = 0; i < stripes; i++) {
        const x = (i - (stripes - 1) / 2) * stripeW;
        const color = i % 2 ? '#FFFFFF' : '#FF4C60';
        const stripe = box(stripeW, 0.05, awningDepth, color);
        stripe.position.set(x, AWNING_Y, 0.3);
        stripe.rotation.x = tilt;
        const edge = new THREE.Mesh(scallop, mat(color, { side: THREE.DoubleSide }));
        edge.position.set(x, frontY + 0.01, frontZ);
        awning.add(stripe, edge);
        // Dây đèn dưới mép mái
        if (i % 2 === 0) {
            const bulb = new THREE.Mesh(
                new THREE.SphereGeometry(0.055, 12, 8),
                new THREE.MeshStandardMaterial({ color: 0xFFE08A, emissive: 0xFFC53D, emissiveIntensity: 0.6 })
            );
            bulb.position.set(x, frontY - 0.15, frontZ - 0.02);
            bulb.userData.phase = i * 0.7;
            bulbs.push(bulb);
            awning.add(bulb);
        }
    }
    const wire = new THREE.Mesh(new THREE.BoxGeometry(totalW + 0.6, 0.012, 0.012), mat('#6E6B8F'));
    wire.position.set(0, frontY - 0.1, frontZ - 0.02);
    awning.add(wire);
    store.add(awning);

    // Bảng tên tiệm trên mái
    const boardTexture = canvasTexture(2048, 256);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(totalW * 0.62, totalW * 0.62 / 8), new THREE.MeshBasicMaterial({ map: boardTexture, transparent: true }));
    board.position.set(0, BOARD_Y, 0.2);
    const boardBack = box(totalW * 0.62 + 0.1, totalW * 0.62 / 8 + 0.1, 0.08, '#454360');
    boardBack.position.set(0, BOARD_Y, 0.15);
    store.add(boardBack, board);

    // Sản phẩm: hộp, lon, hũ, chai với màu của từng dự án
    const productGeometries = {
        box: new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0),
        can: new THREE.CylinderGeometry(0.5, 0.5, 1, 18).translate(0, 0.5, 0),
        neck: new THREE.CylinderGeometry(0.22, 0.4, 0.5, 14).translate(0, 0.25, 0),
    };

    function product(type, colors, rnd) {
        const g = new THREE.Group();
        const main = colors[Math.floor(rnd() * colors.length)];
        const second = colors[Math.floor(rnd() * colors.length)];
        let width = 0.3;
        if (type === 'box') {
            const w = 0.24 + rnd() * 0.16;
            const h = 0.3 + rnd() * 0.22;
            const b = new THREE.Mesh(productGeometries.box, mat(main));
            b.scale.set(w, h, 0.24);
            const band = new THREE.Mesh(productGeometries.box, mat(second));
            band.scale.set(w + 0.005, h * 0.3, 0.245);
            band.position.y = h * 0.4;
            g.add(b, band);
            width = w;
        } else if (type === 'can') {
            const h = 0.24 + rnd() * 0.08;
            const c = new THREE.Mesh(productGeometries.can, mat(main));
            c.scale.set(0.2, h, 0.2);
            const sticker = new THREE.Mesh(productGeometries.can, mat('#FFFFFF'));
            sticker.scale.set(0.205, h * 0.4, 0.205);
            sticker.position.y = h * 0.3;
            g.add(c, sticker);
            width = 0.2;
        } else if (type === 'jar') {
            const j = new THREE.Mesh(productGeometries.can, mat(main, { roughness: 0.3 }));
            j.scale.set(0.26, 0.28, 0.26);
            const lid = new THREE.Mesh(productGeometries.can, mat(second));
            lid.scale.set(0.27, 0.06, 0.27);
            lid.position.y = 0.28;
            g.add(j, lid);
            width = 0.27;
        } else {
            const h = 0.3 + rnd() * 0.08;
            const b = new THREE.Mesh(productGeometries.can, mat(main, { roughness: 0.3 }));
            b.scale.set(0.17, h, 0.17);
            const neck = new THREE.Mesh(productGeometries.neck, mat(main, { roughness: 0.3 }));
            neck.scale.set(0.17, 0.3, 0.17);
            neck.position.y = h;
            const cap = new THREE.Mesh(productGeometries.can, mat(second));
            cap.scale.set(0.08, 0.05, 0.08);
            cap.position.y = h + 0.15;
            g.add(b, neck, cap);
            width = 0.17;
        }
        g.userData.width = width;
        return g;
    }

    // CÁC GIAN HÀNG
    const tiles = cards.map((card, index) => {
        const color = (card.className.match(/case-card--(\w+)/) || [])[1];
        const scheme = SCHEMES[color] || SCHEMES.purple;
        const title = card.querySelector('.case-card__title');
        title.id = title.id || `case-title-${index + 1}`;
        const rnd = seeded(index * 97 + 13);

        const group = new THREE.Group();
        group.position.x = stallX(index);

        // Khung kệ: lưng kệ, hai cột, các tầng
        const back = box(SW - 0.1, SHELF_TOP, 0.06, scheme.soft);
        back.position.set(0, SHELF_TOP / 2, -0.5);
        group.add(back);
        [-1, 1].forEach((side) => {
            const post = box(0.1, SHELF_TOP + 0.05, 0.9, WOOD_DARK);
            post.position.set(side * (SW / 2 - 0.05), (SHELF_TOP + 0.05) / 2, -0.08);
            group.add(post);
        });
        const top = box(SW, 0.08, 0.95, WOOD_DARK);
        top.position.set(0, SHELF_TOP + 0.04, -0.08);
        group.add(top);

        const items = [];
        const palette = [scheme.accent, scheme.strong, scheme.soft, '#FFFFFF', '#FFD15C', '#6EE7B7', '#C7C7F5', '#FF8FA0'];
        const types = ['box', 'can', 'jar', 'bottle'];
        SHELVES.forEach((y) => {
            const shelf = box(SW - 0.2, 0.06, 0.8, WOOD);
            shelf.position.set(0, y, -0.1);
            group.add(shelf);
            let x = -SW / 2 + 0.22;
            while (true) {
                const item = product(types[Math.floor(rnd() * types.length)], palette, rnd);
                const w = item.userData.width;
                if (x + w > SW / 2 - 0.2) break;
                item.position.set(x + w / 2, y + 0.03, -0.25 + rnd() * 0.35);
                item.rotation.y = (rnd() - 0.5) * 0.5;
                item.userData.baseY = item.position.y;
                item.userData.delay = (x + SW / 2) * 0.08 + (2.7 - y) * 0.1;
                group.add(item);
                items.push(item);
                x += w + 0.06 + rnd() * 0.08;
            }
        });

        // Quầy phía trước, mặt quầy in số thứ tự
        const counter = box(SW - 0.2, COUNTER.h, COUNTER.d, WOOD);
        counter.position.set(0, COUNTER.h / 2, COUNTER.z);
        const counterTop = box(SW - 0.1, 0.07, COUNTER.d + 0.1, WOOD_DARK);
        counterTop.position.set(0, COUNTER.h + 0.035, COUNTER.z);
        const frontTexture = canvasTexture(1000, 340);
        const front = new THREE.Mesh(
            new THREE.PlaneGeometry(SW - 0.3, COUNTER.h - 0.12),
            new THREE.MeshBasicMaterial({ map: frontTexture })
        );
        front.position.set(0, COUNTER.h / 2, COUNTER.z + COUNTER.d / 2 + 0.003);
        group.add(counter, counterTop, front);

        // Món nhỏ trên mặt quầy
        const jar = product('jar', palette, rnd);
        jar.position.set(-SW / 2 + 0.5, COUNTER.h + 0.07, COUNTER.z);
        const bottle = product('bottle', palette, rnd);
        bottle.position.set(SW / 2 - 0.45, COUNTER.h + 0.07, COUNTER.z - 0.05);
        group.add(jar, bottle);

        // Bảng hiệu treo từ mái
        const signTexture = canvasTexture(1000, Math.round(1000 * SIGN.h / SIGN.w));
        const signBack = box(SIGN.w + 0.1, SIGN.h + 0.1, 0.06, scheme.accent);
        signBack.position.set(0, SIGN.y, SIGN.z - 0.035);
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(SIGN.w, SIGN.h), new THREE.MeshBasicMaterial({ map: signTexture }));
        sign.position.set(0, SIGN.y, SIGN.z);
        group.add(signBack, sign);
        [-1, 1].forEach((side) => {
            const rope = box(0.02, AWNING_Y - SIGN.y - SIGN.h / 2 + 0.1, 0.02, '#6E6B8F');
            rope.position.set(side * (SIGN.w / 2 - 0.3), (AWNING_Y + SIGN.y + SIGN.h / 2) / 2, SIGN.z - 0.04);
            group.add(rope);
        });

        // Cửa cuốn kéo xuống khi bộ lọc ẩn dự án này
        const shutterH = SHELF_TOP + 0.05;
        const shutterGeometry = new THREE.PlaneGeometry(SW - 0.06, shutterH).translate(0, -shutterH / 2, 0);
        const shutterTexture = canvasTexture(512, 512);
        const shutter = new THREE.Mesh(shutterGeometry, new THREE.MeshStandardMaterial({ map: shutterTexture, roughness: 0.5, metalness: 0.3 }));
        shutter.position.set(0, shutterH, COUNTER.z + COUNTER.d / 2 + 0.06);
        shutter.scale.y = 0.001;
        shutter.visible = false;
        group.add(shutter);

        store.add(group);

        const tile = {
            card, index, scheme, group, items, sign, shutter,
            signTexture, frontTexture, shutterTexture,
            hop: -10, shut: 0,
        };
        group.traverse((object) => {
            if (object.isMesh) object.userData.tile = tile;
        });
        return tile;
    });
    const pickables = [];
    store.traverse((object) => {
        if (object.isMesh && object.userData.tile) pickables.push(object);
    });

    // BẢNG CHI TIẾT: chuyển danh sách thẻ vào một hộp thoại toàn màn hình
    const overlay = document.createElement('div');
    overlay.className = 'work-detail';
    overlay.hidden = true;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML =
        `<button type="button" class="work-detail__close"><i class='bx bx-x' aria-hidden="true"></i></button>` +
        `<div class="work-detail__scroll"></div>`;
    const closeButton = overlay.querySelector('.work-detail__close');
    const scroller = overlay.querySelector('.work-detail__scroll');
    scroller.appendChild(container);
    document.body.appendChild(overlay);
    section.classList.add('is-3d');

    // TRẠNG THÁI
    const cam = {
        pos: new THREE.Vector3(0, 3, 14),
        look: new THREE.Vector3(0, 3, 0),
    };
    const views = { overview: null, stalls: [] };
    let state = 'idle'; // idle | flying-in | open | flying-out
    let active = null;
    let focusTile = null; // gian đang ghé vào (chuột, chạm hoặc bàn phím)
    let keyboardTile = null;
    let pendingTile = null;
    let pendingSince = 0;
    let anim = null;
    let lastFocus = null;
    let inView = true;
    let narrow = false;
    let pointerType = 'mouse';
    const pointer = new THREE.Vector2(9, 9);
    const parallax = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();
    const clock = new THREE.Clock();

    // VẼ CHỮ: lấy từ thẻ case study nên đổi ngôn ngữ là vẽ lại được
    function drawSign(tile) {
        const texture = tile.signTexture;
        const c = texture.image;
        const ctx = c.getContext('2d');
        const s = tile.scheme;
        const card = tile.card;
        const tag = card.querySelector('.case-tag').textContent.trim();
        const metaSpans = card.querySelectorAll('.case-card__meta > span');
        const meta = metaSpans.length > 1 ? metaSpans[1].textContent.trim() : '';
        const title = card.querySelector('.case-card__title').textContent.trim();
        const desc = card.querySelector('.case-card__desc').textContent.trim();
        const pad = 44;
        const width = c.width - pad * 2;

        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.fillStyle = s.soft;
        ctx.fillRect(0, 0, c.width, 120);
        ctx.textBaseline = 'top';

        ctx.font = "600 32px Poppins, sans-serif";
        const tagWidth = Math.min(ctx.measureText(tag).width + 48, width - 120);
        ctx.fillStyle = s.accent;
        roundRectPath(ctx, pad, 34, tagWidth, 56, 28);
        ctx.fill();
        ctx.fillStyle = s.tagText;
        ctx.fillText(fit(ctx, tag, tagWidth - 48), pad + 24, 44);

        // Số thứ tự trong vòng tròn
        ctx.fillStyle = s.accent;
        ctx.beginPath();
        ctx.arc(c.width - pad - 46, 62, 46, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = s.tagText;
        ctx.font = "700 40px Poppins, sans-serif";
        ctx.textAlign = 'center';
        ctx.fillText(String(tile.index + 1).padStart(2, '0'), c.width - pad - 46, 40);
        ctx.textAlign = 'left';

        let y = 140;
        ctx.font = "700 52px Poppins, sans-serif";
        ctx.fillStyle = '#454360';
        const titleLines = wrap(ctx, title, width, 2);
        titleLines.forEach((line) => {
            ctx.fillText(line, pad, y);
            y += 62;
        });
        // Mô tả ngắn lấp chỗ trống, tên dài thì bớt dòng
        ctx.font = "400 28px Poppins, sans-serif";
        ctx.fillStyle = '#5E5C7F';
        wrap(ctx, desc, width, titleLines.length > 1 ? 1 : 2).forEach((line) => {
            ctx.fillText(line, pad, y + 4);
            y += 40;
        });
        ctx.font = "500 26px Poppins, sans-serif";
        ctx.fillStyle = '#8A88A6';
        ctx.fillText(fit(ctx, meta, width), pad, c.height - 104);

        ctx.font = "700 32px Poppins, sans-serif";
        ctx.fillStyle = s.strong;
        const open = label('open');
        ctx.fillText(open, pad, c.height - 62);
        arrow(ctx, pad + ctx.measureText(open).width + 20, c.height - 44, s.strong);
        texture.needsUpdate = true;
    }

    function drawFront(tile) {
        const texture = tile.frontTexture;
        const c = texture.image;
        const ctx = c.getContext('2d');
        const s = tile.scheme;
        ctx.fillStyle = s.soft;
        ctx.fillRect(0, 0, c.width, c.height);
        // Sọc chéo như giấy dán quầy
        ctx.save();
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = s.accent;
        ctx.lineWidth = 22;
        for (let x = -c.height; x < c.width; x += 70) {
            ctx.beginPath();
            ctx.moveTo(x, c.height);
            ctx.lineTo(x + c.height, 0);
            ctx.stroke();
        }
        ctx.restore();
        ctx.fillStyle = '#fff';
        roundRectPath(ctx, 300, 70, 400, 200, 100);
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = s.accent;
        ctx.stroke();
        ctx.fillStyle = s.strong;
        ctx.font = "700 130px Poppins, sans-serif";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(tile.index + 1).padStart(2, '0'), 500, 176);
        ctx.textAlign = 'left';
        texture.needsUpdate = true;
    }

    function drawShutter(tile) {
        const texture = tile.shutterTexture;
        const c = texture.image;
        const ctx = c.getContext('2d');
        for (let y = 0; y < c.height; y += 32) {
            const g = ctx.createLinearGradient(0, y, 0, y + 32);
            g.addColorStop(0, '#E4E3EE');
            g.addColorStop(0.7, '#C9C8D8');
            g.addColorStop(1, '#A9A8BC');
            ctx.fillStyle = g;
            ctx.fillRect(0, y, c.width, 32);
        }
        ctx.fillStyle = '#454360';
        roundRectPath(ctx, 136, 220, 240, 72, 36);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = "700 34px Poppins, sans-serif";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label('closed'), 256, 258);
        ctx.textAlign = 'left';
        texture.needsUpdate = true;
    }

    function drawBoard() {
        const c = boardTexture.image;
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.fillStyle = '#454360';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.fillStyle = '#FFD15C';
        for (let x = 40; x < c.width; x += 64) {
            ctx.beginPath();
            ctx.arc(x, 26, 7, 0, Math.PI * 2);
            ctx.arc(x, c.height - 26, 7, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#fff';
        ctx.font = "700 120px Poppins, sans-serif";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label('store'), c.width / 2, c.height / 2 + 6);
        ctx.textAlign = 'left';
        boardTexture.needsUpdate = true;
    }

    function drawAll() {
        tiles.forEach((tile) => {
            drawSign(tile);
            drawFront(tile);
            drawShutter(tile);
        });
        drawBoard();
        renderList();
        closeButton.setAttribute('aria-label', label('close'));
        requestRender();
    }

    // Nút bấm thật cho bàn phím và trình đọc màn hình, mỗi nút ứng với một gian
    function renderList() {
        list.innerHTML = '';
        tiles.forEach((tile) => {
            const li = document.createElement('li');
            li.hidden = tile.card.hidden;
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = tile.card.querySelector('.case-card__title').textContent.trim();
            button.onclick = () => open(tile);
            button.onfocus = () => { keyboardTile = tile; setFocus(tile); };
            button.onblur = () => {
                if (keyboardTile === tile) keyboardTile = null;
                if (focusTile === tile && state === 'idle') setFocus(null);
            };
            tile.button = button;
            li.appendChild(button);
            list.appendChild(li);
        });
    }

    // BỐ CỤC: camera nhìn toàn quầy, hoặc đứng trước từng gian
    function layout() {
        const width = stage.clientWidth || 1;
        // Màn hình hẹp không đủ chỗ cho cả ba gian, nên đứng sẵn trước một gian
        narrow = width < 720;
        const height = narrow
            ? Math.round(Math.min(Math.max(width * 1.1, 380), 520))
            : Math.round(Math.min(Math.max(width / 1.75, 440), 600));
        canvas.style.height = height + 'px';
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const top = BOARD_Y + 0.5;
        const centerY = top / 2 - 0.1;
        const fitAll = Math.max((totalW / 2 + 0.7) / (tan * camera.aspect), (top / 2 + 0.5) / tan);
        views.overview = {
            pos: new THREE.Vector3(0, centerY + 0.4, fitAll + 0.4),
            look: new THREE.Vector3(0, centerY, 0),
        };
        // Đứng trước một gian: thấy bảng hiệu, các tầng kệ và mặt quầy
        const fitStall = Math.max((SW / 2 + 0.25) / (tan * camera.aspect), 2.45 / tan);
        views.stalls = tiles.map((tile) => ({
            pos: new THREE.Vector3(stallX(tile.index), 2.6, fitStall + 0.9),
            look: new THREE.Vector3(stallX(tile.index), 2.3, 0),
        }));

        if (!anim && state === 'idle') {
            const goal = currentGoal();
            cam.pos.copy(goal.pos);
            cam.look.copy(goal.look);
        }
        requestRender();
    }

    // Chỗ đứng mặc định: trước gian duy nhất còn lại sau khi lọc, hoặc gian đầu trên màn hình hẹp
    function defaultTile() {
        const visible = tiles.filter((tile) => !tile.card.hidden);
        return visible.length === 1 || (narrow && visible.length) ? visible[0] : null;
    }

    function currentGoal() {
        const tile = focusTile || defaultTile();
        return tile ? views.stalls[tile.index] : views.overview;
    }

    function setFocus(tile) {
        if (tile && tile.card.hidden) tile = null;
        if (tile === focusTile) return;
        focusTile = tile;
        if (tile) tile.hop = clock.elapsedTime;
        requestRender();
    }

    // MỞ / ĐÓNG
    function open(tile) {
        if (state !== 'idle' || tile.card.hidden) return;
        state = 'flying-in';
        active = tile;
        setFocus(tile);
        lastFocus = document.activeElement;
        canvas.style.cursor = '';

        // Đưa khung 3D vào giữa màn hình để cú bay vào trọn vẹn
        const rect = canvas.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom > window.innerHeight) {
            const block = rect.height > window.innerHeight ? 'nearest' : 'center';
            canvas.scrollIntoView({ block, behavior: reduceMotion ? 'auto' : 'smooth' });
        }

        const point = tile.sign.getWorldPosition(new THREE.Vector3());
        point.y += 0.15;
        const to = point.clone().add(new THREE.Vector3(0, 0, 0.75));

        let shown = false;
        fly(to, point, 1100, (p) => {
            if (!shown && p > 0.6) {
                shown = true;
                showDetail(tile);
            }
        }, () => {
            state = 'open';
        });
    }

    function showDetail(tile) {
        cards.forEach((card) => card.classList.toggle('is-active', card === tile.card));
        overlay.style.setProperty('--tint', tile.scheme.soft);
        overlay.setAttribute('aria-labelledby', tile.card.querySelector('.case-card__title').id);
        overlay.hidden = false;
        scroller.scrollTop = 0;
        document.documentElement.classList.add('work-detail-lock');
        requestAnimationFrame(() => {
            overlay.classList.add('is-open');
            if (typeof checkAnimated === 'function') checkAnimated();
        });
        closeButton.focus({ preventScroll: true });
    }

    function close() {
        if (state !== 'open') return;
        state = 'flying-out';
        overlay.classList.remove('is-open');
        setTimeout(() => {
            overlay.hidden = true;
            document.documentElement.classList.remove('work-detail-lock');
        }, reduceMotion ? 0 : 350);
        // Lùi ra đứng trước gian vừa xem
        const goal = views.stalls[active.index];
        fly(goal.pos.clone(), goal.look.clone(), 900, null, () => {
            state = 'idle';
            const back = active && active.button;
            active = null;
            if (back && lastFocus === back) back.focus({ preventScroll: true });
        });
    }

    function fly(toPos, toLook, duration, onUpdate, onDone) {
        anim = {
            fromPos: cam.pos.clone(),
            fromLook: cam.look.clone(),
            toPos,
            toLook,
            start: performance.now(),
            duration: reduceMotion ? 1 : duration,
            onUpdate,
            onDone,
        };
        requestRender();
    }

    // SỰ KIỆN
    function updatePointer(event) {
        const rect = canvas.getBoundingClientRect();
        pointer.set(
            ((event.clientX - rect.left) / rect.width) * 2 - 1,
            -((event.clientY - rect.top) / rect.height) * 2 + 1
        );
        if (event.pointerType) pointerType = event.pointerType;
    }
    canvas.addEventListener('pointermove', (event) => {
        updatePointer(event);
        requestRender();
    });
    canvas.addEventListener('pointerdown', updatePointer);
    canvas.addEventListener('pointerleave', (event) => {
        // Chạm xong trình duyệt cũng báo pointerleave, nhưng chỉ chuột mới lùi ra nhìn toàn quầy
        if ((event.pointerType || 'mouse') !== 'mouse') return;
        pointer.set(9, 9);
        pendingTile = null;
        if (state === 'idle' && !keyboardTile) setFocus(null);
        requestRender();
    });
    canvas.addEventListener('click', (event) => {
        // Màn hình cảm ứng không có rê chuột, nên chạm vào gian là vào thẳng chi tiết
        updatePointer(event);
        const tile = pick();
        if (tile) open(tile);
    });
    closeButton.addEventListener('click', close);
    scroller.addEventListener('click', (event) => {
        // Bấm ra vùng trống quanh thẻ cũng đóng
        if (event.target === scroller || event.target === container) close();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && state === 'open') close();
        // Giữ Tab trong hộp thoại khi đang mở
        if (event.key === 'Tab' && state === 'open' && !overlay.contains(document.activeElement)) {
            event.preventDefault();
            closeButton.focus();
        }
    });
    document.querySelectorAll('.recentWork__filter').forEach((button) => {
        // Chạy sau bộ lọc của app.js, lúc thẻ đã được gắn hidden
        button.addEventListener('click', () => {
            tiles.forEach((tile) => {
                if (tile.button) tile.button.parentElement.hidden = tile.card.hidden;
            });
            if (focusTile && focusTile.card.hidden) setFocus(null);
            requestRender();
        });
    });
    document.addEventListener('languagechange', drawAll);
    if ('ResizeObserver' in window) {
        new ResizeObserver(layout).observe(stage);
    } else {
        window.addEventListener('resize', layout);
    }
    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            inView = entries[0].isIntersecting;
            if (inView) requestRender();
        }).observe(canvas);
    }

    function pick() {
        if (state !== 'idle' || pointer.x > 1) return null;
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(pickables, false)[0];
        const tile = hit && hit.object.userData.tile;
        return tile && !tile.card.hidden ? tile : null;
    }

    // VÒNG VẼ
    let frame = 0;
    function requestRender() {
        if (!frame) frame = requestAnimationFrame(tick);
    }

    function tick(now) {
        frame = 0;
        const dt = Math.min(clock.getDelta(), 0.05);
        const time = clock.elapsedTime;
        const k = 1 - Math.exp(-dt * 8);
        const walk = 1 - Math.exp(-dt * 3.2);

        // Rê chuột: dừng trên một gian chừng 0,12 giây thì camera tiến vào gian đó
        const hovered = pointerType === 'mouse' ? pick() : null;
        canvas.style.cursor = pick() ? 'pointer' : '';
        if (state === 'idle' && hovered && hovered !== focusTile) {
            if (pendingTile !== hovered) {
                pendingTile = hovered;
                pendingSince = now;
            } else if (now - pendingSince > 120) {
                setFocus(hovered);
            }
        } else {
            pendingTile = null;
        }

        tiles.forEach((tile) => {
            // Cửa cuốn
            const shutGoal = tile.card.hidden ? 1 : 0;
            tile.shut += (shutGoal - tile.shut) * (reduceMotion ? 1 : k * 0.8);
            tile.shutter.scale.y = Math.max(tile.shut, 0.001);
            tile.shutter.visible = tile.shut > 0.01;

            // Hàng trên kệ nhảy nhẹ lần lượt khi ghé vào gian
            const since = time - tile.hop;
            tile.items.forEach((item) => {
                const t = (since - item.userData.delay) * 7;
                item.position.y = item.userData.baseY + (reduceMotion || t < 0 || t > Math.PI ? 0 : Math.sin(t) * 0.09);
            });
            const lit = tile === focusTile ? 1.06 : 1;
            tile.sign.scale.setScalar(tile.sign.scale.x + (lit - tile.sign.scale.x) * k);
        });

        bulbs.forEach((bulb) => {
            bulb.material.emissiveIntensity = reduceMotion ? 0.7 : 0.55 + Math.sin(time * 3 + bulb.userData.phase) * 0.35;
        });

        if (anim) {
            const p = Math.min((now - anim.start) / anim.duration, 1);
            const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
            cam.pos.lerpVectors(anim.fromPos, anim.toPos, e);
            cam.look.lerpVectors(anim.fromLook, anim.toLook, e);
            if (anim.onUpdate) anim.onUpdate(p);
            if (p >= 1) {
                const done = anim.onDone;
                anim = null;
                if (done) done();
            }
        } else if (state === 'idle' && views.overview) {
            // Camera đi dần tới chỗ đứng, lệch nhẹ theo chuột
            const goal = currentGoal();
            const over = pointer.x <= 1 && pointerType === 'mouse' && !reduceMotion;
            parallax.lerp(over ? pointer : new THREE.Vector2(), k * 0.4);
            const sway = focusTile ? 0.25 : 0.6;
            const pos = goal.pos.clone().add(new THREE.Vector3(parallax.x * sway, parallax.y * sway * 0.5, 0));
            const f = reduceMotion ? 1 : walk;
            cam.pos.lerp(pos, f);
            cam.look.lerp(goal.look, f);
        }

        camera.position.copy(cam.pos);
        camera.lookAt(cam.look);
        if (state !== 'open') renderer.render(scene, camera);

        if ((inView && state !== 'open') || anim) requestRender();
    }

    // KHỞI ĐỘNG
    drawAll();
    layout();
    if (document.fonts && document.fonts.ready) {
        // Poppins tải xong thì vẽ lại chữ
        document.fonts.load("700 52px Poppins").then(drawAll, drawAll);
        document.fonts.ready.then(drawAll);
    }

    // TIỆN ÍCH
    function webglAvailable() {
        try {
            const test = document.createElement('canvas');
            return !!(window.WebGLRenderingContext && (test.getContext('webgl2') || test.getContext('webgl')));
        } catch (e) {
            return false;
        }
    }

    // Dãy số giả ngẫu nhiên cố định theo hạt giống, để hàng trên kệ luôn bày giống nhau
    function seeded(seed) {
        let s = seed;
        return function () {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
        };
    }

    function makeShadowTexture() {
        const c = document.createElement('canvas');
        c.width = 512;
        c.height = 160;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(256, 80, 10, 256, 80, 250);
        g.addColorStop(0, 'rgba(69,67,96,1)');
        g.addColorStop(1, 'rgba(69,67,96,0)');
        ctx.fillStyle = g;
        ctx.scale(1, 0.32);
        ctx.fillRect(0, 0, 512, 500);
        const texture = new THREE.CanvasTexture(c);
        texture.encoding = THREE.sRGBEncoding;
        return texture;
    }

    function arrow(ctx, x, y, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + 36, y);
        ctx.moveTo(x + 24, y - 12);
        ctx.lineTo(x + 36, y);
        ctx.lineTo(x + 24, y + 12);
        ctx.stroke();
        ctx.lineCap = 'butt';
    }

    function roundRectPath(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }

    function wrap(ctx, text, maxWidth, maxLines) {
        const words = text.split(/\s+/);
        let lines = [];
        let line = '';
        words.forEach((word) => {
            const test = line ? line + ' ' + word : word;
            if (line && ctx.measureText(test).width > maxWidth) {
                lines.push(line);
                line = word;
            } else {
                line = test;
            }
        });
        if (line) lines.push(line);
        if (lines.length > maxLines) {
            lines = lines.slice(0, maxLines);
            lines[maxLines - 1] = fit(ctx, lines[maxLines - 1] + '…', maxWidth);
        }
        return lines;
    }

    // Cắt bớt chữ cho vừa bề rộng, thêm dấu …
    function fit(ctx, text, maxWidth) {
        if (ctx.measureText(text).width <= maxWidth) return text;
        let cut = text.replace(/…$/, '');
        while (cut.length && ctx.measureText(cut + '…').width > maxWidth) cut = cut.slice(0, -1);
        return cut.trimEnd() + '…';
    }
})();
