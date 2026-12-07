import { clamp, cssVar, easeInOutCubic, fitCanvas, rng } from './scroll';

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const htmlEl = document.documentElement;
const countEl = document.querySelector<HTMLElement>('.intro .count');

if (prefersReduced) {
  htmlEl.classList.add('open', 'opened');
} else {
  let n = 0;
  const timer = window.setInterval(() => {
    n = Math.min(100, n + Math.ceil(Math.random() * 14));
    if (countEl) countEl.textContent = String(n);
    if (n >= 100) {
      window.clearInterval(timer);
      htmlEl.classList.add('open');
      window.setTimeout(() => htmlEl.classList.add('opened'), 1650);
    }
  }, 36);
}

const blobs: Array<[number, number, number]> = [
  [0.18, 0.42, 0.1],
  [0.3, 0.55, 0.12],
  [0.45, 0.4, 0.13],
  [0.6, 0.5, 0.12],
  [0.75, 0.38, 0.1],
  [0.82, 0.55, 0.09],
  [0.52, 0.66, 0.1],
  [0.68, 0.68, 0.08],
];

interface Point {
  x: number;
  y: number;
  kind: 'dc' | 'clean' | 'people' | 'land';
  size: number;
  phase: number;
}

const R = rng(7);
const points: Point[] = [];
for (let i = 0; i < 1600; i++) {
  const b = blobs[i % blobs.length];
  const a = R() * Math.PI * 2;
  const r = Math.sqrt(-2 * Math.log(R() + 1e-6)) * b[2] * 0.55;
  const x = b[0] + Math.cos(a) * r * 1.4;
  const y = b[1] + Math.sin(a) * r;
  if (x < 0.05 || x > 0.95 || y < 0.15 || y > 0.88) continue;
  const u = R();
  const kind: Point['kind'] =
    u < 0.09 ? 'dc' : u < 0.2 ? 'clean' : u < 0.5 ? 'people' : 'land';
  points.push({ x, y, kind, size: 0.7 + R() * 1.3, phase: R() * Math.PI * 2 });
}

const glCanvas = document.querySelector<HTMLCanvasElement>('#gl');
let palette = {
  land: cssVar('--rule2') || '#45433E',
  dc: cssVar('--k-dc') || '#4B96FF',
  clean: cssVar('--k-clean') || '#45E19A',
  people: cssVar('--k-people') || '#C4D0E8',
};

function refreshPalette() {
  palette = {
    land: cssVar('--rule2') || '#45433E',
    dc: cssVar('--k-dc') || '#4B96FF',
    clean: cssVar('--k-clean') || '#45E19A',
    people: cssVar('--k-people') || '#C4D0E8',
  };
}

function drawAmbient(now: number) {
  if (!glCanvas) return;
  const [g, w, h] = fitCanvas(glCanvas);
  if (!g) return;
  g.clearRect(0, 0, w, h);

  const heroFade = clamp(1 - window.scrollY / Math.max(1, window.innerHeight * 0.9));
  if (heroFade <= 0.01) return;

  const t = now / 1000;
  const base = Math.min(w, h * 1.6);
  const ox = w * 0.5;
  const oy = h * 0.52;

  for (const p of points) {
    const px = ox + (p.x - 0.5) * base + (prefersReduced ? 0 : Math.sin(t * 0.35 + p.phase) * 1.4);
    const py = oy + (p.y - 0.5) * base * 0.62;
    g.globalAlpha = (p.kind === 'land' ? 0.28 : 0.6) * heroFade;
    g.fillStyle = palette[p.kind];
    g.beginPath();
    g.arc(px, py, p.size * (p.kind === 'dc' ? 1.5 : 1), 0, Math.PI * 2);
    g.fill();

    if (p.kind === 'dc') {
      g.globalAlpha = 0.1 * heroFade;
      g.beginPath();
      g.arc(px, py, p.size * 4.5, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.globalAlpha = 1;
}

const endmap = document.querySelector<HTMLElement>('#endmap');
const endCv = document.querySelector<HTMLCanvasElement>('#endCv');
let endDrawn = false;
let lastT = -1;

function drawEnd() {
  if (!endCv) return;
  const [g, w, h] = fitCanvas(endCv);
  if (!g) return;
  g.clearRect(0, 0, w, h);
  const RR = rng(3);
  const colors = [
    cssVar('--k-dc') || '#4B96FF',
    cssVar('--k-clean') || '#45E19A',
    cssVar('--k-people') || '#C4D0E8',
  ];
  for (let i = 0; i < 2200; i++) {
    const b = blobs[i % blobs.length];
    const a = RR() * Math.PI * 2;
    const r = Math.sqrt(-2 * Math.log(RR() + 1e-6)) * b[2] * 0.5;
    const x = (b[0] + Math.cos(a) * r * 1.4) * w;
    const y = (b[1] + Math.sin(a) * r - 0.1) * h * 1.15;
    const u = RR();
    g.globalAlpha = u < 0.1 ? 0.95 : 0.45;
    g.fillStyle = u < 0.06 ? colors[0] : u < 0.1 ? colors[1] : colors[2];
    g.beginPath();
    g.arc(x, y, u < 0.06 ? 2.2 : 1.3, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

function endStep() {
  if (!endmap) return;
  const rect = endmap.getBoundingClientRect();
  const vh = window.innerHeight;
  const t = clamp((vh - rect.top) / (vh * 0.9));
  const eased = easeInOutCubic(t);
  if (Math.abs(eased - lastT) > 0.001) {
    endmap.style.setProperty('--t', prefersReduced ? '1' : eased.toFixed(4));
    lastT = eased;
  }
}

window.addEventListener('scroll', () => requestAnimationFrame(endStep), {
  passive: true,
});
window.addEventListener('resize', () => {
  endDrawn = false;
});
new MutationObserver(() => {
  refreshPalette();
  endDrawn = false;
}).observe(htmlEl, { attributes: true, attributeFilter: ['class'] });

function frame(now: number) {
  drawAmbient(now);
  if (!endDrawn) {
    drawEnd();
    endDrawn = true;
  }
  if (!prefersReduced) {
    requestAnimationFrame(frame);
  }
}

endStep();
requestAnimationFrame(frame);
