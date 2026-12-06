/* =========================================================
   Light parallax
   <div data-parallax="-0.08"> — moves at that fraction of its
   distance from the screen centre (negative = drifts upward).
   ========================================================= */
export function initParallax() {
  const els = [...document.querySelectorAll("[data-parallax]")];
  if (!els.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const mid = window.innerHeight / 2;
    els.forEach((el) => {
      const host = el.parentElement.getBoundingClientRect();
      const offset = host.top + host.height / 2 - mid;
      el.style.transform = `translate3d(0, ${(offset * Number(el.dataset.parallax)).toFixed(1)}px, 0)`;
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}
