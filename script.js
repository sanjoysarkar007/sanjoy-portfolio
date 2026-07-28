// Nav toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Field-record thread: draws itself as you scroll through the timeline,
// like a signal trace confirming each posting in the record.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fill = document.querySelector('.thread-fill');
const timeline = document.querySelector('.timeline');

if (fill && timeline && !reduceMotion) {
  const length = timeline.offsetHeight;
  fill.setAttribute('stroke-dasharray', String(length));

  const updateThread = () => {
    const rect = timeline.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const total = rect.height + viewportH * 0.6;
    const scrolled = Math.min(Math.max(viewportH * 0.8 - rect.top, 0), total);
    const progress = total > 0 ? scrolled / total : 0;
    fill.setAttribute('stroke-dashoffset', String(length * (1 - progress)));
  };

  updateThread();
  window.addEventListener('scroll', updateThread, { passive: true });
  window.addEventListener('resize', updateThread);
} else if (fill) {
  fill.setAttribute('stroke-dasharray', 'none');
  fill.setAttribute('stroke-dashoffset', '0');
}
