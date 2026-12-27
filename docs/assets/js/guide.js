// Trang hướng dẫn: mốc video, mục lục theo vị trí đọc, ô tìm bài.
const $$ = (s) => [...document.querySelectorAll(s)];

const video = document.querySelector('.g-video video');
$$('[data-seek]').forEach((b) => { b.onclick = () => { video.currentTime = +b.dataset.seek; video.play(); video.scrollIntoView({ block: 'nearest' }); }; });

const side = document.querySelector('[data-side]');
if (side) {
  const wide = matchMedia('(min-width: 861px)');
  const sync = () => { side.open = wide.matches; };
  wide.addEventListener('change', sync); sync();
  const cur = side.querySelector('[aria-current]'), pane = side.parentElement;
  if (cur && wide.matches) pane.scrollTop = cur.offsetTop - pane.clientHeight / 2;
}

const toc = $$('.g-toc a');
if (toc.length) {
  const map = new Map(toc.map((a) => [document.getElementById(a.hash.slice(1)), a]));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) toc.forEach((a) => a.classList.toggle('on', a === map.get(e.target))); }), { rootMargin: '-15% 0px -70% 0px' });
  map.forEach((a, el) => el && io.observe(el));
}

const find = document.querySelector('[data-find]');
if (find) {
  const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const items = $$('.gi-list li').map((li) => [li, plain(li.dataset.s)]);
  find.oninput = () => {
    const words = plain(find.value.trim()).split(/\s+/).filter(Boolean); let n = 0;
    items.forEach(([li, s]) => { li.hidden = !words.every((w) => s.includes(w)); if (!li.hidden) n++; });
    $$('[data-group]').forEach((g) => { g.hidden = !g.querySelector('li:not([hidden])'); });
    document.querySelector('[data-none]').hidden = n > 0;
  };
}
