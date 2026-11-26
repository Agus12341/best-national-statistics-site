# Nusa Data - Indonesia in numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Agus12341/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Agus12341/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia, built for the make.fun competition
[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## What it covers

- **Overview** - key indicators at a glance: population, GDP, growth, inflation, unemployment, poverty, provinces.
- **Population** - growth from the 1971 census (119.2 million) to 281.6 million in 2024, with a bar chart and a range toggle.
- **Economy** - GDP, growth and inflation 2019-2024 with a switchable line chart, GDP by sector, and trade in goods.
- **Regions** - all 38 provinces in a table with population, area and density, searchable by name or island and sortable six ways.
- **Demographics** - median age, life expectancy, age structure, religion, ethnic groups and the urban share, with charts.
- **Trends** - population, GDP growth and poverty over time, with charts and a short reading of each trend.

Every figure names its source and year, mostly BPS (Statistics Indonesia) and the Population Census. Figures are rounded; each page notes where its numbers come from.

## How it is built

Plain static files under `app/`, no build step and no network requests: `index.html`, `style.css`, and ES modules split by job (`data.js` holds the figures, `charts.js` draws the canvas charts, `views.js` renders the pages, `main.js` routes). Charts are drawn with plain canvas JavaScript, no library. It works on desktop and on a phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a browser.
