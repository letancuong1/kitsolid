// Respect the system preference until the reader explicitly picks a display mode.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
for (const figure of document.querySelectorAll('.walkthrough')) {
  const image = figure.querySelector('img[data-motion]');
  const toggle = figure.querySelector('.motion-control');
  const links = figure.querySelectorAll('.guide-image, #zoom');
  let userChoice;
  function renderGuideImage() {
    const playing = userChoice ?? !motionPreference.matches;
    const path = playing ? image.dataset.motion : image.dataset.still;
    image.src = path;
    for (const link of links) link.href = path;
    toggle.textContent = playing ? 'Xem ảnh tĩnh' : 'Phát ảnh động';
  }
  toggle.addEventListener('click', () => {
    userChoice = !(userChoice ?? !motionPreference.matches);
    renderGuideImage();
  });
  figure.addEventListener('guide-source-change', renderGuideImage);
  motionPreference.addEventListener('change', renderGuideImage);
  renderGuideImage();
  toggle.hidden = false;
}
