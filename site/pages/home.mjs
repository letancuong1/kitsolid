import { page, img, arrow, down, DL, V, SITE, ZALO, faqLd, asset } from '../layout.mjs';
import { guides } from '../content/guides.mjs';

const link = (id) => `/huong-dan/${guides.find((g) => g.id === id).slug}`;

// Bảng kê công cụ: tên, nhận vào, cho ra, chạy ở đâu, bài hướng dẫn, ảnh xem trước.
const tools = [
  ['Bản vẽ từ lắp', 'Cụm lắp .SLDASM', 'Bản vẽ nhiều tờ, PDF, DWG, DXF', 'Desktop', 'ban-ve', 'drawingQR'],
  ['Kiểm tra file', 'Thư mục dự án', 'Danh sách lỗi theo mức, báo cáo', 'Desktop', 'kiem-tra', 'checked'],
  ['Sửa thuộc tính', 'Part, cụm lắp', 'Mã, vật liệu ghi thẳng vào file, CSV', 'Desktop', 'thuoc-tinh', 'propsDone'],
  ['Nesting tấm', 'Chi tiết kim loại tấm', 'Sơ đồ xếp, DXF, PDF, Excel', 'Desktop', 'xep-phoi', 'nestPlan'],
  ['Nesting ống', 'Khung hàn có cut list', 'Phiếu cắt, khai triển 1:1, tem QR', 'Desktop', 'xep-ong', 'layout'],
  ['Trợ lý AI', 'Ảnh bản vẽ, mô tả, STL, STEP', 'Part mới trong SOLIDWORKS', 'Desktop', 'tro-ly-ai', null],
  ['Tô màu', 'Cụm lắp', 'Màu theo vật liệu, lưu vào bản lắp', 'Desktop', 'to-mau', 'colors'],
  ['Xuất 3D', 'Part, cụm lắp', 'Một tệp HTML mở bằng trình duyệt', 'Desktop', 'xuat-3d', 'shareColor'],
  ['Lắp bu lông', 'Lỗ và mặt tỳ đã chọn', 'Bu lông, vòng đệm, đai ốc theo bộ', 'Add-in', 'bu-long', 'BoltForm'],
  ['Bản vẽ phân rã', 'Cụm lắp đang mở', 'Exploded View, đường gióng', 'Add-in', 'phan-ra', 'explode'],
  ['Tìm file thiếu', 'Bản lắp mất đường dẫn', 'Tham chiếu nối lại đúng bản', 'Add-in', 'tim-file', 'found'],
  ['Chat AI', 'Câu hỏi, ảnh dán', 'Trả lời và thao tác bạn cho phép', 'Add-in', 'chat-ai', 'chatPrompt'],
];

const sheets = [
  ['Lắp tổng thể', 'Bảng kê và số vị trí cho cả cụm'],
  ['Cụm con', 'Cụm thủy lực với bảng kê riêng'],
  ['Hộp 100 × 40 × 3', 'Ba hình chiếu, kích thước bao'],
  ['Thép góc 50 × 50 × 4', 'Dài 500 mm'],
  ['Đai ốc ren trong', 'Đường kính ngoài 80 mm'],
  ['Đai ốc 4', 'Lục giác 30 mm'],
  ['Đai ốc 2', 'Lục giác 18 mm, dày 6 mm'],
  ['Đai ốc 3', 'Lục giác 52 mm'],
];

const faq = [
  { q: 'Desktop và Add-in khác nhau thế nào?', a: 'Desktop là ứng dụng riêng, dùng cho bản vẽ, kiểm tra hồ sơ, xếp phôi và xuất 3D. Add-in thêm tab KITSOLID vào SOLIDWORKS để lắp bu lông, phân rã và tìm file thiếu ngay trên mô hình đang mở. Bộ cài Desktop đã kèm Add-in.' },
  { q: 'Tôi có cần cài SOLIDWORKS không?', a: 'Có. KitSolid dùng SOLIDWORKS trên máy bạn để đọc và ghi tệp, từ bản 2020 trở lên. Riêng quét nhanh thư mục và xem tệp HTML 3D thì không cần SOLIDWORKS.' },
  { q: 'Có bản dùng thử không?', a: `Có. Lần đầu mở KitSolid V9, bạn có thể kích hoạt 30 ngày dùng thử trên máy. Xem bài <a href="${link('kich-hoat')}">Dùng thử và kích hoạt giấy phép</a>.` },
  { q: 'Mã giấy phép dùng được cho mấy máy?', a: `Mỗi mã KS2 gắn với một máy và xác minh được khi không có mạng. Nếu đổi máy, nhắn mã máy mới qua <a href="${ZALO.url}" target="_blank" rel="noopener">Zalo ${ZALO.text}</a> hoặc gửi về hotro@kitsolid.vn.` },
  { q: 'KitSolid có gửi tệp CAD của tôi lên mạng không?', a: 'Bản vẽ, xếp phôi, kiểm tra và xuất 3D chạy trên máy của bạn. Với Trợ lý AI và Chat AI, nội dung bạn gửi trong khung chat, gồm ảnh và số đo, sẽ đến dịch vụ AI mà bạn đăng nhập.' },
  { q: 'Bản vẽ tạo ra có dùng ngay được không?', a: 'KitSolid tạo hình chiếu, kích thước và bảng kê, đồng thời đánh dấu tờ cần xem lại. Dung sai, độ nhám và yêu cầu lắp ghép vẫn cần kỹ sư bổ sung trước khi phát hành.' },
];

const hero = `
<section class="hero">
<div class="hero-text">
<h1>Từ cụm lắp SOLIDWORKS đến bộ bản vẽ cho xưởng</h1>
<p class="lead">KitSolid đọc cụm lắp, lập danh sách chi tiết rồi tạo từng tờ bản vẽ có hình chiếu, kích thước và bảng kê. Cũng từ cụm đó, bạn xếp phôi tấm, xếp ống và gửi mô hình 3D cho khách.</p>
<p class="cta"><a class="btn" href="#tai-ve">Tải KitSolid V9 ${down}</a><a class="btn ghost" href="/thuc-hanh">Thử trên trình duyệt</a></p>
</div>
<figure class="wipe" data-wipe>
<div class="wipe-stage">
<img class="w-line" src="/assets/img/hero-line.webp" srcset="/assets/img/hero-line-900.webp 900w, /assets/img/hero-line.webp 1600w" sizes="(max-width: 900px) 100vw, 62vw" width="1600" height="1300" alt="Nét vẽ kỹ thuật của cụm máy Press cutter Ariadne" fetchpriority="high">
<img class="w-shade" src="/assets/img/hero-shade.webp" srcset="/assets/img/hero-shade-900.webp 900w, /assets/img/hero-shade.webp 1600w" sizes="(max-width: 900px) 100vw, 62vw" width="1600" height="1300" alt="Mô hình 3D của cụm máy Press cutter Ariadne" fetchpriority="high">
<span class="w-bar" aria-hidden="true"><i></i></span>
<input type="range" min="0" max="100" value="52" aria-label="Kéo để chuyển giữa mô hình 3D và nét vẽ">
</div>
<dl class="stamp">
<div><dt>Tên cụm</dt><dd>Press cutter Ariadne v3</dd></div>
<div><dt>Số chi tiết</dt><dd>241</dd></div>
<div><dt>Số tờ bản vẽ</dt><dd>72</dd></div>
<div class="s-hint"><dt>Kéo vạch</dt><dd>Mô hình và nét vẽ</dd></div>
</dl>
</figure>
</section>`;

const sheetSec = `
<section class="sheets" id="ban-ve">
<div class="sec-head">
<h2>Mỗi chi tiết một tờ, cả cụm chung một bản vẽ</h2>
<p>Tám tờ dưới đây do KitSolid xuất từ cụm Ariadne. Khung tên theo mẫu bản vẽ của xưởng, mã QR và bảng kê được chèn tự động. <a href="${link('ban-ve')}">Xem cách xuất bản vẽ</a></p>
</div>
<div class="viewer-sheet" data-sheets>
<button class="big" type="button" aria-label="Phóng to tờ bản vẽ">${img('/assets/sheets/03.webp', 'Tờ 3: Hộp 100 × 40 × 3 với ba hình chiếu và hình 3D')}</button>
<div class="v-side">
<p class="v-cap" aria-live="polite"><b>Tờ 3</b> <span>Hộp 100 × 40 × 3</span><small>Ba hình chiếu, kích thước bao</small></p>
<ol class="thumbs">${sheets.map(([t, d], i) => `<li><button type="button" data-n="${i + 1}" data-t="${t}" data-d="${d}"${i === 2 ? ' aria-current="true"' : ''}>${img(`/assets/sheets/0${i + 1}-s.webp`, `Tờ ${i + 1}: ${t}`)}<span>${i + 1}</span></button></li>`).join('')}</ol>
</div>
</div>
</section>`;

const bom = `
<section class="bom" id="tinh-nang"><span id="tools"></span><span id="cong-cu"></span>
<div class="sec-head"><h2>Bảng kê công cụ</h2><p>Mười hai công cụ, ghi rõ cần đưa gì vào và nhận lại gì. Bấm vào một dòng để đọc cách dùng.</p></div>
<div class="bom-wrap">
<table>
<thead><tr><th scope="col">STT</th><th scope="col">Công cụ</th><th scope="col">Đưa vào</th><th scope="col">Nhận lại</th><th scope="col">Chạy ở</th></tr></thead>
<tbody>${tools.map(([n, a, b, w, id, im], i) => `<tr data-shot="${im ? `/assets/ui/${im}.webp` : '/assets/img/ai-part.webp'}"><td>${i + 1}</td><th scope="row"><a href="${link(id)}">${n}</a></th><td data-l="Đưa vào">${a}</td><td data-l="Nhận lại">${b}</td><td>${w}</td></tr>`).join('')}</tbody>
</table>
<div class="bom-shot" aria-hidden="true">${img('/assets/ui/drawingQR.webp', '')}</div>
</div>
</section>`;

const nest = `
<section class="nest" id="xep-phoi">
<div class="sec-head"><h2>Biết trước cần mua bao nhiêu phôi</h2><p>Hai ví dụ dưới đây là kết quả chạy thật. Số tấm, số cây và phần dư có trước khi bạn đặt vật tư.</p></div>
<div class="n-plate">
<div class="n-text">
<h3>Tôn tấm 0,8 mm</h3>
<p>600 chi tiết xếp lên khổ 1.250 × 2.500 mm. Hai tấm đầu tận dụng 83,6%. Tấm cuối còn nguyên một mảnh 760 × 2.480 mm để dùng tiếp.</p>
<a class="more" href="${link('xep-phoi')}">Cách xếp tấm ${arrow}</a>
</div>
<ol class="plates">${[[163, '83,6%'], [163, '83,6%'], [194, '66,8%'], [80, '19,2%']].map(([c, p], i) => `<li>${img(`/assets/img/tam-${i + 1}.webp`, `Sơ đồ xếp tấm ${i + 1}: ${c} chi tiết, tận dụng ${p}`)}<p><b>${p}</b>${c} chi tiết</p></li>`).join('')}</ol>
</div>
<div class="n-tube">
<div class="n-text">
<h3>Khung thép hộp</h3>
<p>13 thanh, 3 loại tiết diện, 4 cây phôi 6 m. Smart Frame đọc cut list, kiểm tra từng góc vát 45° rồi xếp thanh lên cây. Phiếu cắt, khai triển 1:1 và tem QR xuất cùng một gói.</p>
<a class="more" href="${link('xep-ong')}">Cách xếp ống ${arrow}</a>
</div>
<figure>${img('/assets/ui/layout.webp', 'Màn hình Xếp thanh của Smart Frame: hai cây phôi 6 mét chia thành các đoạn theo mã thanh')}</figure>
</div>
</section>`;

const ai = `
<section class="ai" id="tro-ly-ai">
<div class="ai-text">
<h2>Gửi ảnh bản vẽ, nhận lại một Part</h2>
<p>Đăng nhập Claude ngay trong KitSolid, đính kèm ảnh hoặc mô tả bằng tiếng Việt. KitSolid dựng Part trong SOLIDWORKS, đo lại rồi gửi hình chiếu và mặt cắt để Claude tự đối chiếu, tối đa năm lượt sửa.</p>
<blockquote>Dựng mặt bích Ø120 mm, dày 12 mm, lỗ tâm Ø40 mm. Tạo 4 lỗ xuyên Ø10 mm cách đều trên đường tròn Ø90 mm.</blockquote>
<a class="more" href="${link('tro-ly-ai')}">Cách dùng Trợ lý AI ${arrow}</a>
<p class="note">Claude bản miễn phí có hạn mức riêng. KitSolid, SOLIDWORKS và Claude dùng giấy phép khác nhau.</p>
</div>
<figure class="ai-part">${img('/assets/img/ai-part.webp', 'Chi tiết tấm gấp dựng trong SOLIDWORKS bằng Trợ lý AI')}<figcaption>Part trong SOLIDWORKS</figcaption></figure>
<figure class="ai-review">${img('/assets/img/ai-review.webp', 'Bộ ảnh kiểm tra gồm sáu hình chiếu, hai góc 3D và sáu mặt cắt')}<figcaption>Bộ ảnh Claude dùng để kiểm tra</figcaption></figure>
</section>`;

const demo = `
<section class="demo" id="mo-hinh"><span id="detail"></span>
<div class="sec-head"><h2>Khách xem mô hình ngay trên trình duyệt</h2><p>Công cụ Xuất 3D đóng cả cụm vào một tệp HTML. Người nhận xoay, phân rã và phóng to mà không cần cài SOLIDWORKS.</p></div>
<div class="v3d" data-viewer>
<div class="v3d-stage" tabindex="0" role="img" aria-label="Mô hình 3D cụm Ariadne. Dùng phím mũi tên để xoay.">${img('/assets/img/explode-shade-900.webp', 'Cụm Ariadne đang phân rã')}<button class="btn load" type="button">Mở mô hình 3D <small>1,8 MB</small></button></div>
<div class="v3d-bar">
<label>Phân rã <input type="range" min="0" max="100" value="80" data-explode disabled></label>
<button type="button" data-zoom="1.25" aria-label="Phóng to" disabled>+</button><button type="button" data-zoom="0.8" aria-label="Thu nhỏ" disabled>−</button><button type="button" data-reset disabled>Về góc đầu</button>
<a class="more" href="/Ariadne" target="_blank" rel="noopener">Mở tệp HTML mẫu ${arrow}</a>
</div>
</div>
</section>`;

const learn = `
<section class="learn">
<div class="l-guide">
<h2>Học theo từng việc</h2>
<p>Mỗi công cụ có một trang hướng dẫn: chuẩn bị gì, bấm nút nào, kết quả ra sao và cách xử lý khi sai.</p>
<ul>${['cai-dat', 'chon-tep', 'ban-ve', 'kiem-tra', 'xep-phoi', 'xuat-3d'].map((id) => { const g = guides.find((x) => x.id === id); return `<li><a href="/huong-dan/${g.slug}">${g.h1}</a></li>`; }).join('')}</ul>
<a class="more" href="/huong-dan">Tất cả ${guides.length} bài hướng dẫn ${arrow}</a>
</div>
<a class="l-lab" href="/thuc-hanh">
<figure><div class="crop">${img('/assets/ui/drawingLoaded.webp', 'Màn hình Bản vẽ từ lắp trong bài thực hành')}<i class="redline" aria-hidden="true"></i></div></figure>
<h2>Bấm thử trước khi cài</h2>
<p>15 bài thực hành trên ảnh chụp thật của KitSolid V9, có giọng đọc hướng dẫn từng nút.</p>
<span class="more">Mở bài thực hành ${arrow}</span>
</a>
</section>`;

const get = `
<section class="get" id="tai-ve">
<div class="get-main" id="download">
<h2>Tải KitSolid V9</h2>
<p>Bộ cài Desktop đã kèm Add-in. Lần đầu mở, bạn kích hoạt được 30 ngày dùng thử.</p>
<p class="cta"><a class="btn" href="${DL.desktop}">Tải Desktop ${V.desktop} ${down}</a><a class="btn ghost" href="${DL.addin}">Chỉ tải Add-in ${V.addin}</a></p>
<p class="note"><a href="${DL.sha}" rel="noopener">Mã SHA-256 để đối chiếu</a>, <a href="/EULA.txt">điều khoản sử dụng</a>, <a href="${link('cai-dat')}">cách cài đặt</a></p>
<p class="note">Muốn thử trên cụm lắp của bạn? Nhắn <a href="${ZALO.url}" target="_blank" rel="noopener">Zalo ${ZALO.text}</a>.</p>
</div>
<table class="spec">
<caption>Yêu cầu máy</caption>
<tbody>
<tr><th scope="row">Hệ điều hành</th><td>Windows 10 hoặc 11, 64-bit</td></tr>
<tr><th scope="row">SOLIDWORKS</th><td>2020 trở lên</td></tr>
<tr><th scope="row">RAM</th><td>8 GB, nên có 16 GB cho cụm lớn</td></tr>
<tr><th scope="row">Ổ đĩa</th><td>Khoảng 3 GB trống</td></tr>
<tr><th scope="row">Mạng</th><td>Chỉ cần khi dùng AI</td></tr>
</tbody>
</table>
</section>`;

const faqSec = `
<section class="faq" id="faq">
<h2>Hỏi đáp</h2>
<div>${faq.map(({ q, a }, i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</section>`;

export default () => page({
  url: '/', key: 'home', cls: 'home',
  title: 'KitSolid V9: xuất bản vẽ, nesting và xuất 3D cho SOLIDWORKS',
  desc: 'KitSolid tạo bản vẽ chi tiết từ cụm lắp SOLIDWORKS, xếp phôi tấm và ống, kiểm tra hồ sơ, xuất 3D HTML cho khách. Tải bản Windows, dùng thử 30 ngày.',
  css: ['home'], js: ['home'],
  // Liên kết bài thực hành cũ có dạng /?bai=ban-ve&buoc=3
  head: `<script>if(/[?&]bai=/.test(location.search))location.replace('/thuc-hanh'+location.search)</script>\n<link rel="modulepreload" href="${asset('/assets/js/home.js')}">\n`,
  ld: [
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'KitSolid', inLanguage: 'vi', publisher: { '@id': `${SITE}/#org` } },
    {
      '@type': 'SoftwareApplication', '@id': `${SITE}/#app`, name: 'KitSolid Desktop V9', applicationCategory: 'DesignApplication', applicationSubCategory: 'CAD',
      operatingSystem: 'Windows 10, Windows 11', softwareVersion: V.desktop, softwareRequirements: 'SOLIDWORKS 2020 trở lên', memoryRequirements: '8 GB', storageRequirements: '3 GB',
      url: `${SITE}/`, downloadUrl: SITE + DL.desktop, inLanguage: ['vi', 'en'], image: `${SITE}/assets/img/og.png`, screenshot: `${SITE}/assets/ui/drawingQR.webp`,
      softwareHelp: `${SITE}/huong-dan`, publisher: { '@id': `${SITE}/#org` }, featureList: tools.map((t) => t[0]),
    },
    faqLd(faq),
  ],
  body: hero + sheetSec + bom + nest + ai + demo + learn + get + faqSec,
});
