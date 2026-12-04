/* =========================================================
   Reveal-on-scroll animations
   Add class="reveal" to any element to fade it up on entry.
   ========================================================= */
export function initReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  const tiles = document.querySelectorAll(".hero-grid .tile");
  const stats = document.querySelectorAll(".stat");

  revealEls.forEach((el, i) => { el.style.transitionDelay = `${i * 120}ms`; });
  tiles.forEach((el, i) => { el.style.transitionDelay = `${300 + i * 70}ms`; });

  const targets = [...revealEls, ...tiles, ...stats];

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach((el) => io.observe(el));
}
