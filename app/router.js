// router.js — hash routing plus the controls of each page.
// Routes are ordinary links (#/economy and so on), so every page is reachable
// without JavaScript tricks. This file renders the page into <main>, marks the
// matching nav link, and wires up the controls of the page just shown.
import { YEARS } from './data.js';
import { drawLine } from './charts.js';
import { pageOverview, pagePopulation, pageEconomy, pageRegions, pageHealthEducation, pageData, pageAbout, ECON } from './views.js';

// Path → page function and the title shown in the browser tab.
const PAGES = {
  '/': { render: pageOverview, title: 'Overview' },
  '/population': { render: pagePopulation, title: 'Population' },
  '/economy': { render: pageEconomy, title: 'Economy' },
  '/regions': { render: pageRegions, title: 'Regions' },
  '/health-education': { render: pageHealthEducation, title: 'Health & education' },
  '/data': { render: pageData, title: 'Data & sources' },
  '/about': { render: pageAbout, title: 'About' },
};

function pathNow() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return PAGES[hash] ? hash : '/';
}

// The Economy page's indicator pills: re-draw the chart for the chosen series.
function attachEconPills() {
  const holder = document.getElementById('econ-chart');
  if (!holder) return;
  document.querySelectorAll('[data-econ]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-econ]').forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
      const series = ECON[btn.dataset.econ];
      document.getElementById('econ-title').textContent = series.title;
      holder.innerHTML = drawLine({ labels: YEARS.map(String), values: series.values, unit: series.unit, label: series.title });
      document.getElementById('econ-note').textContent = series.note;
    });
  });
}

// The Regions page's live search: hide the province cards that do not match.
function attachProvSearch() {
  const input = document.getElementById('prov-search');
  if (!input) return;
  const cards = [...document.querySelectorAll('.prov')];
  const count = document.getElementById('prov-count');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const match = !q || card.textContent.toLowerCase().includes(q);
      card.style.display = match ? '' : 'none';
      if (match) visible += 1;
    });
    count.textContent = `Showing ${visible} of ${cards.length} provinces.`;
  });
}

// The Data page's search box and topic filter: hide the rows that do not match.
function attachDataFilter() {
  const search = document.getElementById('data-search');
  const topic = document.getElementById('data-topic');
  if (!search) return;
  const rows = [...document.querySelectorAll('#data-table tbody tr')];
  const count = document.getElementById('data-count');
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const t = topic.value;
    let visible = 0;
    rows.forEach((row) => {
      const match = (!q || row.textContent.toLowerCase().includes(q)) && (!t || row.dataset.topic === t);
      row.style.display = match ? '' : 'none';
      if (match) visible += 1;
    });
    count.textContent = `Showing ${visible} of ${rows.length} indicators.`;
  };
  search.addEventListener('input', apply);
  topic.addEventListener('change', apply);
}

export function render() {
  const path = pathNow();
  const page = PAGES[path];
  const main = document.getElementById('app');
  if (!main) return;
  main.innerHTML = page.render();
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('on', a.getAttribute('href') === `#${path}`);
  });
  document.title = `${page.title} — Nusara Stats`;
  attachEconPills();
  attachProvSearch();
  attachDataFilter();
  window.scrollTo(0, 0);
}

export function startRouter() {
  window.addEventListener('hashchange', render);
  render();
}
