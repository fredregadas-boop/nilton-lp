import { clamp } from './scroll';

const sec = document.querySelector<HTMLElement>('#dia');
const scenes = [...document.querySelectorAll<HTMLElement>('.day-scene')];
const hourButtons = [...document.querySelectorAll<HTMLButtonElement>('.hr-btn')];
const railDots = [...document.querySelectorAll<HTMLElement>('#dayRail i')];
const wide = window.matchMedia('(min-width: 901px)');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lockedIndex: number | null = null;

function applyIndex(idx: number) {
  scenes.forEach((s, i) => s.classList.toggle('on', i === idx));
  hourButtons.forEach((b, i) => {
    b.classList.toggle('on', i === idx);
    b.setAttribute('aria-pressed', String(i === idx));
  });
  railDots.forEach((d, i) => d.classList.toggle('on', i === idx));
}

function step() {
  if (!sec || !wide.matches || prefersReduced || scenes.length === 0) return;
  if (lockedIndex !== null) return;
  const r = sec.getBoundingClientRect();
  const total = Math.max(1, r.height - window.innerHeight);
  const p = clamp(-r.top / total);
  const idx = Math.min(scenes.length - 1, Math.floor(p * scenes.length * 0.999));
  applyIndex(idx);
}

hourButtons.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    if (!sec) return;
    if (!wide.matches || prefersReduced) {
      applyIndex(idx);
      return;
    }
    lockedIndex = idx;
    applyIndex(idx);
    const total = Math.max(1, sec.offsetHeight - window.innerHeight);
    const secTop = sec.getBoundingClientRect().top + window.scrollY;
    const targetScroll = secTop + ((idx + 0.5) / scenes.length) * total;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    window.setTimeout(() => {
      lockedIndex = null;
    }, 650);
  });
});

window.addEventListener('scroll', () => requestAnimationFrame(step), {
  passive: true,
});
window.addEventListener('resize', () => requestAnimationFrame(step));
step();
