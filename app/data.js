// data.js — the numbers behind Nusara Stats.
// Nusara is a fictional country, so every figure here is invented for this site.
// The dataset is kept consistent on purpose: the six provincial populations add
// up to the national total, and the sector shares add up to 100%. Each figure
// names the Nusara Statistics Office (NSO) release it comes from, with its year,
// so a reader can always see what a number means and when it was measured.

export const COUNTRY = {
  short: 'Nusara',
  full: 'Republic of Nusara',
  capital: 'Bandar Nusara',
  money: 'Nusaran rupiah (NSR)',
  bureau: 'Nusara Statistics Office (NSO)',
  refreshed: '26 November 2026',
  disclaimer: 'Nusara is a fictional country created for this site; its figures are an original invented dataset, not real-world statistics.',
};

// Calendar years covered by the ten-year series on this site.
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// People, in millions at the end of each year. NSO Population Estimates 2025.
export const POP = [25.1, 25.4, 25.7, 26.0, 26.3, 26.6, 26.9, 27.3, 27.6, 28.0, 28.4];

// Gross domestic product, billion US dollars at current prices. NSO National Accounts 2025.
export const GDP_SERIES = [212.4, 224.1, 238.3, 251.7, 263.9, 258.2, 276.5, 291.8, 302.4, 307.9, 312.6];

// Change in consumer prices, percent per year. NSO Consumer Price Index 2025.
export const CPI = [3.4, 3.1, 2.8, 2.6, 2.4, 1.9, 3.6, 4.2, 3.3, 3.0, 2.9];

// Share of the labour force without work, percent. NSO Labour Force Survey 2025.
export const JOBLESS = [5.2, 5.0, 4.8, 4.6, 4.4, 6.1, 5.4, 4.9, 4.5, 4.3, 4.1];

// How long a newborn can expect to live, in years. NSO Health Statistics 2025.
export const LIFE = [72.1, 72.6, 73.0, 73.5, 74.0, 73.2, 74.4, 75.1, 75.7, 76.0, 76.4];

// Shares of GDP by sector in 2025; they sum to 100. NSO National Accounts 2025.
export const SHARES = [
  { name: 'Services', share: 54, colour: '#0b3d49', about: 'Trade, transport, finance, tourism and public services.' },
  { name: 'Industry', share: 31, colour: '#d95d0f', about: 'Manufacturing, food processing, electronics and construction.' },
  { name: 'Agriculture', share: 15, colour: '#5a9367', about: 'Rice, palm fruit, fisheries and smallholder farms.' },
];

// The six provinces, 2025. Populations sum to 28.4 million. NSO Population Estimates 2025.
export const PROVINCES = [
  { name: 'North Coast', capital: 'Teluk Baru', pop: 6.8, area: 18400, density: 370, gdpShare: 27, knownFor: 'Ports, fisheries, tourism' },
  { name: 'Central Highlands', capital: 'Kota Tinggi', pop: 5.2, area: 22100, density: 235, gdpShare: 18, knownFor: 'Tea, vegetables, hydropower' },
  { name: 'East Delta', capital: 'Muara Timur', pop: 4.9, area: 12900, density: 380, gdpShare: 16, knownFor: 'Rice, food processing' },
  { name: 'West Plains', capital: 'Sabana', pop: 4.4, area: 31200, density: 141, gdpShare: 14, knownFor: 'Grains, livestock' },
  { name: 'South Isles', capital: 'Pulau Selatan', pop: 3.9, area: 9800, density: 398, gdpShare: 11, knownFor: 'Tourism, marine trade' },
  { name: 'Capital District', capital: 'Bandar Nusara', pop: 3.2, area: 1200, density: 2667, gdpShare: 14, knownFor: 'Government, finance, services' },
];

// Age structure in 2025, percent of the whole population. NSO Population Estimates 2025.
export const AGE_PYRAMID = [
  { band: '0–4', men: 4.1, women: 3.9 },
  { band: '5–14', men: 7.6, women: 7.3 },
  { band: '15–24', men: 8.4, women: 8.1 },
  { band: '25–34', men: 7.9, women: 7.7 },
  { band: '35–44', men: 6.8, women: 6.7 },
  { band: '45–54', men: 5.7, women: 5.8 },
  { band: '55–64', men: 4.2, women: 4.4 },
  { band: '65+', men: 3.9, women: 5.1 },
];

// Check the dataset adds up: the six provincial populations should equal the
// national total of 28.4 million. (Views use this to print the total instead of
// hard-coding it twice.)
export const PROVINCE_POP_TOTAL = PROVINCES.reduce((sum, p) => sum + p.pop, 0);

// Goods traded with the five biggest partners, 2025, billion US dollars. NSO Trade Statistics 2025.
export const PARTNERS = [
  { partner: 'Meridia', exports: 18.2, imports: 15.6 },
  { partner: 'Kestrel Isles', exports: 12.4, imports: 10.1 },
  { partner: 'Tarnovia', exports: 9.8, imports: 11.3 },
  { partner: 'Ostara', exports: 8.1, imports: 7.4 },
  { partner: 'Caldonia', exports: 6.9, imports: 8.8 },
];

// The newest releases, for the Overview page.
export const RELEASES = [
  { date: '26 Nov 2025', title: 'National Accounts 2025: GDP grew 4.8% to $312.6 billion', tag: 'Economy' },
  { date: '19 Nov 2025', title: 'Population Estimates 2025: Nusara reaches 28.4 million people', tag: 'Population' },
  { date: '12 Nov 2025', title: 'Labour Force Survey: unemployment falls to 4.1%', tag: 'Economy' },
  { date: '5 Nov 2025', title: 'Education Survey 2025: adult literacy reaches 97.2%', tag: 'Education' },
  { date: '29 Oct 2025', title: 'Health Statistics 2025: life expectancy 76.4 years', tag: 'Health' },
  { date: '22 Oct 2025', title: 'Environment Report 2025: renewable electricity at 34%', tag: 'Environment' },
];

// The full indicator table for the Data page: one row per indicator, each with
// its value, the year it describes, and the NSO release it comes from.
export const TABLE = [
  { name: 'Population', value: '28.4 million', year: 2025, source: 'NSO Population Estimates 2025', topic: 'Population' },
  { name: 'Population growth', value: '0.9% per year', year: 2025, source: 'NSO Population Estimates 2025', topic: 'Population' },
  { name: 'Median age', value: '31.2 years', year: 2025, source: 'NSO Population Estimates 2025', topic: 'Population' },
  { name: 'Share living in towns and cities', value: '62%', year: 2025, source: 'NSO Population Estimates 2025', topic: 'Population' },
  { name: 'Life expectancy at birth', value: '76.4 years', year: 2025, source: 'NSO Health Statistics 2025', topic: 'Health' },
  { name: 'Infant mortality', value: '9.8 per 1,000 live births', year: 2025, source: 'NSO Health Statistics 2025', topic: 'Health' },
  { name: 'Physicians', value: '2.4 per 1,000 people', year: 2025, source: 'NSO Health Statistics 2025', topic: 'Health' },
  { name: 'Hospital beds', value: '3.1 per 1,000 people', year: 2025, source: 'NSO Health Statistics 2025', topic: 'Health' },
  { name: 'Adult literacy', value: '97.2%', year: 2025, source: 'NSO Education Survey 2025', topic: 'Education' },
  { name: 'Primary school enrolment', value: '99.1%', year: 2025, source: 'NSO Education Survey 2025', topic: 'Education' },
  { name: 'Secondary school enrolment', value: '94.3%', year: 2025, source: 'NSO Education Survey 2025', topic: 'Education' },
  { name: 'Tertiary enrolment', value: '41.8%', year: 2025, source: 'NSO Education Survey 2025', topic: 'Education' },
  { name: 'Mean years of schooling', value: '10.6 years', year: 2025, source: 'NSO Education Survey 2025', topic: 'Education' },
  { name: 'GDP', value: '$312.6 billion', year: 2025, source: 'NSO National Accounts 2025', topic: 'Economy' },
  { name: 'GDP per person', value: '$11,007', year: 2025, source: 'NSO National Accounts 2025', topic: 'Economy' },
  { name: 'GDP growth', value: '4.8% per year', year: 2025, source: 'NSO National Accounts 2025', topic: 'Economy' },
  { name: 'Inflation (CPI)', value: '2.9% per year', year: 2025, source: 'NSO Consumer Price Index 2025', topic: 'Economy' },
  { name: 'Unemployment rate', value: '4.1%', year: 2025, source: 'NSO Labour Force Survey 2025', topic: 'Economy' },
  { name: 'Labour force participation', value: '68.5%', year: 2025, source: 'NSO Labour Force Survey 2025', topic: 'Economy' },
  { name: 'Exports of goods', value: '$86.4 billion', year: 2025, source: 'NSO Trade Statistics 2025', topic: 'Economy' },
  { name: 'Imports of goods', value: '$79.2 billion', year: 2025, source: 'NSO Trade Statistics 2025', topic: 'Economy' },
  { name: 'Forest cover', value: '58% of land area', year: 2025, source: 'NSO Environment Report 2025', topic: 'Environment' },
  { name: 'Renewable electricity share', value: '34%', year: 2025, source: 'NSO Environment Report 2025', topic: 'Environment' },
  { name: 'CO2 emissions per person', value: '3.9 tonnes', year: 2024, source: 'NSO Environment Report 2025', topic: 'Environment' },
  { name: 'Protected land', value: '18% of land area', year: 2025, source: 'NSO Environment Report 2025', topic: 'Environment' },
  { name: 'Households with clean water', value: '91%', year: 2025, source: 'NSO Living Standards Survey 2025', topic: 'Living standards' },
  { name: 'Households with electricity', value: '98.7%', year: 2025, source: 'NSO Living Standards Survey 2025', topic: 'Living standards' },
  { name: 'Internet users', value: '78% of people', year: 2025, source: 'NSO Living Standards Survey 2025', topic: 'Living standards' },
];
