// DompetKeluarga charts: hand-rolled SVG, no library, no network.
// Donut for the category split, grouped bars for the monthly income vs
// spending trend, horizontal bars for category totals. Every chart is one
// <svg> with a viewBox, so it scales from desktop to phone.

const NS = 'http://www.w3.org/2000/svg';
const GRID = '#dde5e2';
const AXIS = '#5b6b66';

function el(name, attrs, text) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text;
  return node;
}

function fmtShort(n) {
  if (n >= 1000000) return 'Rp' + (Math.round(n / 100000) / 10).toLocaleString('id-ID') + ' jt';
  if (n >= 1000) return 'Rp' + Math.round(n / 1000) + ' rb';
  return 'Rp' + n;
}

// Donut: one slice per category, centre shows the month's total spending.
export function donutChart(rows) {
  const width = 300;
  const height = 300;
  const cx = 150;
  const cy = 150;
  const r = 118;
  const inner = 74;
  const total = rows.reduce((s, row) => s + row.value, 0) || 1;
  const svg = el('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Pengeluaran per kategori', class: 'chart-svg donut' });
  let angle = -Math.PI / 2;
  for (const row of rows) {
    if (row.value <= 0) continue;
    const frac = row.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const ix0 = cx + inner * Math.cos(a0);
    const iy0 = cy + inner * Math.sin(a0);
    const ix1 = cx + inner * Math.cos(a1);
    const iy1 = cy + inner * Math.sin(a1);
    const d = `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix0.toFixed(1)} ${iy0.toFixed(1)} Z`;
    svg.appendChild(el('path', { d, fill: row.color, stroke: '#fff', 'stroke-width': 2 }));
  }
  svg.appendChild(el('text', { x: cx, y: cy - 8, 'text-anchor': 'middle', class: 'donut-total' }, fmtShort(total)));
  svg.appendChild(el('text', { x: cx, y: cy + 16, 'text-anchor': 'middle', class: 'donut-label' }, 'pengeluaran'));
  svg.appendChild(el('text', { x: cx, y: cy + 34, 'text-anchor': 'middle', class: 'donut-label' }, 'Nov 2026'));
  return svg.outerHTML;
}

// Grouped bars: income (teal) vs spending (amber) per month, with the
// savings of each month printed above the income bar.
export function trendChart(months) {
  const width = 720;
  const height = 320;
  const left = 62;
  const right = 14;
  const top = 34;
  const bottom = 32;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const max = Math.max(...months.map((m) => m.income)) * 1.12;
  const y = (v) => top + plotH - (v / max) * plotH;
  const svg = el('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Pemasukan vs pengeluaran per bulan', class: 'chart-svg' });
  for (let t = 0; t <= 4; t += 1) {
    const v = (max / 4) * t;
    svg.appendChild(el('line', { x1: left, x2: width - right, y1: y(v), y2: y(v), stroke: GRID, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: left - 8, y: y(v) + 4, 'text-anchor': 'end', class: 'tick' }, fmtShort(v)));
  }
  const slot = plotW / months.length;
  const barW = Math.min(34, slot * 0.32);
  months.forEach((m, i) => {
    const cx = left + slot * (i + 0.5);
    svg.appendChild(el('rect', { x: cx - barW - 3, y: y(m.income), width: barW, height: y(0) - y(m.income), fill: '#0e7c6b', rx: 3 }));
    svg.appendChild(el('rect', { x: cx + 3, y: y(m.spending), width: barW, height: y(0) - y(m.spending), fill: '#d97706', rx: 3 }));
    svg.appendChild(el('text', { x: cx, y: y(m.income) - 8, 'text-anchor': 'middle', class: 'val' }, fmtShort(m.income - m.spending)));
    svg.appendChild(el('text', { x: cx, y: height - 10, 'text-anchor': 'middle', class: 'tick' }, m.month));
  });
  svg.appendChild(el('text', { x: left, y: 16, class: 'tick unit' }, 'Angka di atas batang = ditabung bulan itu'));
  return svg.outerHTML;
}

// Horizontal bars: category totals, longest first, value at the end.
export function categoryBars(rows) {
  const sorted = [...rows].sort((a, b) => b.value - a.value);
  const width = 720;
  const rowH = 36;
  const height = sorted.length * rowH + 12;
  const max = Math.max(...sorted.map((r) => r.value));
  const svg = el('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': 'Total per kategori', class: 'chart-svg' });
  sorted.forEach((r, i) => {
    const cy = 8 + i * rowH;
    const barW = ((r.value / max) * (width - 300)).toFixed(1);
    svg.appendChild(el('text', { x: 0, y: cy + 15, class: 'rank-name' }, r.name));
    svg.appendChild(el('rect', { x: 150, y: cy, width: barW, height: 22, fill: r.color, rx: 3 }));
    svg.appendChild(el('text', { x: 158 + Number(barW), y: cy + 16, class: 'val' }, fmtShort(r.value)));
  });
  return svg.outerHTML;
}
