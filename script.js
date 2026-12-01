const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Dark mode switch in the nav. A click saves the choice in this browser.
// Until a choice is saved, the page follows the system setting.
const root = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
function savedTheme() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.setAttribute('aria-checked', t === 'dark');
}
setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
themeBtn.addEventListener('click', () => {
  const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(t);
  try { localStorage.setItem('theme', t); } catch (e) {}
});
systemDark.addEventListener('change', (e) => {
  if (!savedTheme()) setTheme(e.matches ? 'dark' : 'light');
});

// ASCII header. Seven characters in the water lines bob on a loop.
const wv = (dir, delay) => '<span class="wv" style="animation-name:' + dir + ';animation-delay:' + delay + 's">~</span>';
document.getElementById('nature-scene').innerHTML =
  '        /\\                /\\        /\\\n' +
  '       /  \\      /\\      /  \\      /  \\\n' +
  '      /  /\\\\^   /  \\^^\\ /   \ \\/\\  /    \\^\\\n' +
  '~~~' + wv('waveUp', 0.4) + '~~~~~~~~~~' + wv('waveUp', 1.6) + '~~~~~~~~~~~~~~~~' + wv('waveUp', 0.1) + '~~~' + wv('waveUp', 0.9) + '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n' +
  '  ~~~   ~~~~  ~~~   ~~~~   ' + wv('waveDown', 0.8) + '~~  ~~~~   ~~~   ~~' + wv('waveUp', 0) + '~  ~~~   ~~~' + wv('waveUp', 0.6) + '  ~~~  ';

// Scroll reveal. Each element fades in once, the first time it enters the
// viewport. Elements that arrive together are staggered by 40 ms.
const revealTargets = document.querySelectorAll(
  'main h2, main h3, #about p, #about ul, .about-photo, .teaching-note, ' +
  '.paper-card, .teaching-card, .news-card');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
      const el = e.target;
      el.style.transitionDelay = Math.min(i * 40, 240) + 'ms';
      el.classList.add('in');
      el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
      revealObserver.unobserve(el);
    });
  }, { rootMargin: '0px 0px -5% 0px' });
  revealTargets.forEach(el => { el.classList.add('reveal'); revealObserver.observe(el); });
}

// Highlight the nav link for the section in view.
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#sticky-nav a');
let navTick = false;
function updateNav() {
  let current = '';
  sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 100) current = sec.id; });
  navLinks.forEach(a => { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
  navTick = false;
}
window.addEventListener('scroll', () => {
  if (!navTick) { navTick = true; requestAnimationFrame(updateNav); }
}, { passive: true });

// Expand and collapse abstracts. A click anywhere on the row header
// toggles the body, except on a link.
document.querySelectorAll('.paper-header').forEach(header => {
  const card = header.closest('.paper-card');
  const btn = header.querySelector('.paper-toggle');
  const body = card.querySelector('.paper-body');
  if (!btn || !body) return;
  body.addEventListener('transitionend', () => {
    // Release the fixed height once open so the text can reflow on resize.
    if (card.classList.contains('is-open')) body.style.maxHeight = 'none';
  });
  header.addEventListener('click', (ev) => {
    if (ev.target.closest('a')) return;
    const open = card.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? '−' : '+';
    if (open) {
      body.style.maxHeight = body.scrollHeight + 'px';
    } else {
      body.style.maxHeight = body.scrollHeight + 'px';
      requestAnimationFrame(() => requestAnimationFrame(() => { body.style.maxHeight = '0'; }));
    }
  });
});

// Press: show or hide the stories past the first four in a topic.
document.querySelectorAll('.news-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const open = btn.closest('.news-card').classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? btn.dataset.less : btn.dataset.more;
  });
});

// Research themes typed out in the bar under the nav.
const themes = ['climate change','water management','energy policy','environmental valuation',
  'urban transportation','outdoor recreation','public goods', 'consumer behavior', 'externalities'];
const ticker = document.getElementById('themes-ticker');
if (reduceMotion) {
  ticker.textContent = themes.slice(0, 4).join(', ');
} else {
  let ti = 0, ci = 0, deleting = false;
  (function typeTicker() {
    const word = themes[ti];
    if (!deleting) {
      ci++; ticker.textContent = word.slice(0, ci);
      if (ci === word.length) { deleting = true; setTimeout(typeTicker, 1500); return; }
      setTimeout(typeTicker, 45);
    } else {
      ci--; ticker.textContent = word.slice(0, ci);
      if (ci === 0) { deleting = false; ti = (ti + 1) % themes.length; setTimeout(typeTicker, 250); return; }
      setTimeout(typeTicker, 25);
    }
  })();
}
