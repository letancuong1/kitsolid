// Trang chủ: thanh kéo mô hình/nét vẽ, bộ tờ bản vẽ, ảnh xem trước của bảng kê, mô hình 3D.
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];

const stage = $('.wipe-stage');
if (stage) {
  const input = $('input', stage), imgs = $$('img', stage);
  Promise.all(imgs.map((i) => i.decode().catch(() => {}))).then(() => stage.classList.add('play'));
  const set = () => { stage.classList.remove('play'); stage.style.setProperty('--x', input.value + '%'); };
  input.addEventListener('input', set);
  input.addEventListener('pointerdown', () => { stage.classList.remove('play'); stage.style.setProperty('--x', input.value + '%'); });
}

const sheets = $('[data-sheets]');
if (sheets) {
  const btns = $$('.thumbs button', sheets), big = $('.big', sheets), im = $('img', big), cap = $('.v-cap', sheets);
  const src = (n) => `/assets/sheets/0${n}.webp`;
  btns.forEach((b) => {
    b.onclick = () => {
      btns.forEach((x) => x.toggleAttribute('aria-current', x === b)); b.setAttribute('aria-current', 'true');
      im.src = src(b.dataset.n); im.alt = `Tờ ${b.dataset.n}: ${b.dataset.t}`;
      cap.innerHTML = `<b>Tờ ${b.dataset.n}</b> <span>${b.dataset.t}</span><small>${b.dataset.d}</small>`;
    };
    b.onpointerenter = () => { new Image().src = src(b.dataset.n); };
  });
  big.onclick = () => window.ksZoom(btns.map((b) => ({ src: src(b.dataset.n), title: b.dataset.t })), btns.findIndex((b) => b.hasAttribute('aria-current')));
}

const shot = $('.bom-shot img');
if (shot) {
  const rows = $$('.bom tbody tr');
  const show = (r) => { rows.forEach((x) => x.classList.toggle('on', x === r)); if (shot.getAttribute('src') !== r.dataset.shot) shot.src = r.dataset.shot; };
  rows.forEach((r) => { r.onpointerenter = () => show(r); r.addEventListener('focusin', () => show(r)); });
  rows[0].classList.add('on');
}

const box = $('[data-viewer]');
if (box) {
  const host = $('.v3d-stage', box), open = $('.load', box), slider = $('[data-explode]', box);
  open.onclick = async () => {
    open.disabled = true; open.textContent = 'Đang tải mô hình…';
    try {
      const { createViewer } = await import('./viewer.js');
      const v = await createViewer();
      host.classList.add('live'); v.explode(slider.value / 100, true); v.mount(host);
      box.querySelectorAll(':disabled').forEach((x) => { x.disabled = false; });
      slider.oninput = () => v.explode(slider.value / 100);
      $$('[data-zoom]', box).forEach((b) => { b.onclick = () => v.zoom(+b.dataset.zoom); });
      $('[data-reset]', box).onclick = () => { v.reset(); };
      host.focus({ preventScroll: true });
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { slider.value = 0; v.explode(0); }
    } catch (e) {
      console.error(e); open.disabled = false; open.textContent = 'Không mở được, bấm để thử lại';
    }
  };
}
