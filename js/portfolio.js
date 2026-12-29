'use strict';

const html = document.documentElement;
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const theme = document.querySelector('.theme');

function save(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

function updateTheme() {
  html.classList.toggle('system-dark', systemTheme.matches);
  const dark = html.dataset.theme ? html.dataset.theme === 'dark' : systemTheme.matches;
  theme.setAttribute('aria-pressed', String(dark));
  theme.title = dark ? theme.dataset.light : theme.dataset.dark;
}

theme.addEventListener('click', () => {
  html.dataset.theme = theme.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  save('theme', html.dataset.theme);
  updateTheme();
});
if (systemTheme.addEventListener) systemTheme.addEventListener('change', updateTheme);
else systemTheme.addListener(updateTheme);
updateTheme();

const languages = document.querySelectorAll('.languages a');
function preserveSection() {
  for (const link of languages) link.hash = location.hash;
}
preserveSection();
window.addEventListener('hashchange', preserveSection);
for (const link of languages) {
  link.addEventListener('click', () => save('language', link.hreflang));
}

const menu = document.querySelector('.burger');
const header = document.querySelector('.header');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  header.classList.toggle('open', open);
}
menu.addEventListener('click', event => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  setMenu(open);
  if (open && event.detail === 0) header.querySelector('nav a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});

for (const slider of document.querySelectorAll('.compare input')) {
  const compare = slider.closest('.compare');
  const update = () => {
    compare.style.setProperty('--split', slider.value + '%');
    compare.classList.toggle('at-start', slider.valueAsNumber < 24);
    compare.classList.toggle('at-end', slider.valueAsNumber > 70);
    slider.setAttribute('aria-valuetext', slider.dataset.original + ' ' + slider.value + '%, ' +
      slider.dataset.depth + ' ' + (100 - slider.value) + '%');
  };
  slider.addEventListener('input', update);
  update();
}

document.querySelector('.print')?.addEventListener('click', () => window.print());

const reader = document.querySelector('[data-reader]');
if (reader) {
  const filters = reader.querySelectorAll('button');
  filters.forEach((button, index) => button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    reader.querySelectorAll('mark').forEach((mark, i) => {
      mark.classList.toggle('plain', index !== 0 && i + 1 !== index);
    });
  }));
}

const deck = document.querySelector('[data-slides]');
if (deck) {
  const slides = deck.querySelectorAll('.slide');
  const [previous, next] = deck.querySelectorAll('button');
  let current = 0;
  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
  }
  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  show(0);
}
