// Router: hash routes for each page, with nav highlighting and chart
// redraw on resize. Routes: #/ home, #/population, #/economy, #/regions,
// #/demographics, #/trends. Every page is reached by a link in the header.
import {
  renderHome,
  renderPopulation,
  mountPopulation,
  renderEconomy,
  mountEconomy,
  renderRegions,
  mountRegions,
  renderDemographics,
  mountDemographics,
  renderTrends,
  mountTrends,
} from "./views.js";

const PAGES = {
  "": { title: "Indonesia in numbers", render: renderHome, mount: null },
  population: { title: "Population", render: renderPopulation, mount: mountPopulation },
  economy: { title: "Economy", render: renderEconomy, mount: mountEconomy },
  regions: { title: "Regions", render: renderRegions, mount: mountRegions },
  demographics: { title: "Demographics", render: renderDemographics, mount: mountDemographics },
  trends: { title: "Trends", render: renderTrends, mount: mountTrends },
};

const app = document.getElementById("app");
let redraw = null;
let resizeTimer = null;

function route() {
  const hash = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  const page = PAGES[hash] || PAGES[""];
  app.innerHTML = page.render();
  document.title = `${page.title} - Nusa Data, Indonesia in numbers`;
  document.querySelectorAll("nav a").forEach((a) => {
    const target = a.getAttribute("href").replace(/^#\/?/, "");
    if (target === hash) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  redraw = page.mount ? page.mount() : null;
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
window.addEventListener("resize", () => {
  if (!redraw) return;
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(redraw, 150);
});

route();
