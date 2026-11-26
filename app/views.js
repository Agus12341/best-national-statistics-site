// Page renderers: each function returns the HTML for one hash route and,
// where the page has a chart or a table, wires up its controls after the
// HTML is in the page. All figures come from data.js with source and year.
import {
  KEY_INDICATORS,
  POPULATION_SERIES,
  ECONOMY_SERIES,
  POVERTY_SERIES,
  GDP_SECTORS,
  TRADE,
  PROVINCES,
  DEMOGRAPHICS,
  AGE_GROUPS,
  RELIGION,
  ETHNIC_GROUPS,
  FACTS,
} from "./data.js";
import { drawBarChart, drawLineChart, drawShareBars } from "./charts.js";

function fmt(n) {
  return n.toLocaleString("en-US");
}

function sourceLine(source) {
  return `<p class="source">Source: ${source}</p>`;
}

function indicatorCard(item) {
  return `<article class="card stat">
    <h3>${item.label}</h3>
    <p class="big">${item.value}</p>
    ${item.note ? `<p class="note">${item.note}</p>` : ""}
    <p class="source">Source: ${item.source}</p>
  </article>`;
}

function sectionHead(title, intro, source) {
  return `<h2>${title}</h2><p class="intro">${intro}</p>${source ? sourceLine(source) : ""}`;
}

// ---- Home / overview ----
export function renderHome() {
  const cards = KEY_INDICATORS.map(indicatorCard).join("");
  const topProvinces = [...PROVINCES]
    .sort((a, b) => b.pop - a.pop)
    .slice(0, 5)
    .map((p) => `<li><span>${p.name}</span><strong>${p.pop.toFixed(2)} million</strong></li>`)
    .join("");
  return `
  <section class="hero">
    <p class="eyebrow">National statistics - Indonesia</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">Population, economy, regions and people: the key figures for the
    world's fourth most populous country, each with its source and year, in one place.</p>
    <p class="hero-links">
      <a class="btn" href="#/population">Population</a>
      <a class="btn" href="#/economy">Economy</a>
      <a class="btn" href="#/regions">All 38 provinces</a>
    </p>
  </section>
  <section>
    <h2>Key indicators at a glance</h2>
    <p class="intro">The figures most visitors look up first. Every figure names its source.</p>
    <div class="grid">${cards}</div>
  </section>
  <section class="split">
    <div>
      <h2>Most populous provinces</h2>
      <p class="intro">Java holds more than half of Indonesia's people on less than 7% of its land.</p>
      <ol class="ranked">${topProvinces}</ol>
      ${sourceLine("BPS, 2024")}
      <p><a class="btn" href="#/regions">See all 38 provinces</a></p>
    </div>
    <div>
      <h2>Country facts</h2>
      <dl class="facts">
        ${FACTS.map((f) => `<dt>${f.label}</dt><dd>${f.value} <span class="source-inline">(${f.source})</span></dd>`).join("")}
      </dl>
    </div>
  </section>
  <section>
    <h2>Explore the data</h2>
    <div class="grid nav-cards">
      <a class="card link-card" href="#/population"><h3>Population</h3><p>How the population grew from 119 million in 1971 to 282 million in 2024.</p></a>
      <a class="card link-card" href="#/economy"><h3>Economy</h3><p>Growth, inflation, trade and the sectors behind a Rp 22,139 trillion economy.</p></a>
      <a class="card link-card" href="#/regions"><h3>Regions</h3><p>All 38 provinces, searchable and sortable by population, area and density.</p></a>
      <a class="card link-card" href="#/demographics"><h3>Demographics</h3><p>Age structure, religion, ethnic groups and the urban share.</p></a>
      <a class="card link-card" href="#/trends"><h3>Trends</h3><p>Population, growth and poverty over time, with charts you can re-range.</p></a>
    </div>
  </section>`;
}

// ---- Population ----
export function renderPopulation() {
  return `
  ${sectionHead(
    "Population",
    "Indonesia's population more than doubled in fifty years, from 119.2 million at the 1971 census to 281.6 million in 2024. Growth has slowed: the annual rate is now about 1% a year.",
    "BPS, Population Census 1971-2020 and mid-year estimates 2021-2024"
  )}
  <section class="grid">
    <article class="card stat"><h3>Population, 2024</h3><p class="big">281.6 million</p><p class="note">Mid-year estimate</p><p class="source">Source: BPS, 2024</p></article>
    <article class="card stat"><h3>2020 census</h3><p class="big">270.2 million</p><p class="note">Counted on census day</p><p class="source">Source: BPS, 2020</p></article>
    <article class="card stat"><h3>Growth since 2020</h3><p class="big">+4.2%</p><p class="note">About 2.9 million people a year</p><p class="source">Source: BPS, 2020-2024</p></article>
    <article class="card stat"><h3>Density</h3><p class="big">147 per sq km</p><p class="note">National average; Jakarta is over 15,000</p><p class="source">Source: BPS, 2024</p></article>
  </section>
  <section>
    <h2>Population over time</h2>
    <p class="intro">Census counts up to 2020, then BPS mid-year estimates. Use the buttons to change the range.</p>
    <div class="controls" role="group" aria-label="Chart range">
      <button type="button" data-range="all" class="toggle active">1971-2024</button>
      <button type="button" data-range="recent" class="toggle">2010-2024</button>
    </div>
    <div class="chart-wrap"><canvas id="pop-chart" height="320" aria-label="Bar chart of Indonesia's population by year"></canvas></div>
    ${sourceLine("BPS, Population Census 1971-2020 and mid-year estimates 2021-2024")}
  </section>
  <section>
    <h2>Where people live</h2>
    <p class="intro">Java is home to 55.9% of the population. Sumatra holds 21.5%, Sulawesi 7.3%, Kalimantan 6.2%, and Bali and Nusa Tenggara 5.5%. Maluku and Papua together hold about 3.6%.</p>
    ${sourceLine("BPS, 2024")}
    <p><a class="btn" href="#/regions">Compare all 38 provinces</a></p>
  </section>`;
}

export function mountPopulation() {
  const canvas = document.getElementById("pop-chart");
  if (!canvas) return;
  let range = "all";
  const draw = () => {
    const rows = range === "all" ? POPULATION_SERIES : POPULATION_SERIES.filter((p) => p.year >= 2010);
    drawBarChart(
      canvas,
      rows.map((p) => ({ label: p.year, value: p.pop })),
      (v) => `${v.toFixed(0)}m`
    );
  };
  document.querySelectorAll(".controls .toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".controls .toggle").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      range = btn.dataset.range;
      draw();
    });
  });
  draw();
  return draw;
}

// ---- Economy ----
export function renderEconomy() {
  const sectorRows = GDP_SECTORS.map((s) => `<li><span>${s.sector}</span><strong>${s.share.toFixed(1)}%</strong></li>`).join("");
  const tradeRows = TRADE.map((t) => `<dt>${t.label}</dt><dd>${t.value} <span class="source-inline">(${t.source})</span></dd>`).join("");
  return `
  ${sectionHead(
    "Economy",
    "Indonesia is the largest economy in Southeast Asia and the 16th largest in the world by nominal GDP. Growth has held near 5% a year since the pandemic rebound, and inflation fell back to 1.57% in 2024.",
    "BPS, 2024"
  )}
  <section class="grid">
    <article class="card stat"><h3>GDP, 2024</h3><p class="big">Rp 22,139 trillion</p><p class="note">About US$1.40 trillion nominal</p><p class="source">Source: BPS, 2024</p></article>
    <article class="card stat"><h3>Real growth, 2024</h3><p class="big">5.03%</p><p class="note">Year on year, after 5.05% in 2023</p><p class="source">Source: BPS, 2024</p></article>
    <article class="card stat"><h3>Inflation, 2024</h3><p class="big">1.57%</p><p class="note">Consumer prices, down from 2.61% in 2023</p><p class="source">Source: BPS, 2024</p></article>
    <article class="card stat"><h3>Unemployment</h3><p class="big">4.86%</p><p class="note">Open unemployment rate, August 2024</p><p class="source">Source: BPS, 2024</p></article>
  </section>
  <section>
    <h2>Growth and inflation, 2019-2024</h2>
    <p class="intro">The 2020 contraction was the pandemic year. Growth recovered to above 5% in 2022 and has stayed there; inflation spiked in 2022 and fell back inside the target range.</p>
    <div class="controls" role="group" aria-label="Chart series">
      <button type="button" data-series="growth" class="toggle active">GDP growth</button>
      <button type="button" data-series="inflation" class="toggle">Inflation</button>
    </div>
    <div class="chart-wrap"><canvas id="econ-chart" height="320" aria-label="Line chart of GDP growth or inflation by year"></canvas></div>
    ${sourceLine("BPS, 2019-2024")}
  </section>
  <section class="split">
    <div>
      <h2>What the economy makes</h2>
      <p class="intro">Share of nominal GDP by sector.</p>
      <ol class="ranked">${sectorRows}</ol>
      ${sourceLine("BPS, 2024")}
    </div>
    <div>
      <h2>Trade in goods</h2>
      <dl class="facts">${tradeRows}</dl>
      <p class="intro">Indonesia has run a goods trade surplus every year since 2020, helped by coal, palm oil and nickel products.</p>
      ${sourceLine("BPS, 2024")}
    </div>
  </section>`;
}

export function mountEconomy() {
  const canvas = document.getElementById("econ-chart");
  if (!canvas) return;
  let series = "growth";
  const draw = () => {
    drawLineChart(
      canvas,
      ECONOMY_SERIES.map((p) => ({ label: p.year, value: p[series] })),
      (v) => `${v.toFixed(2)}%`
    );
  };
  document.querySelectorAll(".controls .toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".controls .toggle").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      series = btn.dataset.series;
      draw();
    });
  });
  draw();
  return draw;
}

// ---- Regions ----
export function renderRegions() {
  return `
  ${sectionHead(
    "Regions: all 38 provinces",
    "Search by name or island, or sort by population, area or density. Population is the BPS mid-2024 estimate in millions; area is land area in square kilometres; density is people per square kilometre.",
    "BPS, 2024"
  )}
  <section>
    <div class="controls table-controls">
      <label>Search <input id="prov-search" type="search" placeholder="Province or island, e.g. Java" autocomplete="off"></label>
      <label>Sort by
        <select id="prov-sort">
          <option value="pop-desc">Population, largest first</option>
          <option value="pop-asc">Population, smallest first</option>
          <option value="name-asc">Name, A to Z</option>
          <option value="area-desc">Area, largest first</option>
          <option value="density-desc">Density, highest first</option>
          <option value="density-asc">Density, lowest first</option>
        </select>
      </label>
    </div>
    <p id="prov-count" class="intro" aria-live="polite"></p>
    <div class="table-wrap">
      <table id="prov-table">
        <thead><tr><th>Province</th><th>Island</th><th>Population (millions)</th><th>Area (sq km)</th><th>Density (per sq km)</th></tr></thead>
        <tbody id="prov-body"></tbody>
      </table>
    </div>
    ${sourceLine("BPS mid-2024 population estimates; BPS land areas. Figures rounded; provincial figures may not sum exactly to the national total.")}
    <p><a class="btn" href="#/population">Back to population</a></p>
  </section>`;
}

export function mountRegions() {
  const body = document.getElementById("prov-body");
  const search = document.getElementById("prov-search");
  const sort = document.getElementById("prov-sort");
  const count = document.getElementById("prov-count");
  if (!body || !search || !sort) return;
  const density = (p) => (p.pop * 1000000) / p.area;
  const render = () => {
    const q = search.value.trim().toLowerCase();
    let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.island.toLowerCase().includes(q));
    const key = sort.value;
    if (key === "pop-desc") rows.sort((a, b) => b.pop - a.pop);
    else if (key === "pop-asc") rows.sort((a, b) => a.pop - b.pop);
    else if (key === "name-asc") rows.sort((a, b) => a.name.localeCompare(b.name));
    else if (key === "area-desc") rows.sort((a, b) => b.area - a.area);
    else if (key === "density-desc") rows.sort((a, b) => density(b) - density(a));
    else if (key === "density-asc") rows.sort((a, b) => density(a) - density(b));
    body.innerHTML = rows
      .map(
        (p) =>
          `<tr><td>${p.name}</td><td>${p.island}</td><td>${p.pop.toFixed(2)}</td><td>${fmt(p.area)}</td><td>${fmt(Math.round(density(p)))}</td></tr>`
      )
      .join("");
    count.textContent = rows.length === PROVINCES.length
      ? `Showing all ${PROVINCES.length} provinces.`
      : `Showing ${rows.length} of ${PROVINCES.length} provinces.`;
  };
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  render();
}

// ---- Demographics ----
export function renderDemographics() {
  const demoCards = DEMOGRAPHICS.map(indicatorCard).join("");
  return `
  ${sectionHead(
    "Demographics",
    "Indonesia is young: the median age is 30.4 years and more than two in three people are of working age. It is also diverse: more than 700 living languages and hundreds of ethnic groups.",
    "BPS, 2024, unless noted"
  )}
  <section>
    <div class="grid">${demoCards}</div>
  </section>
  <section>
    <h2>Age structure</h2>
    <p class="intro">Share of the population in each five-year age group. The bulge in the working ages is the demographic dividend: a large workforce relative to dependents.</p>
    <div class="chart-wrap tall"><canvas id="age-chart" height="420" aria-label="Horizontal bar chart of population share by age group"></canvas></div>
    ${sourceLine("BPS, Population Census 2020")}
  </section>
  <section class="split">
    <div>
      <h2>Religion</h2>
      <p class="intro">Share of the population by religion.</p>
      <div class="chart-wrap short"><canvas id="religion-chart" height="240" aria-label="Bar chart of population share by religion"></canvas></div>
      ${sourceLine("BPS, Population Census 2020")}
    </div>
    <div>
      <h2>Largest ethnic groups</h2>
      <p class="intro">Share of the population by ethnic group.</p>
      <div class="chart-wrap short"><canvas id="ethnic-chart" height="240" aria-label="Bar chart of population share by ethnic group"></canvas></div>
      ${sourceLine("BPS, Population Census 2010, the latest census to publish ethnic shares")}
    </div>
  </section>
  <section>
    <h2>Urban life</h2>
    <p class="intro">58.6% of Indonesians live in urban areas (BPS, 2024), up from 22% in 1980. The Jakarta metropolitan area, Jabodetabek, holds more than 30 million people, making it one of the largest urban areas in the world.</p>
    ${sourceLine("BPS, 1980-2024")}
  </section>`;
}

export function mountDemographics() {
  const age = document.getElementById("age-chart");
  const rel = document.getElementById("religion-chart");
  const eth = document.getElementById("ethnic-chart");
  const draws = [];
  if (age) {
    const d = () => drawShareBars(age, AGE_GROUPS.map((g) => ({ label: g.group, value: g.share })), (v) => `${v.toFixed(1)}%`);
    d();
    draws.push(d);
  }
  if (rel) {
    const d = () => drawShareBars(rel, RELIGION.map((g) => ({ label: g.group, value: g.share })), (v) => `${v.toFixed(1)}%`);
    d();
    draws.push(d);
  }
  if (eth) {
    const d = () => drawShareBars(eth, ETHNIC_GROUPS.slice(0, 6).map((g) => ({ label: g.group, value: g.share })), (v) => `${v.toFixed(1)}%`);
    d();
    draws.push(d);
  }
  return draws.length ? () => draws.forEach((d) => d()) : null;
}

// ---- Trends ----
export function renderTrends() {
  return `
  ${sectionHead(
    "Trends",
    "Three series that tell the story of the last decade: a growing population, steady growth after the pandemic shock, and a poverty rate that fell to its lowest on record in 2024.",
    "BPS, 2019-2024"
  )}
  <section>
    <h2>Population, 1971-2024</h2>
    <div class="chart-wrap"><canvas id="trend-pop" height="300" aria-label="Bar chart of population by year"></canvas></div>
    ${sourceLine("BPS, Population Census 1971-2020 and mid-year estimates 2021-2024")}
  </section>
  <section>
    <h2>GDP growth, 2019-2024</h2>
    <div class="chart-wrap"><canvas id="trend-growth" height="300" aria-label="Line chart of GDP growth by year"></canvas></div>
    ${sourceLine("BPS, 2019-2024")}
  </section>
  <section>
    <h2>Poverty rate, 2019-2024</h2>
    <p class="intro">The poverty rate rose in 2020 with the pandemic, then fell every year after, reaching 8.57% in September 2024, the lowest since records began.</p>
    <div class="chart-wrap"><canvas id="trend-poverty" height="300" aria-label="Line chart of the poverty rate by year"></canvas></div>
    ${sourceLine("BPS, September each year, 2019-2024")}
  </section>
  <section>
    <h2>Reading the trends</h2>
    <ul class="bullets">
      <li>Population growth has slowed from over 2% a year in the 1970s to about 1% a year now, as fertility fell to 2.1 children per woman.</li>
      <li>Real GDP grew about 5% a year in 2019 and again from 2022, with only 2020 in negative territory.</li>
      <li>Poverty fell from 9.22% in 2019 to 8.57% in 2024, despite the 2020 spike to 10.19%.</li>
    </ul>
    ${sourceLine("BPS, 2019-2024")}
  </section>`;
}

export function mountTrends() {
  const draws = [];
  const pop = document.getElementById("trend-pop");
  if (pop) {
    const d = () => drawBarChart(pop, POPULATION_SERIES.map((p) => ({ label: p.year, value: p.pop })), (v) => `${v.toFixed(0)}m`);
    d();
    draws.push(d);
  }
  const growth = document.getElementById("trend-growth");
  if (growth) {
    const d = () => drawLineChart(growth, ECONOMY_SERIES.map((p) => ({ label: p.year, value: p.growth })), (v) => `${v.toFixed(2)}%`);
    d();
    draws.push(d);
  }
  const poverty = document.getElementById("trend-poverty");
  if (poverty) {
    const d = () => drawLineChart(poverty, POVERTY_SERIES.map((p) => ({ label: p.year, value: p.rate })), (v) => `${v.toFixed(2)}%`);
    d();
    draws.push(d);
  }
  return draws.length ? () => draws.forEach((d) => d()) : null;
}
