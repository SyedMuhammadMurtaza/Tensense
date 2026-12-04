/* =========================================================
   Tensense Global — Entry point
   Each feature lives in its own module under ./modules/
   ========================================================= */
import { initNavigation } from "./modules/navigation.js";
import { initSearch } from "./modules/search.js";
import { initReveal } from "./modules/reveal.js";
import { initSolutions } from "./modules/solutions.js";

initNavigation();
initSearch();
initReveal();
initSolutions();
