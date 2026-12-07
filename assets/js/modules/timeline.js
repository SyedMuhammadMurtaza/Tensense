/* =========================================================
   Scroll timeline
   <ol data-timeline> with .steps-fill and .step items.
   The line fills and steps light up as you scroll past them.
   ========================================================= */
export function initTimelines() {
  const lists = [...document.querySelectorAll("[data-timeline]")];
  if (!lists.length) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const mark = window.innerHeight * 0.6; // point on screen that "reaches" a step
    lists.forEach((list) => {
      const r = list.getBoundingClientRect();
      const p = Math.min(Math.max((mark - r.top) / r.height, 0), 1);
      list.style.setProperty("--progress", `${(p * 100).toFixed(1)}%`);
      list.querySelectorAll(".step").forEach((step) => {
        step.classList.toggle("is-reached", step.getBoundingClientRect().top < mark);
      });
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}
