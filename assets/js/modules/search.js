/* =========================================================
   Search overlay
   ========================================================= */
import { setMenu } from "./navigation.js";

export function initSearch() {
  const toggle = document.getElementById("searchToggle");
  const overlay = document.getElementById("searchOverlay");
  const input = document.getElementById("searchInput");
  const close = document.getElementById("searchClose");
  if (!toggle || !overlay) return;

  function setSearch(open) {
    overlay.classList.toggle("is-open", open);
    overlay.setAttribute("aria-hidden", String(!open));
    if (open) {
      setMenu(false);
      setTimeout(() => input && input.focus(), 50);
    }
  }

  toggle.addEventListener("click", () => setSearch(true));
  close && close.addEventListener("click", () => setSearch(false));
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) setSearch(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setSearch(false);
  });

  // TODO: connect to a real search (e.g. /api/search) once the site has content.
  const form = overlay.querySelector("form");
  form && form.addEventListener("submit", (e) => {
    e.preventDefault();
  });
}
