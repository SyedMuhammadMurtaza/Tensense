/* =========================================================
   Split image reveal
   <div class="split-reveal" data-image="path.webp"></div>
   The photo is cut in two halves that slide in from opposite
   sides when scrolled into view. Empty data-image = grey box.
   ========================================================= */
export function initSplitReveal() {
  const els = document.querySelectorAll(".split-reveal");
  if (!els.length) return;

  els.forEach((el) => {
    const src = el.dataset.image;
    if (!src) { el.classList.add("is-revealed"); return; }
    ["top", "bottom"].forEach((side) => {
      const half = document.createElement("span");
      half.className = `split-half split-half--${side}`;
      half.style.backgroundImage = `url("${src}")`;
      el.appendChild(half);
    });
  });

  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-revealed"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-revealed"); io.unobserve(e.target); }
    });
  }, { threshold: 0.25 });
  els.forEach((el) => io.observe(el));
}
