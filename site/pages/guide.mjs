import { page, img, size, arrow, rich, strip, esc, crumbs, SITE, V } from '../layout.mjs';
import { guides, groups } from '../content/guides.mjs';

const VIDEO_DATE = '2026-12-10';
const url = (g) => `/huong-dan/${g.slug}`;
const time = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// Cắt cận cảnh quanh nút cần bấm và khoanh đỏ. Bấm vào ảnh để xem cả màn hình.
function shot([name, x, y, w, h], alt) {
  const src = `/assets/ui/${name}.webp`;
  const [W, H] = size(src);
  const cw = Math.min(W, Math.max(760, w + 60));
  const ch = Math.min(H, Math.max(Math.round(cw * 0.46), h + 60));
  const cx = Math.round(Math.max(0, Math.min(W - cw, x + w / 2 - cw / 2)));
  const cy = Math.round(Math.max(0, Math.min(H - ch, y + h / 2 - ch / 2)));
  const pc = (n) => `${+(n * 100).toFixed(3)}%`;
  const pad = 5;
  return `<figure class="shot"><a href="${src}" data-zoom-img style="aspect-ratio:${cw}/${ch}"><img src="${src}" alt="${esc(alt)}" width="${W}" height="${H}" loading="lazy" decoding="async" style="width:${pc(W / cw)};left:${pc(-cx / cw)};top:${pc(-cy / ch)}"><i class="redline" style="left:${pc((x - pad - cx) / cw)};top:${pc((y - pad - cy) / ch)};width:${pc((w + pad * 2) / cw)};height:${pc((h + pad * 2) / ch)}"></i></a></figure>`;
}

const side = (cur) => `<aside class="g-side"><details${cur ? '' : ' open'} data-side><summary>Mục lục hướng dẫn</summary><nav aria-label="Mục lục hướng dẫn">${groups.map(([k, t]) => `<h2>${t}</h2><ul>${guides.filter((g) => g.group === k).map((g) => `<li><a href="${url(g)}"${g === cur ? ' aria-current="page"' : ''}>${g.nav}</a></li>`).join('')}</ul>`).join('')}</nav></details></aside>`;

function video(v, h1) {
  return `<section class="g-video" id="video"><h2>Xem video <small>${time(v.sec)}</small></h2>
<video controls preload="none" playsinline poster="${v.poster}" width="${v.w}" height="${v.h}" aria-label="${esc(v.name)}"><source src="${v.src}" type="video/mp4">${v.vtt ? `<track kind="captions" srclang="vi" label="Tiếng Việt" src="${v.vtt}" default>` : ''}</video>
<p class="marks">${v.marks.map(([s, t]) => `<button type="button" data-seek="${s}"><b>${time(s)}</b> ${t}</button>`).join('')}</p>
${v.old ? `<p class="note">${v.old}</p>` : ''}</section>`;
}

function guidePage(g, i) {
  const prev = guides[i - 1], next = guides[i + 1];
  const steps = g.steps.map((s, n) => `<li id="buoc-${n + 1}"><h3>${s.t}</h3><p>${rich(s.p)}</p>${s.quote ? `<blockquote>${s.quote}</blockquote>` : ''}${s.shot ? shot(s.shot, `${s.t}: vùng cần thao tác trên màn hình KitSolid V9`) : ''}${s.img ? `<figure class="plain">${img(s.img[0], s.img[3])}</figure>` : ''}</li>`).join('\n');
  const body = `<div class="g-wrap">
${side(g)}
<article class="guide">
<nav class="crumbs" aria-label="Đường dẫn"><a href="/">Trang chủ</a><span>/</span><a href="/huong-dan">Hướng dẫn</a></nav>
<h1>${g.h1}</h1>
<p class="lead">${g.lead}</p>
${g.path || g.lesson ? `<p class="g-meta">${g.path ? `<span class="path">${g.path.split(' → ').map((x) => `<span>${x}</span>`).join('')}</span>` : ''}${g.lesson ? `<a class="more" href="/thuc-hanh?bai=${g.lesson}">Bấm thử bài này trên web ${arrow}</a>` : ''}</p>` : ''}
<section class="need"><h2>Cần chuẩn bị</h2><ul>${g.need.map((n) => `<li>${n}</li>`).join('')}</ul></section>
${g.video ? video(g.video, g.h1) : ''}
<section><h2 id="cac-buoc">Các bước</h2><ol class="steps">
${steps}
</ol></section>
${g.sheets ? `<figure class="plain">${img('/assets/sheets/02.webp', 'Tờ bản vẽ cụm con có số vị trí, bảng kê và khung tên')}<figcaption>Tờ cụm con do KitSolid tạo, có số vị trí và bảng kê.</figcaption></figure>` : ''}
${g.demo ? `<figure class="plain">${img('/assets/img/explode-shade.webp', 'Cụm Ariadne phân rã trong trình xem 3D')}<figcaption><a href="/Ariadne" target="_blank" rel="noopener">Mở tệp HTML mẫu của cụm Ariadne</a> để xem đúng thứ khách sẽ thấy.</figcaption></figure>` : ''}
${g.extra ? `<figure class="plain">${img(g.extra.src, g.extra.alt)}<figcaption>${g.extra.cap}</figcaption></figure>` : ''}
<section class="done"><h2>Kết quả đúng</h2><p>${g.done}</p></section>
<section class="fix"><h2 id="xu-ly">Khi kết quả chưa đúng</h2>${g.trouble.map((t) => `<h3>${rich(t.q)}</h3><p>${rich(t.a)}</p>`).join('')}</section>
<nav class="pager" aria-label="Bài trước và bài sau">${prev ? `<a href="${url(prev)}" rel="prev"><small>Bài trước</small>${prev.nav}</a>` : '<span></span>'}${next ? `<a href="${url(next)}" rel="next"><small>Bài sau</small>${next.nav}</a>` : `<a href="/thuc-hanh"><small>Tiếp theo</small>Thực hành trên web</a>`}</nav>
</article>
<aside class="g-toc" aria-label="Trong bài này"><h2>Trong bài này</h2><ol>${g.steps.map((s, n) => `<li><a href="#buoc-${n + 1}">${s.t}</a></li>`).join('')}</ol><a href="#xu-ly">Khi kết quả chưa đúng</a></aside>
</div>`;
  const ld = [
    crumbs([['Trang chủ', '/'], ['Hướng dẫn', '/huong-dan'], [g.nav, url(g)]]),
    { '@type': 'TechArticle', headline: g.h1, description: g.desc, inLanguage: 'vi', url: SITE + url(g), mainEntityOfPage: SITE + url(g), image: `${SITE}/assets/img/og.png`, author: { '@id': `${SITE}/#org` }, publisher: { '@id': `${SITE}/#org` }, about: { '@type': 'SoftwareApplication', name: 'KitSolid Desktop V9', operatingSystem: 'Windows', applicationCategory: 'DesignApplication', softwareVersion: V.desktop }, articleSection: groups.find(([k]) => k === g.group)[1] },
  ];
  if (g.video) {
    ld.push({ '@type': 'VideoObject', name: g.video.name, description: g.desc, thumbnailUrl: SITE + g.video.poster, contentUrl: SITE + g.video.src, uploadDate: `${VIDEO_DATE}T00:00:00+07:00`, duration: `PT${Math.floor(g.video.sec / 60)}M${g.video.sec % 60}S`, inLanguage: 'vi', hasPart: g.video.marks.map(([s, t], k) => ({ '@type': 'Clip', name: t, startOffset: s, endOffset: g.video.marks[k + 1]?.[0] ?? g.video.sec, url: `${SITE}${url(g)}#video` })) });
  }
  return page({ url: url(g), key: 'guide', type: 'article', title: g.title, desc: g.desc, css: ['guide'], js: ['guide'], body, ld });
}

// Địa chỉ cũ /huong-dan.html#ban-ve (ứng dụng Desktop đang dùng) được chuyển sang trang mới.
const legacy = Object.fromEntries(guides.map((g) => [g.id, url(g)]));

const index = () => page({
  url: '/huong-dan', key: 'guide', title: 'Hướng dẫn sử dụng KitSolid V9 cho SOLIDWORKS',
  desc: `${guides.length} bài hướng dẫn KitSolid V9 bằng tiếng Việt: cài đặt, xuất bản vẽ từ cụm lắp, nesting tấm và ống, kiểm tra file, xuất 3D, Trợ lý AI, Add-in SOLIDWORKS.`,
  css: ['guide'], js: ['guide'],
  head: `<script>(function(m){var u=m[location.hash.slice(1)];if(u)location.replace(u)})(${JSON.stringify(legacy)})</script>\n`,
  ld: [crumbs([['Trang chủ', '/'], ['Hướng dẫn', '/huong-dan']]), { '@type': 'CollectionPage', name: 'Hướng dẫn sử dụng KitSolid V9', url: `${SITE}/huong-dan`, inLanguage: 'vi', hasPart: guides.map((g) => ({ '@type': 'TechArticle', headline: g.h1, url: SITE + url(g) })) }],
  body: `<div class="gi">
<header class="gi-head"><h1>Hướng dẫn sử dụng KitSolid V9</h1>
<p class="lead">Mới cài lần đầu thì đọc ba bài ở mục Bắt đầu, mất chừng mười phút. Đã quen thì tìm thẳng việc cần làm.</p>
<label class="find"><span>Tìm bài</span><input type="search" placeholder="Ví dụ: PDF, tôn, mất đường dẫn" data-find autocomplete="off"></label><p class="none" data-none hidden>Không có bài nào khớp. Thử từ khác, chẳng hạn “bản vẽ” hoặc “DXF”.</p></header>
${groups.map(([k, t]) => `<section data-group><h2>${t}</h2><ul class="gi-list">${guides.filter((g) => g.group === k).map((g) => `<li data-s="${esc((strip([g.nav, g.h1, g.lead, g.desc, ...g.trouble.map((x) => x.q), ...g.steps.map((s) => s.t)].join(' '))).toLowerCase())}"><a href="${url(g)}">${g.h1}</a><p>${g.lead}</p>${g.video ? `<small>Có video ${time(g.video.sec)}</small>` : ''}</li>`).join('')}</ul></section>`).join('')}
</div>`,
});

export default () => [['huong-dan.html', index()], ...guides.map((g, i) => [`huong-dan/${g.slug}.html`, guidePage(g, i)])];
