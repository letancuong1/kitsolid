const modelImage = document.querySelector('#model-img');
const views = {
  iso: ['perspective', 'góc trục đo'],
  front: ['front', 'phía trước'],
  right: ['right', 'bên phải']
};
const viewButtons = document.querySelectorAll('[data-view]');
for (const button of viewButtons) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const [image, description] = views[button.dataset.view];
    modelImage.src = 'ariadne/' + image + '.webp';
    modelImage.alt = 'Cụm máy cắt ép Ariadne nhìn từ ' + description;
    lineModel.src = 'media/compare-' + button.dataset.view + '.webp';
    modelImage.classList.remove('change-view');
    void modelImage.offsetWidth;
    modelImage.classList.add('change-view');
    for (const other of viewButtons) other.setAttribute('aria-pressed', String(other === button));
  });
}

const guideSections = ['cai-dat', 'kich-hoat', 'chon-tep', 'kiem-tra', 'thuoc-tinh', 'ban-ve', 'xep-phoi', 'xep-ong', 'to-mau', 'xuat-3d', 'addin', 'tim-file', 'phan-ra', 'bu-long', 'chat-ai', 'huong-dan'];
function openLegacyGuide() {
  if (guideSections.includes(location.hash.slice(1))) location.replace("huong-dan.html" + location.hash);
}
openLegacyGuide();
window.addEventListener("hashchange", openLegacyGuide);

const dialog = document.querySelector('#viewer');
const frameHost = document.querySelector('#frame-host');
document.querySelector('#open-view').addEventListener('click', event => {
  if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const frame = document.createElement('iframe');
  frame.title = 'Trình xem 3D tương tác của cụm lắp Ariadne';
  frame.allowFullscreen = true;
  frame.src = event.currentTarget.href;
  frameHost.replaceChildren(frame);
  dialog.showModal();
});
document.querySelector('#close-view').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => frameHost.replaceChildren());
const compareToggle = document.querySelector('.compare-toggle');
const comparison = document.querySelector('.comparison');
const rangeLabel = document.querySelector('.compare-range');
const compareSlider = rangeLabel.querySelector('input');
const lineModel = document.querySelector('#line-model');
compareToggle.addEventListener('click', () => {
  const enabled = comparison.hidden;
  comparison.hidden = !enabled;
  rangeLabel.hidden = !enabled;
  compareToggle.setAttribute('aria-pressed', String(enabled));
});
compareSlider.addEventListener('input', () => {
  comparison.style.setProperty('--split', compareSlider.value + '%');
  rangeLabel.querySelector('output').value = compareSlider.value + '%';
});
