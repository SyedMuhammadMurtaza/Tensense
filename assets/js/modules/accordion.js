/* =========================================================
   Accordion
   <div data-accordion> with .acc-item > .acc-trigger + .acc-panel.
   One item open at a time; click an open item to close it.
   ========================================================= */
export function initAccordions() {
  document.querySelectorAll("[data-accordion]").forEach((acc) => {
    const items = [...acc.querySelectorAll(".acc-item")];
    items.forEach((item) => {
      const btn = item.querySelector(".acc-trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const open = !item.classList.contains("is-open");
        items.forEach((other) => {
          const on = other === item && open;
          other.classList.toggle("is-open", on);
          other.querySelector(".acc-trigger")?.setAttribute("aria-expanded", on);
        });
      });
    });
  });
}
