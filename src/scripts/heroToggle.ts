export {};
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-hero-view]')];
const panels = [...document.querySelectorAll<HTMLElement>('[data-view-panel]')];

function setView(targetView: string) {
  buttons.forEach((btn) => {
    const active = btn.dataset.heroView === targetView;
    btn.classList.toggle('on', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  panels.forEach((panel) => {
    const active = panel.dataset.viewPanel === targetView;
    panel.classList.toggle('on', active);
    panel.hidden = !active;
  });
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.heroView;
    if (view) setView(view);
  });
});
