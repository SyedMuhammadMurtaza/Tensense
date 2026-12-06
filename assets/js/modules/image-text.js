/* =========================================================
   Photo inside text
   <div class="statement-word" data-image="path.webp">WORD</div>
   Puts the photo inside the letters. Empty data-image keeps
   the brand gradient set in CSS.
   ========================================================= */
export function initImageText() {
  document.querySelectorAll(".statement-word[data-image]").forEach((el) => {
    const src = el.dataset.image;
    if (src) el.style.setProperty("--img", `url("${src}")`);
  });
}
