export {};
const hdr = document.querySelector<HTMLElement>('#hdr');
const menuBtn = document.querySelector<HTMLButtonElement>('#menuBtn');
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.navlinks a')];

function syncHeaderSolid() {
  if (!hdr) return;
  hdr.classList.toggle('solid', window.scrollY > 40);
}

window.addEventListener('scroll', () => requestAnimationFrame(syncHeaderSolid), {
  passive: true,
});
syncHeaderSolid();

if (menuBtn && hdr) {
  menuBtn.addEventListener('click', () => {
    const open = !hdr.classList.contains('open');
    hdr.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    hdr?.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  });
});

// Destaca link ativo conforme seção visível
const sections = navLinks
  .map((a) => {
    const href = a.getAttribute('href');
    if (!href || !href.startsWith('#')) return null;
    const sec = document.querySelector<HTMLElement>(href);
    return sec ? { link: a, sec } : null;
  })
  .filter((x): x is { link: HTMLAnchorElement; sec: HTMLElement } => x !== null);

function updateActiveNav() {
  const trigger = window.innerHeight * 0.35;
  let active: HTMLAnchorElement | null = null;
  for (const item of sections) {
    if (item.sec.getBoundingClientRect().top <= trigger) {
      active = item.link;
    }
  }
  navLinks.forEach((a) => a.classList.toggle('on', a === active));
}

window.addEventListener('scroll', () => requestAnimationFrame(updateActiveNav), {
  passive: true,
});
updateActiveNav();
