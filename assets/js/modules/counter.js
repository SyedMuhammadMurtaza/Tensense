/* =========================================================
   Count-up numbers
   Usage: <span data-count="34">0</span> — counts from 0 to 34
   when it scrolls into view. Optional: data-duration (ms), data-delay (ms).
   ========================================================= */
export function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = (el, n) => String(n).padStart(Number(el.dataset.pad) || 1, "0");

  const run = (el) => {
    const target = Number(el.dataset.count) || 0;
    if (target === 0) return; // placeholder: leave the "00" text as written
    if (reduceMotion) {
      el.textContent = pad(el, target);
      return;
    }
    const duration = Number(el.dataset.duration) || 2000;
    el.textContent = pad(el, 0);
    const start = performance.now() + (Number(el.dataset.delay) || 0);
    const tick = (now) => {
      const t = Math.max(0, Math.min((now - start) / duration, 1));
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = pad(el, Math.round(target * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(run);
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      run(entry.target);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  counters.forEach((el) => io.observe(el));
}
