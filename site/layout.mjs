// Khung chung của mọi trang: thẻ SEO, đầu trang, chân trang.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DOCS = path.join(ROOT, 'docs');
export const SITE = 'https://kitsyapp.com';
export const V = { desktop: '9.0.25', addin: '9.0.48', mobile: '0.8' };
export const RELEASE = `https://github.com/letancuong1/kitsolid/releases/download/v9-desktop-${V.desktop}-addin-${V.addin}`;
export const DL = { desktop: '/download/KitSolid_V9_Setup.zip', addin: '/download/KitSolid_V9_SOLIDWORKS_Addin_Setup.zip', sha: `${RELEASE}/SHA256.txt` };

export const ZALO = { url: 'https://zalo.me/0835312913', text: '0835 312 913' };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const strip = (s) => String(s).replace(/\[\[|\]\]/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const rich = (s) => s.replace(/\[\[(.+?)\]\]/g, '<b class="ui">$1</b>');

// Gắn mã băm nội dung vào đường dẫn để trình duyệt tải bản mới ngay khi tệp đổi.
export function asset(url) {
  const f = path.join(DOCS, url);
  return `${url}?v=${crypto.createHash('sha256').update(fs.readFileSync(f, 'latin1').replace(/\r\n/g, '\n'), 'latin1').digest('hex').slice(0, 8)}`;
}

// Đọc kích thước ảnh webp/png để ghi sẵn width và height, tránh trang bị giật khi tải.
export function size(url) {
  const b = fs.readFileSync(path.join(DOCS, url));
  if (b.toString('ascii', 1, 4) === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  const k = b.toString('ascii', 12, 16);
  if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}
export function img(url, alt, extra = '') {
  const [w, h] = size(url);
  return `<img src="${url}" alt="${esc(alt)}" width="${w}" height="${h}"${/loading=|fetchpriority=/.test(extra) ? '' : ' loading="lazy" decoding="async"'}${extra ? ' ' + extra : ''}>`;
}

export const arrow = '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M10.5 5.5 15 10l-4.500 4.500"/></svg>';
export const down = '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.500v9.500M5.500 9 10 13.500 14.500 9M4 16.500h12"/></svg>';
export const chat = '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.500h14v9.500H9l-3.500 3v-3H3z"/><path d="M6.500 8h7M6.500 10.750h4.500"/></svg>';
export const logo = '<svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#c4ef70"/><path fill="#18200e" transform="translate(4.500 4.500) scale(.6389)" d="M2 5h8v26H2zm11 12L24 5h10L21 18l13 13H23L13 21z"/></svg>';

const nav = [
  ['/#tinh-nang', 'Công cụ', 'home'],
  ['/huong-dan', 'Hướng dẫn', 'guide'],
  ['/thuc-hanh', 'Thực hành', 'lab'],
  ['/mobile/', 'Mobile', 'mobile'],
  ['/#faq', 'Hỏi đáp', 'faq'],
];

export const org = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'KitSolid', url: `${SITE}/`, logo: `${SITE}/assets/img/icon-512.png`, email: 'hotro@kitsolid.vn', contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', telephone: '+84835312913', email: 'hotro@kitsolid.vn', url: ZALO.url, areaServed: 'VN', availableLanguage: 'vi' } };

export function page({ url, title, desc, body, css = [], js = [], ld = [], og = '/assets/img/og.png', key = '', type = 'website', head = '', noindex = false, cls = '' }) {
  const full = /KitSolid/.test(title) ? title : `${title} | KitSolid`;
  const links = nav.map(([h, t, k]) => `<a href="${h}"${k === key ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const graph = { '@context': 'https://schema.org', '@graph': [org, ...ld] };
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<script>if(/github\\.io$/.test(location.hostname))location.replace('${SITE}'+location.pathname.replace(/^\\/kitsolid(?=\\/)/,'')+location.search+location.hash)</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${url}">
<meta name="robots" content="index, follow, max-image-preview:large">`}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="KitSolid">
<meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:image" content="${SITE}${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/img/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/icon-180.png">
<link rel="preload" href="/assets/fonts/latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/vietnamese.woff2" as="font" type="font/woff2" crossorigin>
${head}${['base', ...css].map((c) => `<link rel="stylesheet" href="${asset(`/assets/css/${c}.css`)}">`).join('\n')}
<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>
</head>
<body${cls ? ` class="${cls}"` : ''}>
<a class="skip" href="#noi-dung">Bỏ qua điều hướng</a>
<header class="top">
<a class="brand" href="/" aria-label="KitSolid, về trang chủ">${logo}<span>KitSolid</span></a>
<nav class="links" aria-label="Điều hướng chính">${links}</nav>
<a class="btn small" href="/#tai-ve">Tải về</a>
<details class="menu"><summary aria-label="Mở menu"><i></i></summary><nav aria-label="Menu">${links}<a href="/#tai-ve">Tải KitSolid V9</a></nav></details>
</header>
<main id="noi-dung">
${body}
</main>
<footer class="foot">
<div class="titleblock">
<div class="tb-brand"><a class="brand" href="/">${logo}<span>KitSolid</span></a><p>Phần mềm lập bản vẽ, xếp phôi và rà hồ sơ cho người dùng SOLIDWORKS.</p></div>
<nav aria-label="Sản phẩm"><h2>Sản phẩm</h2><a href="/#tai-ve">Desktop ${V.desktop}</a><a href="${DL.addin}">Add-in ${V.addin}</a><a href="/mobile/">Mobile ${V.mobile}, bản thử nghiệm</a></nav>
<nav aria-label="Tài liệu"><h2>Tài liệu</h2><a href="/huong-dan">Hướng dẫn sử dụng</a><a href="/thuc-hanh">Thực hành trên web</a><a href="/EULA.txt">Điều khoản sử dụng</a></nav>
<div><h2>Hỗ trợ</h2><a href="${ZALO.url}" target="_blank" rel="noopener">Zalo ${ZALO.text}</a><a href="mailto:hotro@kitsolid.vn">hotro@kitsolid.vn</a><p>Khi gửi lỗi, kèm phiên bản KitSolid, phiên bản SOLIDWORKS và ảnh chụp màn hình.</p></div>
</div>
<p class="fine">Website ghi địa chỉ IP và vị trí ước tính theo IP để thống kê lượt truy cập và lượt tải. SOLIDWORKS là nhãn hiệu của Dassault Systèmes. KitSolid là sản phẩm độc lập, không trực thuộc Dassault Systèmes.</p>
</footer>
${key === 'lab' ? '' : `<a class="zalo" href="${ZALO.url}" target="_blank" rel="noopener">${chat}<span>Nhắn Zalo</span> <b>${ZALO.text}</b></a>
`}<script src="${asset('/assets/js/site.js')}" defer></script>
${js.map((j) => `<script type="module" src="${asset(`/assets/js/${j}.js`)}"></script>`).join('\n')}
<script src="${asset('/traffic.js')}" defer></script>
</body>
</html>
`;
}

export const crumbs = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) });
export const faqLd = (qa) => ({ '@type': 'FAQPage', mainEntity: qa.map(({ q, a }) => ({ '@type': 'Question', name: strip(q), acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
