// charts.js — hand-drawn SVG charts, no library and no network.
// Every function takes plain data and hands back an SVG string; views.js drops
// the string straight into the page. Colours come from the site palette so a
// chart always matches the page around it.

const INK_SOFT = '#5f7078';
const GRID = '#dde6e9';
const TEAL = '#0b3d49';
const RUST = '#d95d0f';

// Keep user-supplied text out of the markup: escape the characters that matter.
function escText(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// A short, readable number for an axis label: whole numbers stay whole,
// anything under 100 keeps one decimal.
export function pretty(v) {
  const n = Number(v);
  if (Math.abs(n) >= 100) return String(Math.round(n));
  if (Number.isInteger(n)) return String(n);
  return n.toFixed(1);
}

// Round a data maximum up to a tidy axis top (a power-of-ten step).
function axisTop(values) {
  const top = Math.max(...values);
  const step = 10 ** Math.floor(Math.log10(top));
  return Math.ceil(top / step) * step;
}

// Four horizontal gridlines with labels, shared by the line and bar charts.
// `yFor` maps a value to its pixel height; `left`/`right` bound the plot.
function gridlines({ yFor, left, right, top, bottom, unit }) {
  const stops = [0, 1 / 3, 2 / 3, 1];
  return stops.map((f) => {
    const v = top * f + bottom * (1 - f);
    const y = yFor(v);
    return `<line x1="${left}" y1="${y.toFixed(1)}" x2="${right}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${left - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${INK_SOFT}">${pretty(v)}${unit}</text>`;
  }).join('');
}

// A line chart. `floor` lifts the axis bottom above zero for series that live
// far above it (population in millions); by default the axis starts at zero.
export function drawLine({ labels, values, colour = TEAL, unit = '', height = 220, label = '', floor = null }) {
  const w = 640, h = height, left = 48, right = w - 14, topPad = 14, botPad = 30;
  const hi = axisTop(values);
  const lo = floor ?? Math.min(0, ...values);
  const xAt = (i) => left + (i * (right - left)) / (labels.length - 1);
  const yAt = (v) => topPad + ((hi - v) / (hi - lo)) * (h - topPad - botPad);
  const path = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)} ${yAt(v).toFixed(1)}`).join(' ');
  const marks = values.map((v, i) =>
    `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(v).toFixed(1)}" r="4" fill="${colour}"><title>${escText(labels[i])}: ${pretty(v)}${unit}</title></circle>`).join('');
  const ticks = labels.map((t, i) =>
    `<text x="${xAt(i).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${INK_SOFT}">${escText(t)}</text>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${escText(label)} line chart" class="figure">` +
    gridlines({ yFor: yAt, left, right, top: hi, bottom: lo, unit }) +
    `<path d="${path}" fill="none" stroke="${colour}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    `${marks}${ticks}</svg>`;
}

// A vertical bar chart. `accent` picks one bar to paint in the rust colour,
// usually the latest year.
export function drawBars({ labels, values, colour = TEAL, accent = -1, unit = '', height = 220, label = '' }) {
  const w = 640, h = height, left = 48, right = w - 14, topPad = 14, botPad = 30;
  const hi = axisTop(values);
  const slot = (right - left) / labels.length;
  const barW = Math.min(46, slot * 0.62);
  const yAt = (v) => topPad + ((hi - v) / hi) * (h - topPad - botPad);
  const bars = values.map((v, i) => {
    const bx = left + i * slot + (slot - barW) / 2;
    const fill = i === accent ? RUST : colour;
    return `<rect x="${bx.toFixed(1)}" y="${yAt(v).toFixed(1)}" width="${barW.toFixed(1)}" height="${(h - botPad - yAt(v)).toFixed(1)}" rx="3" fill="${fill}"><title>${escText(labels[i])}: ${pretty(v)}${unit}</title></rect>` +
      `<text x="${(bx + barW / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${INK_SOFT}">${escText(labels[i])}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${escText(label)} bar chart" class="figure">` +
    gridlines({ yFor: yAt, left, right, top: hi, bottom: 0, unit }) +
    `${bars}</svg>`;
}

// A ring chart: each slice is a dashed stroke on a circle, its dash length the
// slice's share of the circumference, offset by where the slices before it ended.
// The middle carries a total; the legend sits beside the ring.
export function drawRing({ slices, middle, middleNote }) {
  const size = 220, r = 84, cx = 110, cy = 110;
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const circ = 2 * Math.PI * r;
  let walked = circ * 0.25; // begin at twelve o'clock
  const arcs = slices.map((s) => {
    const len = (s.value / total) * circ;
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.colour}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-walked).toFixed(1)}"/>`;
    walked += len;
    return el;
  }).join('');
  const key = slices.map((s) =>
    `<li><span class="dot" style="background:${s.colour}"></span><strong>${escText(s.name)}</strong> — ${s.value}%<br><span class="dim">${escText(s.about || '')}</span></li>`).join('');
  return `<div class="ring-side"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Share ring chart" class="ring-figure">` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eef2f3" stroke-width="34"/>${arcs}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="#082e38">${escText(middle)}</text>` +
    `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="${INK_SOFT}">${escText(middleNote)}</text></svg>` +
    `<ul class="key">${key}</ul></div>`;
}

// A population pyramid: men stretch left from the centre, women right, one
// row per age band, with the band label in the middle.
export function drawPyramid({ bands }) {
  const w = 640, rowH = 30, topPad = 26;
  const h = topPad + bands.length * rowH + 8;
  const biggest = Math.max(...bands.flatMap((b) => [b.men, b.women]));
  const half = (w - 90) / 2;
  const centre = w / 2;
  const rows = bands.map((b, i) => {
    const y = topPad + i * rowH;
    const mw = (b.men / biggest) * half;
    const fw = (b.women / biggest) * half;
    return `<text x="${centre}" y="${y + 15}" text-anchor="middle" font-size="11" fill="#33424a" font-weight="600">${escText(b.band)}</text>` +
      `<rect x="${(centre - 46 - mw).toFixed(1)}" y="${y + 2}" width="${mw.toFixed(1)}" height="20" rx="3" fill="${TEAL}"><title>Men ${escText(b.band)}: ${b.men}%</title></rect>` +
      `<text x="${(centre - 52).toFixed(1)}" y="${y + 16}" text-anchor="end" font-size="11" font-weight="600" fill="#ffffff">${b.men}%</text>` +
      `<rect x="${(centre + 46).toFixed(1)}" y="${y + 2}" width="${fw.toFixed(1)}" height="20" rx="3" fill="${RUST}"><title>Women ${escText(b.band)}: ${b.women}%</title></rect>` +
      `<text x="${(centre + 52).toFixed(1)}" y="${y + 16}" font-size="11" font-weight="600" fill="#ffffff">${b.women}%</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Population pyramid 2025" class="figure">` +
    `<line x1="${centre}" y1="${topPad - 6}" x2="${centre}" y2="${h - 4}" stroke="${GRID}" stroke-width="1"/>` +
    `<text x="${(centre - 46 - half / 2).toFixed(1)}" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="${TEAL}">Men</text>` +
    `<text x="${(centre + 46 + half / 2).toFixed(1)}" y="14" text-anchor="middle" font-size="12" font-weight="700" fill="#a84a0c">Women</text>` +
    `${rows}</svg>`;
}
