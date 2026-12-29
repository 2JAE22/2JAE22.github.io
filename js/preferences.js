(() => {
  const root = document.documentElement;
  const korean = root.lang === 'ko';
  const theme = document.querySelector('.theme');
  const menu = document.querySelector('.menu');
  const toggle = document.querySelector('.menu__toggle');
  const menuBreak = matchMedia('(max-width:1023px)');

  function setTheme(mode) {
    root.dataset.theme = mode;
    const dark = mode === 'dark';
    theme.title = korean
      ? (dark ? '라이트 모드로 전환' : '다크 모드로 전환')
      : (dark ? 'Switch to light mode' : 'Switch to dark mode');
    theme.setAttribute('aria-label', theme.title);
  }

  setTheme(root.dataset.theme);
  theme.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    try { localStorage.setItem('jaegun-theme', root.dataset.theme); } catch (_) {}
  });
  window.addEventListener('storage', event => {
    if (event.key === 'jaegun-theme') setTheme(event.newValue === 'dark' ? 'dark' : 'light');
  });
  window.addEventListener('pageshow', e => {
    if (e.persisted) {
      try { setTheme(localStorage.getItem('jaegun-theme') === 'dark' ? 'dark' : 'light'); } catch (_) {}
    }
  });

  // Keep a direct link to a section on the translated page.
  const keepAnchor = () => {
    document.querySelectorAll('.language a').forEach(link => { link.hash = location.hash; });
  };
  keepAnchor();
  window.addEventListener('hashchange', keepAnchor);

  if (menu && toggle) {
    const behindMenu = document.querySelectorAll('.preferences, .page, .header__title, .header__logo, .footer');
    function showMenu(open) {
      menu.classList.toggle('menu--open', open);
      toggle.setAttribute('aria-expanded', String(open));
      behindMenu.forEach(el => { el.inert = open; });
    }
    toggle.addEventListener('click', () => showMenu(!menu.classList.contains('menu--open')));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => showMenu(false)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.classList.contains('menu--open')) {
        showMenu(false);
        toggle.focus();
      }
    });
    menuBreak.addEventListener('change', () => showMenu(false));
  }
})();

document.querySelector('.print-cv')?.addEventListener('click', () => window.print());

// Leave the browser's controls available without JS. On small screens their
// gradient would cover the poster text, so show a play button until playback.
document.querySelectorAll('.demo-player').forEach(player => {
  const video = player.querySelector('video');
  const start = player.querySelector('.demo-start');
  if (!video.canPlayType('video/mp4')) return;
  const showControls = () => {
    start.hidden = true;
    video.controls = true;
  };
  video.addEventListener('play', showControls, { once: true });
  start.addEventListener('click', () => {
    showControls();
    video.focus({ preventScroll: true });
    video.play().catch(() => { /* The visitor can retry using the native controls. */ });
  });
  video.controls = false;
  start.hidden = false;
});

const slider = document.querySelector('.compare input');
if (slider) {
  const changeSplit = () => {
    slider.parentElement.style.setProperty('--split', slider.value + '%');
    slider.setAttribute('aria-valuetext', slider.value + '%');
  };
  changeSplit();
  slider.addEventListener('input', changeSplit);
}
const reader = document.querySelector('[data-reader]');
if (reader) {
  const filters = [...reader.querySelectorAll('button')];
  const marks = [...reader.querySelectorAll('mark')];
  filters.forEach((button, index) => button.addEventListener('click', () => {
    filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn === button)));
    marks.forEach((mark, i) => mark.classList.toggle('plain', index !== 0 && index !== i + 1));
  }));
}
const slideshow = document.querySelector('[data-slides]');
if (slideshow) {
  const slides = [...slideshow.querySelectorAll('.slide')];
  let current = 0;
  const display = offset => {
    current = (current + offset + slides.length) % slides.length;
    slides.forEach((slide, index) => { slide.hidden = index !== current; });
  };
  slideshow.querySelectorAll('button').forEach((button, i) => button.addEventListener('click', () => display(i ? 1 : -1)));
  display(0);
}
