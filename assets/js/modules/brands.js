/* =========================================================
   Brands logo marquees
   - Duplicates each row so the loop is seamless
   - Keeps a steady speed however many logos a row has
   - Pauses while the section is off-screen
   ========================================================= */
const PX_PER_SECOND = 40;

export function initBrands() {
  const section = document.querySelector(".brands");
  if (!section) return;

  const tracks = section.querySelectorAll(".logo-track");

  tracks.forEach((track) => {
    [...track.children].forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });
  });

  const setDurations = () => {
    tracks.forEach((track) => {
      track.style.setProperty("--logo-duration", `${track.scrollWidth / 2 / PX_PER_SECOND}s`);
    });
  };
  setDurations();
  window.addEventListener("resize", setDurations);
  window.addEventListener("load", setDurations); // logos may change widths once loaded

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      section.classList.toggle("is-paused", !entry.isIntersecting);
    }).observe(section);
  }
}
