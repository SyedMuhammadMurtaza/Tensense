/* =========================================================
   Feature cycle
   <div data-feature-cycle> with .feat-item children.
   Highlights one item at a time every few seconds while on
   screen. Hover an item to highlight it yourself.
   ========================================================= */
const INTERVAL = 3200;

export function initFeatureCycles() {
  document.querySelectorAll("[data-feature-cycle]").forEach((box) => {
    const items = [...box.querySelectorAll(".feat-item")];
    if (items.length < 2) return;
    let i = 0, timer = null, paused = false;

    const show = (n) => {
      i = n;
      items.forEach((it, k) => it.classList.toggle("is-active", k === n));
    };
    const start = () => {
      if (timer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = setInterval(() => { if (!paused) show((i + 1) % items.length); }, INTERVAL);
    };
    const stop = () => { clearInterval(timer); timer = null; };

    items.forEach((it, k) => it.addEventListener("mouseenter", () => { paused = true; show(k); }));
    box.addEventListener("mouseleave", () => { paused = false; });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.3 }).observe(box);
    } else {
      start();
    }
  });
}
