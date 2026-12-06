/* =========================================================
   Scroll text fill
   <h2 data-text-fill>…</h2> — letters turn from grey to dark,
   left to right, as the heading scrolls up the screen.
   ========================================================= */
export function initTextFill() {
  const els = document.querySelectorAll("[data-text-fill]");
  if (!els.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const items = [...els].map((el) => {
    const text = el.textContent.replace(/\s+/g, " ").trim();
    el.setAttribute("aria-label", text);
    el.textContent = "";
    const chars = [];
    text.split(" ").forEach((word, wi, arr) => {
      const w = document.createElement("span");
      w.className = "tf-word";
      w.setAttribute("aria-hidden", "true");
      [...word].forEach((ch) => {
        const c = document.createElement("span");
        c.className = "tf-char";
        c.textContent = ch;
        w.appendChild(c);
        chars.push(c);
      });
      el.appendChild(w);
      if (wi < arr.length - 1) el.appendChild(document.createTextNode(" "));
    });
    return { el, chars, filled: -1 };
  });

  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    items.forEach((item) => {
      const r = item.el.getBoundingClientRect();
      // Start filling when the top reaches 85% of the screen, finish at 35%
      const start = vh * 0.85;
      const end = vh * 0.35;
      const t = Math.min(Math.max((start - r.top) / (start - end), 0), 1);
      const n = Math.round(t * item.chars.length);
      if (n === item.filled) return;
      item.chars.forEach((c, i) => c.classList.toggle("is-filled", i < n));
      item.filled = n;
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
}
