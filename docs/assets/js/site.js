// Dùng chung cho mọi trang: menu điện thoại và khung xem ảnh lớn.
(() => {
  const menu = document.querySelector('.menu');
  if (menu) {
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') menu.open = false; });
    addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
  }
  // items: [{src, title}]
  window.ksZoom = (items, i = 0) => {
    const d = document.createElement('dialog');
    d.className = 'zoom';
    d.setAttribute('aria-label', 'Xem ảnh lớn');
    d.innerHTML = '<header><span></span><button data-p aria-label="Ảnh trước">←</button><button data-n aria-label="Ảnh sau">→</button><button data-z>Phóng to</button><button data-x>Đóng</button></header><div class="z-body"><img alt=""></div>';
    const $ = (s) => d.querySelector(s), im = $('img');
    const big = (v) => { d.classList.toggle('big', v); $('[data-z]').textContent = v ? 'Vừa màn hình' : 'Phóng to'; };
    const go = (n) => {
      i = Math.max(0, Math.min(items.length - 1, n));
      im.src = items[i].src; im.alt = items[i].title;
      $('span').textContent = (items.length > 1 ? `${i + 1}/${items.length}  ` : '') + items[i].title;
      $('[data-p]').disabled = !i; $('[data-n]').disabled = i === items.length - 1;
      big(false);
    };
    if (items.length < 2) { $('[data-p]').hidden = $('[data-n]').hidden = true; }
    $('[data-p]').onclick = () => go(i - 1);
    $('[data-n]').onclick = () => go(i + 1);
    $('[data-x]').onclick = () => d.close();
    $('[data-z]').onclick = () => big(!d.classList.contains('big'));
    im.onclick = () => big(!d.classList.contains('big'));
    $('.z-body').onclick = (e) => { if (e.target !== im) d.close(); };
    d.onkeydown = (e) => { if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'ArrowRight') go(i + 1); };
    const from = document.activeElement;
    d.onclose = () => { d.remove(); from?.focus?.({ preventScroll: true }); };
    document.body.append(d); go(i); d.showModal();
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-zoom-img]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !window.HTMLDialogElement) return;
    e.preventDefault();
    window.ksZoom([{ src: a.href, title: a.querySelector('img')?.alt || '' }]);
  });
})();

// Trên máy tính, ẩn nút Zalo khi khung đầu trang chủ còn chiếm màn hình để không che khung tên.
{
  const z = document.querySelector('.zalo'), hero = document.querySelector('.hero');
  if (z && hero) {
    const wide = matchMedia('(min-width:701px)');
    let on = false;
    const set = () => z.classList.toggle('off', on && wide.matches);
    new IntersectionObserver(([e]) => { on = e.intersectionRatio > .6; set(); }, { threshold: [0, .6, 1] }).observe(hero);
    wide.addEventListener('change', set);
  }
}
