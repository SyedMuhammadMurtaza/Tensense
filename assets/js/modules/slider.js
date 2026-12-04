/* =========================================================
   Card slider: native scroll-snap + generated dots,
   arrow-key support and gentle autoplay (pauses on hover/touch).
   Usage: initSlider("#sliderId") on a .slider containing
   .slider-track and .slider-dots.
   ========================================================= */
export function initSlider(selector, { autoplay = 5000 } = {}) {
  const slider = document.querySelector(selector);
  if (!slider) return;

  const track = slider.querySelector(".slider-track");
  const dotsWrap = slider.querySelector(".slider-dots");
  const cards = [...track.children];
  let dots = [];
  let timer;

  const perView = () => {
    const first = cards[0];
    if (!first) return 1;
    return Math.max(1, Math.round(track.clientWidth / first.getBoundingClientRect().width));
  };
  const pageCount = () => Math.max(1, cards.length - perView() + 1);

  const currentIndex = () => {
    const left = track.scrollLeft;
    let best = 0;
    cards.forEach((card, i) => {
      if (Math.abs(card.offsetLeft - track.offsetLeft - left) <
          Math.abs(cards[best].offsetLeft - track.offsetLeft - left)) best = i;
    });
    return best;
  };

  const goTo = (i) => {
    const index = Math.max(0, Math.min(i, pageCount() - 1));
    track.scrollTo({ left: cards[index].offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  const buildDots = () => {
    dotsWrap.innerHTML = "";
    dots = Array.from({ length: pageCount() }, (_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", `Go to slide ${i + 1}`);
      b.addEventListener("click", () => { goTo(i); restart(); });
      dotsWrap.appendChild(b);
      return b;
    });
    dotsWrap.hidden = dots.length < 2;
    updateDots();
  };

  const updateDots = () => {
    const active = Math.min(currentIndex(), dots.length - 1);
    dots.forEach((d, i) => d.setAttribute("aria-selected", String(i === active)));
  };

  let scrollRaf;
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(scrollRaf);
    scrollRaf = requestAnimationFrame(updateDots);
  }, { passive: true });

  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIndex() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(currentIndex() - 1); }
  });

  /* Autoplay */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stop = () => clearInterval(timer);
  const start = () => {
    if (!autoplay || reduceMotion) return;
    stop();
    timer = setInterval(() => {
      const next = currentIndex() + 1;
      goTo(next >= pageCount() ? 0 : next);
    }, autoplay);
  };
  const restart = () => { stop(); start(); };

  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  track.addEventListener("touchstart", stop, { passive: true });
  track.addEventListener("focusin", stop);

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(buildDots, 150);
  });

  buildDots();
  start();
}
