/* =========================================================
   Tensense Global — Entry point
   Each feature lives in its own module under ./modules/
   ========================================================= */
import { initNavigation } from "./modules/navigation.js";
import { initSearch } from "./modules/search.js";
import { initReveal } from "./modules/reveal.js";
import { initSolutions } from "./modules/solutions.js";
import { initCounters } from "./modules/counters.js";
import { initSlider } from "./modules/slider.js";
import { initBrands } from "./modules/brands.js";
import { initVideoModal } from "./modules/video-modal.js";
import { initDragScroll } from "./modules/drag-scroll.js";
import { initTestimonials } from "./modules/testimonials.js";
import { initForms } from "./modules/forms.js";
import { initGlitchImages } from "./modules/glitch-image.js";
import { initTextFill } from "./modules/text-fill.js";
import { initTabs } from "./modules/tabs.js";
import { initSplitReveal } from "./modules/split-reveal.js";
import { initParallax } from "./modules/parallax.js";
import { initAccordions } from "./modules/accordion.js";
import { initImageText } from "./modules/image-text.js";
import { initTimelines } from "./modules/timeline.js";
import { initFeatureCycles } from "./modules/feature-cycle.js";

// Tell the page the scripts loaded (see the safety timer in <head>)
document.documentElement.setAttribute("data-ready", "");

initNavigation();
initSearch();
initReveal();
initSolutions();
initCounters();
initSlider("#servicesSlider");
initBrands();
initVideoModal();
initDragScroll("#teamScroller");
initTestimonials();
initSlider("#awardsSlider");
initForms();
initGlitchImages();
initTextFill();
initTabs();
initSplitReveal();
initDragScroll("#aboutServicesScroller");
initAccordions();
initImageText();
initTimelines();
initFeatureCycles();
initParallax();

// Keep the footer year current
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
