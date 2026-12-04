/* =========================================================
   Solutions section
   - Splits the big title into letters, each one heavier (100 → 900)
   - Letters start thin and grow to their weight when the section scrolls in
   - Duplicates the marquee list so it loops seamlessly
   ========================================================= */
const MIN_WEIGHT = 100;
const MAX_WEIGHT = 900;

export function initSolutions() {
  const section = document.querySelector(".solutions");
  if (!section) return;

  /* ---------- Weight-graded title ---------- */
  const title = section.querySelector(".solutions-title");
  const letters = [];

  title.querySelectorAll(".word").forEach((word) => {
    [...word.childNodes].forEach((node) => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const frag = document.createDocumentFragment();
      [...node.textContent.trim()].forEach((char) => {
        const span = document.createElement("span");
        span.className = "ch";
        span.textContent = char;
        frag.appendChild(span);
        letters.push(span);
      });
      word.replaceChild(frag, node);
    });
  });

  const step = (MAX_WEIGHT - MIN_WEIGHT) / Math.max(letters.length - 1, 1);
  const applyWeights = () => {
    letters.forEach((el, i) => {
      el.style.transitionDelay = `${i * 60}ms`;
      el.style.fontWeight = Math.round(MIN_WEIGHT + step * i);
    });
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    applyWeights();
  } else {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        applyWeights();
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(title);
  }

  /* ---------- Seamless marquee ---------- */
  const track = section.querySelector(".marquee-track");
  if (track) {
    [...track.children].forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.querySelector("a")?.setAttribute("tabindex", "-1");
      track.appendChild(clone);
    });
    // Keep speed constant regardless of how many services are listed
    const setDuration = () => {
      const pxPerSecond = 60;
      track.style.setProperty("--marquee-duration", `${track.scrollWidth / 2 / pxPerSecond}s`);
    };
    setDuration();
    window.addEventListener("resize", setDuration);
  }
}
