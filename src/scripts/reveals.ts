export {};
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const els = [...document.querySelectorAll<HTMLElement>('.rv, .hz:not(.in)')];

if (prefersReduced || !('IntersectionObserver' in window)) {
  els.forEach((el) => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -2% 0px' },
  );

  els.forEach((el, i) => {
    if (el.closest('#contato')) {
      el.style.transitionDelay = `${(i % 4) * 90}ms`;
    }
    io.observe(el);
  });

  const revealBottom = () => {
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      els.forEach((el) => {
        if (!el.classList.contains('in')) {
          el.classList.add('in');
          io.unobserve(el);
        }
      });
    }
  };

  window.addEventListener('scroll', revealBottom, { passive: true });
}
