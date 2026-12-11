#!/usr/bin/env node
// Sinh các trang portfolio theo vị trí từ index.html (trang gốc là Business Analyst).
//   node tools/build-roles.js
// Với mỗi file roles/<slug>.js, script tạo <slug>/index.html:
//   - thay chữ tiếng Việt theo khoá data-i18n trong ROLE.vi
//   - đổi tiêu đề, mô tả, link CV (phần tử có data-cv) và mục đang chọn của thanh chuyển vị trí
//   - nạp roles/<slug>.js để ghi đè chữ tiếng Anh và thứ tự thẻ kỹ năng
//   - đổi đường dẫn "./" thành "../" vì trang nằm trong thư mục con
// Sửa index.html hoặc roles/*.js xong thì chạy lại script này.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const eol = source.includes('\r\n') ? '\r\n' : '\n';
const base = source.replace(/\r\n/g, '\n');

// Thay nội dung bên trong phần tử mang data-i18n="key" (cho phép thẻ lồng nhau)
function replaceInner(html, key, value) {
    const marker = `data-i18n="${key}"`;
    let from = 0;
    let found = 0;
    while (true) {
        const at = html.indexOf(marker, from);
        if (at === -1) break;
        const open = html.lastIndexOf('<', at);
        const tag = /^<([a-zA-Z0-9]+)/.exec(html.slice(open))[1];
        const start = html.indexOf('>', at) + 1;
        let depth = 1;
        let i = start;
        const re = new RegExp(`<(/?)${tag}(?=[\\s>])`, 'g');
        re.lastIndex = start;
        let m;
        while ((m = re.exec(html))) {
            depth += m[1] ? -1 : 1;
            if (depth === 0) { i = m.index; break; }
        }
        if (depth !== 0) throw new Error(`Không tìm thấy thẻ đóng cho ${key}`);
        html = html.slice(0, start) + value + html.slice(i);
        from = start + value.length;
        found++;
    }
    if (!found) throw new Error(`index.html không có data-i18n="${key}"`);
    return html;
}

function escapeAttr(text) {
    return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

const roleDir = path.join(root, 'roles');
for (const file of fs.readdirSync(roleDir).filter((f) => f.endsWith('.js'))) {
    delete require.cache[require.resolve(path.join(roleDir, file))];
    const role = require(path.join(roleDir, file));
    let html = base;

    for (const [key, value] of Object.entries(role.vi)) {
        const aria = new RegExp(`(<[^>]*data-i18n-aria="${key.replace('.', '\\.')}"[^>]*>)`, 'g');
        if (html.includes(`data-i18n="${key}"`)) html = replaceInner(html, key, value);
        else if (aria.test(html)) html = html.replace(aria, (tag) => tag.replace(/aria-label="[^"]*"/, `aria-label="${escapeAttr(value)}"`));
        else throw new Error(`index.html không có data-i18n="${key}"`);
    }

    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${role.title}</title>`);
    html = html.replace(/(<meta name="description" content=")[^"]*(")/, `$1${escapeAttr(role.description)}$2`);

    html = html.replace(/<a [^>]*\bdata-cv\b[^>]*>/g, (tag) =>
        tag.replace(/href="[^"]*"/, `href="${role.cv.vi}"`).replace(/data-href-en="[^"]*"/, `data-href-en="${role.cv.en}"`));

    html = html.replace(/<a [^>]*class="role-switch__link[^"]*"[^>]*>/g, (tag) => {
        const active = tag.includes(`data-role="${role.slug}"`);
        tag = tag.replace(/ is-active/, '').replace(/ aria-current="page"/, '');
        return active ? tag.replace('class="role-switch__link', 'class="role-switch__link is-active').replace(/>$/, ' aria-current="page">') : tag;
    });

    html = html.replace('<!-- role-script -->', `<script src="./roles/${role.slug}.js"></script>`);
    html = html.replace(/(href|src|data-href-en)="\.\//g, '$1="../');
    html = html.replace('<!DOCTYPE html>', `<!DOCTYPE html>\n<!-- File sinh tự động từ index.html và roles/${file} bằng: node tools/build-roles.js. Đừng sửa trực tiếp. -->`);

    const outDir = path.join(root, role.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html.replace(/\n/g, eol));
    console.log(`Đã tạo ${role.slug}/index.html`);
}
