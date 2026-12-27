import fs from 'node:fs';
import path from 'node:path';
import { page, crumbs, asset, logo, ROOT, SITE } from '../layout.mjs';

const symbols = fs.readFileSync(path.join(ROOT, 'site/content/icons.svg'), 'utf8');

export default () => page({
  url: '/thuc-hanh', key: 'lab', title: 'Thực hành KitSolid V9 trên trình duyệt',
  desc: '15 bài thực hành KitSolid V9 ngay trên web: xuất bản vẽ, nesting, kiểm tra file, xuất 3D. Bấm theo từng nút trên ảnh chụp thật, có giọng đọc.',
  css: ['lab'], js: ['lab'],
  head: `<link rel="modulepreload" href="${asset('/assets/js/lab.js')}">\n`,
  ld: [
    crumbs([['Trang chủ', '/'], ['Thực hành', '/thuc-hanh']]),
    { '@type': 'LearningResource', name: 'Thực hành KitSolid V9 trên trình duyệt', url: `${SITE}/thuc-hanh`, inLanguage: 'vi', learningResourceType: 'Bài thực hành tương tác', isAccessibleForFree: true, provider: { '@id': `${SITE}/#org` } },
  ],
  body: `${symbols}
<div class="lab">
<header class="lab-head"><h1>Bấm thử KitSolid trên trình duyệt</h1>
<p class="lead">Chọn một công cụ, bấm theo khung đỏ hoặc bật Demo để xem tự chạy. Ảnh chụp từ KitSolid V9, dữ liệu là cụm mẫu. Tệp trên máy bạn không bị đụng đến.</p></header>
<div class="desk">
<div id="toolList" role="group" aria-label="Chọn bài thực hành"></div>
<div id="toolPane" aria-live="polite"></div>
</div>
<p id="count" class="note">15 bài thực hành</p>
<noscript><p class="note">Bài thực hành cần JavaScript. Bạn có thể đọc <a href="/huong-dan">hướng dẫn bằng chữ và ảnh</a>.</p></noscript>
</div>
<dialog id="practice" aria-label="Thực hành KitSolid Desktop" aria-describedby="tip">
<div class="tourTop">
${logo}
<b>KitSolid V9</b>
<select id="lesson" aria-label="Chọn bài thực hành"></select>
<small>Thực hành với dữ liệu mẫu</small>
<button id="autoDemo" aria-pressed="false" title="Tự chạy từ bước hiện tại">▶ Demo</button>
<button id="voice" title="Bật hoặc tắt thuyết minh" aria-pressed="false">Giọng đọc</button>
<button id="startAgain" title="Làm lại" aria-label="Làm lại">↻</button>
<button id="expand" title="Toàn màn hình" aria-label="Toàn màn hình">⛶</button>
<button id="exitTour" aria-label="Đóng bài thực hành">×</button>
</div>
<div class="track"><div id="progress"></div></div>
<div id="simulation"></div>
<audio id="speech" preload="none"></audio>
<svg id="pointer" viewBox="0 0 28 32" aria-hidden="true"><path d="M3 2v23l6.500-6 4 9.500 4.500-2-4-9h9z"/></svg>
<div class="tourNote" id="coach">
<p id="tip" aria-live="polite"></p>
<div class="tourButtons"><strong id="stepNum"></strong>
<button id="listen" title="Phát lời dẫn" aria-label="Phát lời dẫn">▶</button>
<button id="previous" aria-label="Quay lại">←</button>
<button id="forward" aria-label="Bước tiếp theo">Tiếp →</button></div>
</div>
</dialog>`,
});
