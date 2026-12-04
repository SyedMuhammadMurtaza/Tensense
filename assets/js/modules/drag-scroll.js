/* =========================================================
   Drag-to-scroll carousel (mouse drag, touch swipe, trackpad,
   arrow keys) with a little momentum after release.
   Also fades the team cards in when the section enters view.
   ========================================================= */
export function initDragScroll(selector) {
  const scroller = document.querySelector(selector);
  if (!scroller) return;

  let startX = 0;
  let startScroll = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0;
  let down = false;
  let moved = false;
  let raf;

  scroller.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return; // touch already scrolls natively
    down = true;
    moved = false;
    startX = lastX = e.clientX;
    startScroll = scroller.scrollLeft;
    lastT = performance.now();
    velocity = 0;
    cancelAnimationFrame(raf);
  });

  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 4) {
      moved = true;
      scroller.classList.add("is-dragging");
    }
    if (!moved) return;
    scroller.scrollLeft = startScroll - dx;
    const now = performance.now();
    velocity = (e.clientX - lastX) / Math.max(now - lastT, 1);
    lastX = e.clientX;
    lastT = now;
  });

  window.addEventListener("pointerup", () => {
    if (!down) return;
    down = false;
    if (!moved) return;
    // Momentum, then let scroll-snap settle on a card
    let v = velocity * 16;
    const glide = () => {
      scroller.scrollLeft -= v;
      v *= 0.92;
      if (Math.abs(v) > 0.5) raf = requestAnimationFrame(glide);
      else scroller.classList.remove("is-dragging");
    };
    raf = requestAnimationFrame(glide);
  });

  // Stop a drag from also clicking a link inside a card
  scroller.addEventListener("click", (e) => { if (moved) e.preventDefault(); }, true);

  scroller.addEventListener("keydown", (e) => {
    const card = scroller.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : 300;
    if (e.key === "ArrowRight") { e.preventDefault(); scroller.scrollBy({ left: step, behavior: "smooth" }); }
    if (e.key === "ArrowLeft") { e.preventDefault(); scroller.scrollBy({ left: -step, behavior: "smooth" }); }
  });

  /* Staggered entrance */
  scroller.querySelectorAll("li").forEach((li, i) => li.style.setProperty("--i", i));
  const section = scroller.closest("section");
  if (!section) return;
  if (!("IntersectionObserver" in window)) {
    section.classList.add("is-visible");
    return;
  }
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      section.classList.add("is-visible");
      io.disconnect();
    }
  }, { threshold: 0.25 });
  io.observe(section);
}
