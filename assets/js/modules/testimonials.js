/* =========================================================
   Testimonials marquee
   - Duplicates the columns for a seamless loop
   - Moves slowly left → right at a steady speed
   - Pauses on hover and while off-screen
   ========================================================= */
const PX_PER_SECOND = 25; // lower = slower

export function initTestimonials() {
  const section = document.querySelector(".testimonials");
  if (!section) return;
  const track = section.querySelector(".t-track");
  if (!track) return;

  // Repeat the columns until one set is wider than the screen, so no gap shows on wide displays
  const originals = [...track.children];
  let guard = 0;
  while (track.scrollWidth < window.innerWidth * 1.1 && guard++ < 6) {
    originals.forEach((col) => {
      const copy = col.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.appendChild(copy);
    });
  }

  // Then duplicate the full set once for the seamless loop
  [...track.children].forEach((col) => {
    const clone = col.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });

  const setDuration = () => {
    track.style.setProperty("--t-duration", `${track.scrollWidth / 2 / PX_PER_SECOND}s`);
  };
  setDuration();
  window.addEventListener("resize", setDuration);

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      section.classList.toggle("is-paused", !entry.isIntersecting);
    }).observe(section);
  }
}
