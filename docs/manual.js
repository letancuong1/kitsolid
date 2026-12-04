const lessons = [...document.querySelectorAll('.lesson')];
const menu = document.querySelector('.guide-nav');
const links = [...menu.querySelectorAll('[data-lesson]')];
const filter = document.querySelector('#topic-filter');
const compactMenu = document.querySelector('#compact-menu');
const videos = document.querySelectorAll('.guided-video video');

function normalizeTerm(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();
}
const searchText = new Map(lessons.map(lesson => [lesson.id, normalizeTerm(lesson.innerText || lesson.textContent)]));
function filterLessons() {
  const terms = normalizeTerm(filter.value).trim().split(/\s+/);
  for (const link of links) {
    const content = normalizeTerm(link.textContent) + ' ' + searchText.get(link.dataset.lesson);
    link.hidden = !terms.every(term => content.includes(term));
  }
  for (const group of menu.querySelectorAll('.topic-group')) {
    group.hidden = !group.querySelector('a:not([hidden])');
  }
  menu.querySelector('.search-empty').hidden = links.some(link => !link.hidden);
  menu.classList.toggle('searching', Boolean(filter.value.trim()));
}
filter.addEventListener('input', filterLessons);

function showLesson(id, moveFocus) {
  const active = document.getElementById(id);
  if (!active?.classList.contains('lesson')) return;
  for (const video of videos) {
    if (!active.contains(video)) video.pause();
  }
  for (const lesson of lessons) lesson.hidden = lesson !== active;
  for (const link of links) {
    if (link.dataset.lesson === id) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  compactMenu.value = id;
  if (moveFocus) {
    active.scrollIntoView({block:'start',behavior:'instant'});
    active.focus({preventScroll:true});
  }
}
function goTo(id) {
  if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
  filter.value = '';
  filterLessons();
  showLesson(id, true);
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target?.classList.contains('lesson')) return;
  event.preventDefault();
  goTo(target.id);
});
compactMenu.addEventListener('change', () => goTo(compactMenu.value));
function restoreChapter() {
  const id = location.hash.slice(1);
  if (lessons.some(lesson => lesson.id === id)) showLesson(id, true);
  else showLesson('cai-dat', false);
}
restoreChapter();
window.addEventListener('hashchange', restoreChapter);

for (const button of document.querySelectorAll('[data-seconds]')) {
  button.addEventListener('click', () => {
    const video = button.closest('.guided-video').querySelector('video');
    const seconds = Number(button.dataset.seconds);
    const seek = () => { video.currentTime = seconds; };
    if (video.readyState >= 1) seek();
    else video.addEventListener('loadedmetadata', seek, {once:true});
    video.play().catch(() => video.focus());
  });
}

const imageView = document.querySelector('#image-view');
const pane = imageView.querySelector('.image-pane');
const enlarged = pane.querySelector('img');
const scaleButton = imageView.querySelector('.image-scale');
scaleButton.addEventListener('click', () => {
  const original = pane.classList.toggle('original');
  scaleButton.textContent = original ? 'Vừa màn hình' : 'Cỡ gốc';
});
imageView.setAttribute('aria-label', 'Xem hình hướng dẫn');
imageView.querySelector('.image-close').addEventListener('click', () => imageView.close());
document.addEventListener('click', event => {
  const link = event.target.closest('.lesson figure a[href]');
  const thumb = link?.querySelector('img');
  if (!thumb || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  enlarged.src = thumb.dataset.still || thumb.src;
  enlarged.alt = thumb.alt;
  imageView.querySelector('.image-tools span').textContent = thumb.alt;
  pane.classList.remove('original');
  scaleButton.textContent = 'Cỡ gốc';
  imageView.showModal();
});
