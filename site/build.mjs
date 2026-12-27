// Tạo toàn bộ trang HTML trong docs/ từ nội dung ở site/.
// Chạy: node site/build.mjs   (không cần cài thêm gói nào)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DOCS, ROOT, SITE } from './layout.mjs';
import home from './pages/home.mjs';
import guidePages from './pages/guide.mjs';
import lab from './pages/lab.mjs';
import { mobile, notFound, stub } from './pages/misc.mjs';

const out = [
  ['index.html', home()],
  ...guidePages(),
  ['thuc-hanh.html', lab()],
  ['mobile/index.html', mobile()],
  ['404.html', notFound()],
  ['tong-quan.html', stub('/')],
  ['preview-light.html', stub('/')],
  ['kiem-tra-file.html', stub('/huong-dan/kiem-tra-file-solidworks')],
];

let changed = 0;
for (const [f, html] of out) {
  const p = path.join(DOCS, f);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== html) { fs.writeFileSync(p, html); changed++; }
}

const urls = out.map(([f, h]) => [/<link rel="canonical" href="([^"]+)"/.exec(h)?.[1], f, h]).filter(([u, , h]) => u && !/name="robots" content="noindex"/.test(h));
// Ngày sửa của từng trang giữ nguyên nếu nội dung không đổi so với bản đã commit.
const today = new Date().toISOString().slice(0, 10);
const lastmod = (f, h) => {
  try {
    const old = execFileSync('git', ['show', `HEAD:docs/${f}`], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] });
    if (old.replace(/\r/g, '') === h) return execFileSync('git', ['log', '-1', '--format=%cs', '--', `docs/${f}`], { cwd: ROOT, encoding: 'utf8' }).trim() || today;
  } catch { /* trang mới */ }
  return today;
};
fs.writeFileSync(path.join(DOCS, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, f, h]) => `<url><loc>${u}</loc><lastmod>${lastmod(f, h)}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(DOCS, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE}/sitemap.xml\n`);

// Danh sách trang được phép ghi lượt xem (lib/log.js dùng).
const paths = [...urls.map(([u]) => u.slice(SITE.length)), '/mobile', '/index.html', '/huong-dan.html', '/kiem-tra-file.html', '/Ariadne', '/Ariadne.html', '/ariadne/Press_cutter_Ariadnev3_2V4__', '/ariadne/Press_cutter_Ariadnev3_2V4__.html'];
fs.writeFileSync(path.join(ROOT, 'lib/pages.js'), `// Tệp này do site/build.mjs tạo ra.\nexport default ${JSON.stringify([...new Set(paths)], null, 2)};\n`);

console.log(`${out.length} trang, ${changed} trang thay đổi, sitemap ${urls.length} địa chỉ`);
