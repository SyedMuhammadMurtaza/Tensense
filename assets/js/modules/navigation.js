/* =========================================================
   Navigation: mobile menu + Services mega menu
   ========================================================= */
export const MOBILE_QUERY = window.matchMedia("(max-width: 960px)");

export function setMenu(open) {
  const nav = document.getElementById("mainNav");
  const toggle = document.getElementById("menuToggle");
  if (!nav || !toggle) return;
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("menu-open", open);
}

export function initNavigation() {
  const nav = document.getElementById("mainNav");
  const menuToggle = document.getElementById("menuToggle");
  const megaItems = document.querySelectorAll(".has-mega");
  if (!nav || !menuToggle) return;

  /* ---------- Mobile menu ---------- */
  menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));

  MOBILE_QUERY.addEventListener("change", (e) => {
    if (!e.matches) setMenu(false);
    closeMegas();
  });

  /* ---------- Mega menu ---------- */
  function closeMegas(except) {
    megaItems.forEach((item) => {
      if (item === except) return;
      item.classList.remove("is-open");
      item.querySelector(".mega-toggle").setAttribute("aria-expanded", "false");
    });
  }

  function setMega(item, open) {
    closeMegas(item);
    item.classList.toggle("is-open", open);
    item.querySelector(".mega-toggle").setAttribute("aria-expanded", String(open));
  }

  megaItems.forEach((item) => {
    const toggle = item.querySelector(".mega-toggle");
    let timer;

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setMega(item, !item.classList.contains("is-open"));
    });

    item.addEventListener("mouseenter", () => {
      if (MOBILE_QUERY.matches) return;
      clearTimeout(timer);
      setMega(item, true);
    });

    item.addEventListener("mouseleave", () => {
      if (MOBILE_QUERY.matches) return;
      timer = setTimeout(() => setMega(item, false), 180);
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-mega")) closeMegas();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMegas();
      setMenu(false);
    }
  });

  /* ---------- Highlight the current page ---------- */
  const path = window.location.pathname.replace(/\/index(\.html)?$/, "/").replace(/\.html$/, "");
  nav.querySelectorAll("a.nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    link.classList.toggle("is-active", href === path || (href === "/" && path === "/"));
  });
}
