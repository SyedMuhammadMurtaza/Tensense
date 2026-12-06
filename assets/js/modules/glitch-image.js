/* =========================================================
   Glitch image
   <div class="glitch-image" data-image="path/to/photo.webp"></div>

   Cuts the photo into vertical slices plus one horizontal band.
   While the image scrolls into view the slices are smeared up and
   down and the band is offset; they settle into a clean photo as
   it reaches the middle of the screen. Moving the mouse over it
   adds a small local ripple. With no data-image it stays a grey box.
   ========================================================= */
const SLICES = 28;
const MAX_SHIFT = 90; // px, at the start of the reveal

export function initGlitchImages() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".glitch-image").forEach((box) => {
    const src = (box.dataset.image || "").trim();
    if (!src) return;

    const url = `url("${src.replace(/"/g, '\\"')}")`;

    if (reduceMotion) {
      box.style.background = `${url} center / cover no-repeat`;
      return;
    }

    /* Build slices */
    const wrap = document.createElement("div");
    wrap.className = "glitch-slices";
    const slices = Array.from({ length: SLICES }, (_, i) => {
      const s = document.createElement("div");
      s.className = "glitch-slice";
      s.style.backgroundImage = url;
      wrap.appendChild(s);
      return { el: s, i, seed: Math.sin(i * 12.9898) * 43758.5453 % 1 };
    });
    const band = document.createElement("div");
    band.className = "glitch-band";
    band.style.backgroundImage = url;
    box.append(wrap, band);
    // The clean photo sits underneath; slices only show while the effect runs (no seams at rest)
    box.style.background = `${url} center / cover no-repeat`;

    /* Keep each slice showing its own part of one "cover"-sized image */
    let img = { w: 1, h: 1 };
    const layout = () => {
      const W = box.clientWidth;
      const H = box.clientHeight;
      const scale = Math.max(W / img.w, H / img.h);
      const iw = img.w * scale;
      const ih = img.h * scale;
      const ox = (W - iw) / 2;
      const oy = (H - ih) / 2;
      const sw = W / SLICES;
      const pad = MAX_SHIFT + 30; // slices extend above and below the box
      wrap.style.inset = `${-pad}px 0`;
      slices.forEach(({ el, i }) => {
        el.style.backgroundSize = `${iw}px ${ih}px`;
        el.style.backgroundPosition = `${ox - i * sw}px ${oy + pad}px`;
      });
      const bandTop = H * 0.12;
      const bandH = H * 0.1;
      band.style.top = `${bandTop}px`;
      band.style.height = `${bandH}px`;
      band.style.backgroundSize = `${iw}px ${ih}px`;
      band.style.backgroundPosition = `${ox}px ${oy - bandTop}px`;
    };

    const probe = new Image();
    probe.onload = () => {
      img = { w: probe.naturalWidth, h: probe.naturalHeight };
      layout();
      update();
    };
    probe.src = src;

    /* Scroll-driven settle + mouse ripple */
    let mouseX = -1;
    let ripple = 0;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = box.getBoundingClientRect();
      const vh = window.innerHeight;
      // 1 when the image top is at the bottom of the screen, 0 once it is well into view
      const t = Math.min(Math.max((r.top - vh * 0.15) / (vh * 0.85), 0), 1);
      const amount = t * t;

      slices.forEach(({ el, i, seed }) => {
        const wave = Math.sin(i * 0.55 + seed * 6) * 0.6 + seed * 0.4;
        let y = wave * MAX_SHIFT * amount;
        if (mouseX >= 0 && ripple > 0.01) {
          const center = mouseX * SLICES;
          const d = Math.abs(i - center);
          y += Math.max(0, 1 - d / 4) * 18 * ripple * (i % 2 ? 1 : -1);
        }
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });
      band.style.transform = `translate3d(0, ${(-r.height * 0.1 * amount).toFixed(1)}px, 0)`;
      band.style.opacity = amount > 0.02 ? 1 : 0;
      wrap.style.visibility = amount > 0.005 || ripple > 0.02 ? "visible" : "hidden";

      if (ripple > 0.01) {
        ripple *= 0.9;
        requestTick();
      }
    };
    const requestTick = () => { if (!raf) raf = requestAnimationFrame(update); };

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", () => { layout(); requestTick(); });
    box.addEventListener("pointermove", (e) => {
      const r = box.getBoundingClientRect();
      mouseX = (e.clientX - r.left) / r.width;
      ripple = 1;
      requestTick();
    });
    box.addEventListener("pointerleave", () => { mouseX = -1; });
  });
}
