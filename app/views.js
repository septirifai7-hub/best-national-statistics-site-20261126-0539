// views.js — one function per page, each returning the HTML for <main>.
// The router swaps the result in and wires the controls of the page just shown.
// Every number on every page comes from data.js.
import { COUNTRY, YEARS, POP, GDP_SERIES, CPI, JOBLESS, LIFE, SHARES, PROVINCES, PROVINCE_POP_TOTAL, AGE_PYRAMID, TABLE, RELEASES, PARTNERS } from './data.js';
import { drawLine, drawBars, drawRing, drawPyramid } from './charts.js';

// One headline-figure card: a label, a big number, a small line under it.
function statCard(label, num, sub) {
  return `<div class="stat"><span class="stat-cap">${label}</span><strong class="stat-num">${num}</strong><span class="stat-sub">${sub}</span></div>`;
}

// The heading block at the top of every page.
function head(title, blurb) {
  return `<div class="lede"><h1>${title}</h1><p>${blurb}</p></div>`;
}

// A small "Source: …" line under a chart or table.
function cite(text) {
  return `<p class="cite">Source: ${text}</p>`;
}

// The switchable series on the Economy page: title, values, unit, source note.
export const ECON = {
  gdp: { title: 'GDP, 2015–2025', values: GDP_SERIES, unit: ' $bn', note: 'Source: NSO National Accounts 2025. GDP in current prices.' },
  inflation: { title: 'Inflation, 2015–2025', values: CPI, unit: '%', note: 'Source: NSO Consumer Price Index 2025. Annual change in consumer prices.' },
  unemployment: { title: 'Unemployment, 2015–2025', values: JOBLESS, unit: '%', note: 'Source: NSO Labour Force Survey 2025. Share of the labour force without work.' },
};

function sectorRing(centre, note) {
  return drawRing({
    slices: SHARES.map((s) => ({ name: s.name, value: s.share, colour: s.colour, about: s.about })),
    middle: centre,
    middleNote: note,
  });
}

export function pageOverview() {
  return `${head('Nusara in numbers', 'The Republic of Nusara at a glance — population, economy, health, education and environment, from the Nusara Statistics Office. Figures are for 2025 unless stated.')}
  <div class="stats">
    ${statCard('Population', '28.4m', '+0.9% on 2024')}
    ${statCard('GDP', '$312.6bn', '+4.8% real growth')}
    ${statCard('GDP per person', '$11,007', '2025, current prices')}
    ${statCard('Unemployment', '4.1%', 'Down from 4.3% in 2024')}
    ${statCard('Life expectancy', '76.4 years', 'NSO Health Statistics 2025')}
    ${statCard('Adult literacy', '97.2%', 'NSO Education Survey 2025')}
  </div>
  <div class="two-col">
    <section class="panel"><h2>Population, 2015–2025</h2>
      ${drawLine({ labels: YEARS.map(String), values: POP, unit: 'm', label: 'Population in millions', floor: 20 })}
      ${cite('NSO Population Estimates 2025.')}
      <p>Nusara added 3.3 million people in ten years. Growth is slowest in the Capital District and fastest in the South Isles, where tourism jobs draw younger workers.</p>
      <p><a href="#/population">Explore population →</a></p></section>
    <section class="panel"><h2>What Nusara makes: GDP by sector</h2>
      ${sectorRing('$312.6bn', 'GDP, 2025')}
      ${cite('NSO National Accounts 2025.')}
      <p><a href="#/economy">Explore the economy →</a></p></section>
  </div>
  <div class="two-col">
    <section class="panel"><h2>GDP, 2015–2025</h2>
      ${drawBars({ labels: YEARS.map(String), values: GDP_SERIES, accent: 10, unit: ' $bn', label: 'GDP in billion US dollars' })}
      ${cite('NSO National Accounts 2025. GDP in current prices. The 2020 dip follows the pandemic year; growth resumed in 2021.')}
      <p><a href="#/economy">Explore the economy →</a></p></section>
    <section class="panel"><h2>Latest releases</h2>
      <ul class="release-list">${RELEASES.map((r) => `<li><span class="chip">${r.tag}</span><strong>${r.title}</strong><span class="dim">${r.date}</span></li>`).join('')}</ul>
      <p><a href="#/data">Browse all indicators →</a></p></section>
  </div>
  <section class="panel"><h2>Where to start</h2>
    <div class="link-grid">
      <a href="#/population"><strong>Population</strong><span>Who lives here, by age and province</span></a>
      <a href="#/economy"><strong>Economy</strong><span>GDP, prices, jobs and trade</span></a>
      <a href="#/regions"><strong>Regions</strong><span>Six provinces compared</span></a>
      <a href="#/health-education"><strong>Health &amp; education</strong><span>How long people live, how much they learn</span></a>
      <a href="#/data"><strong>Data &amp; sources</strong><span>Every indicator, with its source and year</span></a>
    </div></section>`;
}

export function pagePopulation() {
  const rows = PROVINCES.map((p) => `<tr><td><a href="#/regions">${p.name}</a></td><td>${p.pop.toFixed(1)}m</td><td>${p.density.toLocaleString()} /km²</td><td>${p.knownFor}</td></tr>`).join('');
  return `${head('Population', '28.4 million people in 2025, living in six provinces. The median age is 31.2 years and 62% live in towns and cities.')}
  <div class="stats">
    ${statCard('Population', '28.4m', 'NSO Population Estimates 2025')}
    ${statCard('Growth', '+0.9% a year', 'Down from 1.2% in 2015')}
    ${statCard('Median age', '31.2 years', 'Up from 28.9 in 2015')}
    ${statCard('Urban share', '62%', 'Capital District is 100% urban')}
  </div>
  <div class="two-col">
    <section class="panel"><h2>Population by year</h2>
      ${drawLine({ labels: YEARS.map(String), values: POP, unit: 'm', label: 'Population in millions', floor: 20 })}
      ${cite('NSO Population Estimates 2025.')}</section>
    <section class="panel"><h2>Age pyramid, 2025</h2>
      ${drawPyramid({ bands: AGE_PYRAMID })}
      ${cite('NSO Population Estimates 2025. Shares of total population.')}
      <p>Children under 15 are 23% of Nusara; people 65 and over are 9%. The bulge at 15–34 reflects the large cohorts born in the 1990s and 2000s.</p></section>
  </div>
  <section class="panel"><h2>Population by province</h2>
    <table class="grid-table"><thead><tr><th>Province</th><th>People</th><th>Density</th><th>Known for</th></tr></thead><tbody>${rows}</tbody></table>
    ${cite(`NSO Population Estimates 2025. Provincial populations sum to ${PROVINCE_POP_TOTAL.toFixed(1)} million.`)}
    <p><a href="#/regions">Compare all six provinces →</a></p></section>`;
}

export function pageEconomy() {
  return `${head('Economy', 'GDP of $312.6 billion in 2025, growing 4.8% a year. Pick an indicator below to see its ten-year path.')}
  <div class="stats">
    ${statCard('GDP', '$312.6bn', '+4.8% real growth')}
    ${statCard('GDP per person', '$11,007', '2025, current prices')}
    ${statCard('Inflation', '2.9%', 'NSO Consumer Price Index 2025')}
    ${statCard('Unemployment', '4.1%', 'NSO Labour Force Survey 2025')}
  </div>
  <section class="panel"><h2 id="econ-title">GDP, 2015–2025</h2>
    <div class="row" role="group" aria-label="Choose indicator">
      <button class="pill-btn on" data-econ="gdp">GDP ($bn)</button>
      <button class="pill-btn" data-econ="inflation">Inflation (%)</button>
      <button class="pill-btn" data-econ="unemployment">Unemployment (%)</button>
    </div>
    <div id="econ-chart">${drawLine({ labels: YEARS.map(String), values: GDP_SERIES, unit: ' $bn', label: 'GDP in billion US dollars' })}</div>
    <p id="econ-note" class="cite">Source: NSO National Accounts 2025. GDP in current prices.</p></section>
  <div class="two-col">
    <section class="panel"><h2>GDP by sector, 2025</h2>
      ${sectorRing('100%', 'of GDP')}
      ${cite('NSO National Accounts 2025.')}</section>
    <section class="panel"><h2>Trade with the five largest partners, 2025 ($bn)</h2>
      <table class="grid-table"><thead><tr><th>Partner</th><th>Exports</th><th>Imports</th></tr></thead><tbody>
      ${PARTNERS.map((t) => `<tr><td>${t.partner}</td><td>$${t.exports.toFixed(1)}bn</td><td>$${t.imports.toFixed(1)}bn</td></tr>`).join('')}
      </tbody></table>
      ${cite('NSO Trade Statistics 2025. Total exports $86.4bn; total imports $79.2bn.')}
      <p>Meridia takes the largest share of Nusaran exports — mostly electronics and processed food — while Tarnovia and Caldonia supply machinery and fuel.</p></section>
  </div>`;
}

export function pageRegions() {
  const cards = PROVINCES.map((p) => `<article class="prov" data-name="${p.name.toLowerCase()}">
    <h3>${p.name}</h3><p class="dim">Capital: ${p.capital}</p>
    <dl><div><dt>People</dt><dd>${p.pop.toFixed(1)} million</dd></div>
    <div><dt>Area</dt><dd>${p.area.toLocaleString()} km²</dd></div>
    <div><dt>Density</dt><dd>${p.density.toLocaleString()} /km²</dd></div>
    <div><dt>Share of GDP</dt><dd>${p.gdpShare}%</dd></div></dl>
    <p>${p.knownFor}</p></article>`).join('');
  return `${head('Regions', 'Six provinces, one country. Search to filter, or compare them in the table below.')}
  <label class="field">Search provinces <input id="prov-search" type="search" placeholder="Try “coast” or “isles”…" autocomplete="off"></label>
  <p id="prov-count" class="dim" aria-live="polite">Showing 6 of 6 provinces.</p>
  <div class="prov-grid" id="prov-grid">${cards}</div>
  <section class="panel"><h2>Provinces compared</h2>
    ${drawBars({ labels: PROVINCES.map((p) => p.name), values: PROVINCES.map((p) => p.pop), unit: 'm people', label: 'Population in millions' })}
    ${cite('NSO Population Estimates 2025.')}
    <table class="grid-table"><thead><tr><th>Province</th><th>People</th><th>Area</th><th>Density</th><th>Share of GDP</th></tr></thead><tbody>
    ${PROVINCES.map((p) => `<tr><td>${p.name}</td><td>${p.pop.toFixed(1)}m</td><td>${p.area.toLocaleString()} km²</td><td>${p.density.toLocaleString()} /km²</td><td>${p.gdpShare}%</td></tr>`).join('')}
    </tbody></table></section>`;
}

export function pageHealthEducation() {
  return `${head('Health & education', 'People in Nusara live 76.4 years on average and 97.2% of adults can read and write.')}
  <div class="stats">
    ${statCard('Life expectancy', '76.4 years', 'Women 78.9, men 73.8')}
    ${statCard('Infant mortality', '9.8 per 1,000', 'Live births, 2025')}
    ${statCard('Adult literacy', '97.2%', 'Ages 15 and over')}
    ${statCard('Tertiary enrolment', '41.8%', 'Of the 18–24 age group')}
  </div>
  <div class="two-col">
    <section class="panel"><h2>Life expectancy, 2015–2025</h2>
      ${drawLine({ labels: YEARS.map(String), values: LIFE, unit: ' yrs', label: 'Life expectancy in years' })}
      ${cite('NSO Health Statistics 2025. The 2020 dip follows the pandemic year.')}
      <p>Life expectancy rose 4.3 years in a decade, driven by fewer childhood infections and better treatment of heart disease.</p></section>
    <section class="panel"><h2>School enrolment, 2025</h2>
      ${drawBars({ labels: ['Primary', 'Secondary', 'Tertiary'], values: [99.1, 94.3, 41.8], unit: '%', label: 'Enrolment rate in percent' })}
      ${cite('NSO Education Survey 2025. Net enrolment rates.')}
      <p>Nearly every child finishes primary school. The gap opens at tertiary level: 41.8% of young adults are enrolled, up from 29.6% in 2015.</p></section>
  </div>
  <section class="panel"><h2>Health services</h2>
    <table class="grid-table"><thead><tr><th>Measure</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>
    <tr><td>Physicians</td><td>2.4 per 1,000 people</td><td>2025</td><td>NSO Health Statistics 2025</td></tr>
    <tr><td>Hospital beds</td><td>3.1 per 1,000 people</td><td>2025</td><td>NSO Health Statistics 2025</td></tr>
    <tr><td>Health spending</td><td>6.2% of GDP</td><td>2025</td><td>NSO National Accounts 2025</td></tr>
    <tr><td>Mean years of schooling</td><td>10.6 years</td><td>2025</td><td>NSO Education Survey 2025</td></tr>
    </tbody></table></section>`;
}

export function pageData() {
  const topics = [...new Set(TABLE.map((i) => i.topic))];
  const rows = TABLE.map((i) => `<tr data-topic="${i.topic}"><td>${i.name}</td><td><strong>${i.value}</strong></td><td>${i.year}</td><td>${i.source}</td></tr>`).join('');
  return `${head('Data & sources', 'Every headline indicator in one table, each with its value, year and NSO source. Search it, filter by topic, or download the whole table as a CSV.')}
  <div class="row">
    <label class="field">Search indicators <input id="data-search" type="search" placeholder="Try “GDP” or “school”…" autocomplete="off"></label>
    <label class="field">Topic <select id="data-topic"><option value="">All topics</option>${topics.map((t) => `<option>${t}</option>`).join('')}</select></label>
    <a class="btn-primary" href="data.csv" download="nusara-indicators.csv">Download CSV</a>
  </div>
  <p id="data-count" class="dim" aria-live="polite">Showing ${TABLE.length} of ${TABLE.length} indicators.</p>
  <section class="panel"><table class="grid-table" id="data-table"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>${rows}</tbody></table></section>
  <p class="cite">All figures: Nusara Statistics Office (NSO), releases of 2025. Nusara is a fictional country; these are original invented figures for this site.</p>`;
}

export function pageAbout() {
  return `${head('About this site', 'What Nusara Stats is, where its numbers come from, and how to use them.')}
  <section class="panel"><h2>What this site is</h2>
  <p><strong>Nusara Stats</strong> is the statistics portal of the Republic of Nusara, a fictional island nation of 28.4 million people. It gathers the country's headline numbers — population, economy, regions, health, education and environment — in one place, written for anyone who needs a figure fast: a student, a journalist, a business owner or a curious neighbour.</p>
  <p>Nusara itself is invented for this site, and every figure here is an original invented dataset. The numbers are internally consistent — provincial populations sum to the national total, sector shares sum to 100% — and each one names the NSO release it comes from, so you can see what a number means and when it was measured.</p></section>
  <section class="panel"><h2>How the figures are made</h2>
  <ul class="fact-list">
  <li><strong>Population:</strong> yearly estimates from the civil register and the 2024 census, published each November.</li>
  <li><strong>Economy:</strong> national accounts compiled from tax records, business surveys and customs data.</li>
  <li><strong>Prices and jobs:</strong> a monthly price survey in 42 towns and a quarterly labour force survey of 18,000 households.</li>
  <li><strong>Health and education:</strong> administrative records from hospitals and schools, checked against household surveys.</li>
  </ul></section>
  <section class="panel"><h2>Using the figures</h2>
  <p>Figures are free to quote with credit: “Source: Nusara Statistics Office, 2025”. The indicator table on the <a href="#/data">Data &amp; sources</a> page downloads as a CSV for your own analysis. Figures are rounded for reading; unrounded values sit in the downloadable table where they exist.</p>
  <p class="dim">Site updated ${COUNTRY.refreshed}. Contact: statistics@nusara.example — a fictional address for a fictional office.</p></section>`;
}
