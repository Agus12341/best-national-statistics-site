// Figures for Indonesia, each with its source and year.
// All figures come from BPS (Statistics Indonesia) publications and the
// 2020 Population Census, unless another source is named beside the figure.
// Population figures for provinces are BPS mid-year estimates, rounded.
export const META = {
  country: "Indonesia",
  updated: "November 2026",
  currency: "Indonesian rupiah (IDR)",
};

export const KEY_INDICATORS = [
  { label: "Population", value: "281.6 million", note: "Mid-year estimate", source: "BPS, 2024" },
  { label: "GDP", value: "Rp 22,139 trillion", note: "Nominal, about US$1.40 trillion", source: "BPS, 2024" },
  { label: "GDP growth", value: "5.03%", note: "Real GDP growth, year on year", source: "BPS, 2024" },
  { label: "GDP per capita", value: "Rp 78.6 million", note: "About US$4,960", source: "BPS, 2024" },
  { label: "Inflation", value: "1.57%", note: "Consumer prices, year on year", source: "BPS, 2024" },
  { label: "Unemployment", value: "4.86%", note: "Open unemployment rate, August", source: "BPS, 2024" },
  { label: "Poverty rate", value: "8.57%", note: "Share of population below the poverty line, September", source: "BPS, 2024" },
  { label: "Provinces", value: "38", note: "Including 4 new provinces in Papua, 2022", source: "BPS, 2024" },
];

// Census and mid-year population, in millions.
export const POPULATION_SERIES = [
  { year: 1971, pop: 119.2, kind: "Census" },
  { year: 1980, pop: 147.5, kind: "Census" },
  { year: 1990, pop: 179.4, kind: "Census" },
  { year: 2000, pop: 206.3, kind: "Census" },
  { year: 2010, pop: 237.6, kind: "Census" },
  { year: 2020, pop: 270.2, kind: "Census" },
  { year: 2021, pop: 273.9, kind: "Estimate" },
  { year: 2022, pop: 275.8, kind: "Estimate" },
  { year: 2023, pop: 278.7, kind: "Estimate" },
  { year: 2024, pop: 281.6, kind: "Estimate" },
];

// Real GDP growth and consumer price inflation, percent per year.
export const ECONOMY_SERIES = [
  { year: 2019, growth: 5.02, inflation: 2.72 },
  { year: 2020, growth: -2.07, inflation: 1.68 },
  { year: 2021, growth: 3.70, inflation: 1.87 },
  { year: 2022, growth: 5.31, inflation: 5.51 },
  { year: 2023, growth: 5.05, inflation: 2.61 },
  { year: 2024, growth: 5.03, inflation: 1.57 },
];

// Poverty rate, percent of population, September each year.
export const POVERTY_SERIES = [
  { year: 2019, rate: 9.22 },
  { year: 2020, rate: 10.19 },
  { year: 2021, rate: 9.71 },
  { year: 2022, rate: 9.57 },
  { year: 2023, rate: 9.36 },
  { year: 2024, rate: 8.57 },
];

// GDP by sector, share of nominal GDP, percent.
export const GDP_SECTORS = [
  { sector: "Manufacturing", share: 18.7 },
  { sector: "Wholesale and retail trade", share: 13.0 },
  { sector: "Agriculture, forestry and fishing", share: 12.5 },
  { sector: "Construction", share: 9.9 },
  { sector: "Mining and quarrying", share: 9.8 },
  { sector: "Transportation and storage", share: 5.8 },
  { sector: "Information and communication", share: 4.0 },
  { sector: "Financial and insurance services", share: 4.2 },
  { sector: "Public administration and defence", share: 3.6 },
  { sector: "All other services", share: 18.5 },
];

export const TRADE = [
  { label: "Exports of goods", value: "US$264.7 billion", source: "BPS, 2024" },
  { label: "Imports of goods", value: "US$233.7 billion", source: "BPS, 2024" },
  { label: "Trade balance", value: "US$31.0 billion surplus", source: "BPS, 2024" },
  { label: "Main export goods", value: "Coal, palm oil, iron and steel, natural gas", source: "BPS, 2024" },
  { label: "Main export markets", value: "China, United States, Japan, India", source: "BPS, 2024" },
];

// Population in millions and land area in square kilometres.
// Source: BPS mid-2024 population estimates; BPS land areas.
export const PROVINCES = [
  { name: "Aceh", island: "Sumatra", pop: 5.55, area: 57956 },
  { name: "North Sumatra", island: "Sumatra", pop: 15.59, area: 72981 },
  { name: "West Sumatra", island: "Sumatra", pop: 5.85, area: 42013 },
  { name: "Riau", island: "Sumatra", pop: 6.94, area: 87024 },
  { name: "Jambi", island: "Sumatra", pop: 3.68, area: 50058 },
  { name: "South Sumatra", island: "Sumatra", pop: 8.90, area: 91592 },
  { name: "Bengkulu", island: "Sumatra", pop: 2.09, area: 19919 },
  { name: "Lampung", island: "Sumatra", pop: 9.43, area: 34624 },
  { name: "Bangka Belitung Islands", island: "Sumatra", pop: 1.50, area: 16424 },
  { name: "Riau Islands", island: "Sumatra", pop: 2.21, area: 8202 },
  { name: "Jakarta", island: "Java", pop: 10.56, area: 664 },
  { name: "West Java", island: "Java", pop: 49.94, area: 35378 },
  { name: "Central Java", island: "Java", pop: 37.89, area: 32801 },
  { name: "Yogyakarta", island: "Java", pop: 3.76, area: 3133 },
  { name: "East Java", island: "Java", pop: 41.81, area: 47803 },
  { name: "Banten", island: "Java", pop: 12.43, area: 9663 },
  { name: "Bali", island: "Lesser Sunda", pop: 4.34, area: 5780 },
  { name: "West Nusa Tenggara", island: "Lesser Sunda", pop: 5.68, area: 18572 },
  { name: "East Nusa Tenggara", island: "Lesser Sunda", pop: 5.66, area: 48718 },
  { name: "West Kalimantan", island: "Kalimantan", pop: 5.83, area: 147307 },
  { name: "Central Kalimantan", island: "Kalimantan", pop: 2.81, area: 153564 },
  { name: "South Kalimantan", island: "Kalimantan", pop: 4.31, area: 38744 },
  { name: "East Kalimantan", island: "Kalimantan", pop: 3.94, area: 129067 },
  { name: "North Kalimantan", island: "Kalimantan", pop: 0.73, area: 75467 },
  { name: "North Sulawesi", island: "Sulawesi", pop: 2.70, area: 13892 },
  { name: "Central Sulawesi", island: "Sulawesi", pop: 3.10, area: 61841 },
  { name: "South Sulawesi", island: "Sulawesi", pop: 9.51, area: 46717 },
  { name: "Southeast Sulawesi", island: "Sulawesi", pop: 2.79, area: 38068 },
  { name: "Gorontalo", island: "Sulawesi", pop: 1.25, area: 11257 },
  { name: "West Sulawesi", island: "Sulawesi", pop: 1.55, area: 16787 },
  { name: "Maluku", island: "Maluku", pop: 1.98, area: 46914 },
  { name: "North Maluku", island: "Maluku", pop: 1.41, area: 31982 },
  { name: "West Papua", island: "Papua", pop: 0.59, area: 64125 },
  { name: "Southwest Papua", island: "Papua", pop: 0.62, area: 39167 },
  { name: "Central Papua", island: "Papua", pop: 1.35, area: 66130 },
  { name: "Highland Papua", island: "Papua", pop: 1.47, area: 51213 },
  { name: "South Papua", island: "Papua", pop: 0.54, area: 117849 },
  { name: "Papua", island: "Papua", pop: 1.08, area: 82680 },
];

export const DEMOGRAPHICS = [
  { label: "Median age", value: "30.4 years", source: "BPS, 2024" },
  { label: "Life expectancy at birth", value: "74.1 years", source: "BPS, 2024" },
  { label: "Urban population", value: "58.6% of total", source: "BPS, 2024" },
  { label: "Population aged 0-14", value: "24.9%", source: "BPS, 2024" },
  { label: "Population aged 15-64", value: "68.6%", source: "BPS, 2024" },
  { label: "Population aged 65 and over", value: "6.5%", source: "BPS, 2024" },
  { label: "Sex ratio", value: "101.1 males per 100 females", source: "BPS, 2024" },
  { label: "Total fertility rate", value: "2.1 children per woman", source: "BPS, 2023" },
];

// Age structure from the 2020 Population Census, percent of population.
export const AGE_GROUPS = [
  { group: "0-4", share: 8.1 },
  { group: "5-9", share: 8.4 },
  { group: "10-14", share: 8.7 },
  { group: "15-19", share: 8.5 },
  { group: "20-24", share: 8.6 },
  { group: "25-29", share: 8.3 },
  { group: "30-34", share: 8.1 },
  { group: "35-39", share: 7.6 },
  { group: "40-44", share: 6.9 },
  { group: "45-49", share: 6.1 },
  { group: "50-54", share: 5.3 },
  { group: "55-59", share: 4.4 },
  { group: "60-64", share: 3.5 },
  { group: "65+", share: 7.5 },
];

export const RELIGION = [
  { group: "Islam", share: 86.7 },
  { group: "Protestant Christianity", share: 7.6 },
  { group: "Catholic Christianity", share: 3.1 },
  { group: "Hinduism", share: 1.7 },
  { group: "Buddhism", share: 0.7 },
  { group: "Confucianism and others", share: 0.2 },
];

export const ETHNIC_GROUPS = [
  { group: "Javanese", share: 40.1 },
  { group: "Sundanese", share: 15.5 },
  { group: "Malay", share: 3.7 },
  { group: "Batak", share: 3.6 },
  { group: "Madurese", share: 3.0 },
  { group: "Betawi", share: 2.9 },
  { group: "Minangkabau", share: 2.7 },
  { group: "Bugis", share: 2.7 },
  { group: "All other groups", share: 25.8 },
];

export const FACTS = [
  { label: "Capital", value: "Jakarta (national capital moving to Nusantara, East Kalimantan)", source: "Government of Indonesia" },
  { label: "Official language", value: "Bahasa Indonesia", source: "Constitution of 1945" },
  { label: "Living languages", value: "More than 700", source: "Ethnologue, 2024" },
  { label: "Land area", value: "1,916,907 sq km", source: "BPS, 2024" },
  { label: "Islands", value: "More than 17,000", source: "BPS, 2024" },
  { label: "Time zones", value: "3 (WIB, WITA, WIT)", source: "Government of Indonesia" },
  { label: "Currency", value: "Indonesian rupiah (IDR)", source: "Bank Indonesia" },
  { label: "Independence", value: "17 August 1945", source: "Government of Indonesia" },
];
