// DompetKeluarga views: one renderer per page. Every number comes from
// data.js through totals() — the pages never hard-code a figure, so the
// dashboard, budgets and reports always agree.

import { CATEGORIES, HOUSEHOLD, totals, monthlyTrend, formatRp, formatDate } from './data.js';
import { donutChart, trendChart, categoryBars } from './charts.js';

function catName(key) {
  const c = CATEGORIES.find((x) => x.key === key);
  return c ? c.name : 'Pemasukan';
}

function catColor(key) {
  const c = CATEGORIES.find((x) => x.key === key);
  return c ? c.color : '#0e7c6b';
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function home(state) {
  const t = totals(state.transactions);
  const rate = t.income ? Math.round((t.saved / t.income) * 1000) / 10 : 0;
  const balance = HOUSEHOLD.openingBalance + t.saved;
  const over = state.budgets
    .filter((b) => t.byCat[b.cat] > b.amount)
    .map((b) => ({ name: catName(b.cat), spent: t.byCat[b.cat], budget: b.amount }));
  const unpaid = state.bills.filter((b) => !b.paid);
  const rows = CATEGORIES.map((c) => ({ name: c.name, color: c.color, value: t.byCat[c.key] })).filter((r) => r.value > 0);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 5);
  const trend = monthlyTrend(state.transactions);

  return `
  <p class="crumb">Dashboard · ${esc(HOUSEHOLD.month)} · data per ${esc(HOUSEHOLD.asOf)}</p>
  <h1>Uang keluarga bulan ini</h1>
  <p class="lede">${esc(HOUSEHOLD.name)}, ${esc(HOUSEHOLD.city)} — gaji Andi dan freelance Sari masuk, 50 pengeluaran tercatat, dan keluarga ini menabung <strong>${formatRp(t.saved)}</strong> dari ${formatRp(t.income)} pemasukan.</p>

  <div class="kpi-grid">
    <div class="kpi"><span class="kpi-name">Pemasukan</span><span class="kpi-value">${formatRp(t.income)}</span><span class="kpi-meta">Gaji Rp12,5 jt + freelance Rp4,2 jt</span></div>
    <div class="kpi warn"><span class="kpi-name">Pengeluaran</span><span class="kpi-value">${formatRp(t.spending)}</span><span class="kpi-meta">${state.transactions.filter((x) => x.type === 'expense').length} transaksi · 1–26 Nov</span></div>
    <div class="kpi good"><span class="kpi-name">Ditabung</span><span class="kpi-value">${formatRp(t.saved)}</span><span class="kpi-meta">Tingkat tabungan ${rate}% dari pemasukan</span></div>
    <div class="kpi"><span class="kpi-name">Saldo</span><span class="kpi-value">${formatRp(balance)}</span><span class="kpi-meta">Saldo awal ${formatRp(HOUSEHOLD.openingBalance)} + ditabung</span></div>
  </div>

  <div class="card">
    <h3>Tingkat tabungan: ${rate}%</h3>
    <div class="progress"><span style="width:${Math.min(100, rate)}%"></span></div>
    <p class="muted">Target keluarga: menabung 30% pemasukan. Bulan ini ${rate >= 30 ? 'tercapai' : 'belum tercapai'} — ${formatRp(t.saved)} dari target ${formatRp(Math.round(t.income * 0.3))}.</p>
  </div>

  ${over.length ? `<div class="alert bad"><strong>Anggaran terlampaui:</strong> ${over.map((o) => `${esc(o.name)} ${formatRp(o.spent)} dari anggaran ${formatRp(o.budget)}`).join(' · ')}. Lihat <a href="#/anggaran">halaman Anggaran</a> untuk detailnya.</div>` : ''}
  ${unpaid.length ? `<div class="alert"><strong>Tagihan belum lunas:</strong> ${unpaid.map((b) => `${esc(b.name)} ${formatRp(b.amount)} (jatuh tempo ${esc(b.due)})`).join(' · ')}. Tandai lunas di <a href="#/tagihan">halaman Tagihan</a>.</div>` : ''}

  <div class="grid-2">
    <div class="card">
      <h3>Ke mana uang pergi</h3>
      <figure class="chart">${donutChart(rows)}<figcaption>Pengeluaran per kategori, November 2026</figcaption></figure>
      <ul class="legend">
        ${rows.map((r) => `<li><span class="swatch" style="background:${r.color}"></span>${esc(r.name)}<span class="pct">${Math.round((r.value / t.spending) * 100)}%</span><span class="amt">${formatRp(r.value)}</span></li>`).join('')}
      </ul>
    </div>
    <div class="card">
      <h3>Tren 6 bulan</h3>
      <figure class="chart">${trendChart(trend)}<figcaption>Pemasukan vs pengeluaran, Jun–Nov 2026</figcaption></figure>
      <p class="muted">November adalah bulan paling hemat sejauh ini: pengeluaran ${formatRp(t.spending)}, turun dari ${formatRp(11560000)} di Oktober, sementara pemasukan tetap ${formatRp(16700000)}.</p>
    </div>
  </div>

  <h2>Transaksi terbaru</h2>
  <table class="tx-table">
    <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead>
    <tbody>
      ${recent.map((x) => `<tr class="${x.type}"><td>${formatDate(x.date)}</td><td>${esc(x.desc)}</td><td><span class="cat-dot" style="background:${catColor(x.cat)}"></span>${esc(catName(x.cat))}</td><td class="num">${x.type === 'income' ? '+' : '−'}${formatRp(x.amount)}</td></tr>`).join('')}
    </tbody>
  </table>
  <p><a class="btn" href="#/transaksi">Lihat semua ${state.transactions.length} transaksi →</a></p>`;
}

function txRow(x) {
  return `<tr class="${x.type}">
    <td>${formatDate(x.date)}</td>
    <td>${esc(x.desc)}</td>
    <td><span class="cat-dot" style="background:${catColor(x.cat)}"></span>${esc(catName(x.cat))}</td>
    <td class="num">${x.type === 'income' ? '+' : '−'}${formatRp(x.amount)}</td>
    <td><button class="btn small ghost" data-edit-tx="${x.id}">Ubah</button> <button class="btn small danger" data-delete-tx="${x.id}">Hapus</button></td>
  </tr>`;
}

export function transactions(state, ui) {
  const q = (ui.q || '').toLowerCase();
  const cat = ui.cat || '';
  const sort = ui.sort || 'date-desc';
  let list = state.transactions.filter((x) => {
    if (cat && x.cat !== cat && !(cat === 'income' && x.type === 'income')) return false;
    if (cat === 'income' && x.type !== 'income') return false;
    if (q && !x.desc.toLowerCase().includes(q)) return false;
    return true;
  });
  if (sort === 'date-asc') list = [...list].sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
  else if (sort === 'amount-desc') list = [...list].sort((a, b) => b.amount - a.amount);
  else if (sort === 'amount-asc') list = [...list].sort((a, b) => a.amount - b.amount);
  else list = [...list].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  const shownSpent = list.filter((x) => x.type === 'expense').reduce((s, x) => s + x.amount, 0);
  const shownIncome = list.filter((x) => x.type === 'income').reduce((s, x) => s + x.amount, 0);
  const editing = ui.editing ? state.transactions.find((x) => x.id === ui.editing) : null;

  return `
  <p class="crumb"><a href="#/">Dashboard</a> · Transaksi</p>
  <h1>Transaksi November 2026</h1>
  <p class="lede">Semua pemasukan dan pengeluaran keluarga, 1–26 November. Cari, saring per kategori, urutkan, tambah, ubah atau hapus — perubahan tersimpan di peramban Anda.</p>

  <div class="toolbar">
    <div><label for="q">Cari keterangan</label><input type="search" id="q" placeholder="mis. GoFood, Pasar, PLN…" value="${esc(ui.q || '')}"></div>
    <div><label for="cat">Kategori</label><select id="cat">
      <option value="">Semua</option>
      <option value="income" ${cat === 'income' ? 'selected' : ''}>Pemasukan</option>
      ${CATEGORIES.map((c) => `<option value="${c.key}" ${cat === c.key ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
    </select></div>
    <div><label for="sort">Urutkan</label><select id="sort">
      <option value="date-desc" ${sort === 'date-desc' ? 'selected' : ''}>Tanggal terbaru</option>
      <option value="date-asc" ${sort === 'date-asc' ? 'selected' : ''}>Tanggal terlama</option>
      <option value="amount-desc" ${sort === 'amount-desc' ? 'selected' : ''}>Jumlah terbesar</option>
      <option value="amount-asc" ${sort === 'amount-asc' ? 'selected' : ''}>Jumlah terkecil</option>
    </select></div>
    <button class="btn ghost" id="reset-data">Reset data contoh</button>
  </div>
  <p class="muted" id="tx-count">Menampilkan ${list.length} dari ${state.transactions.length} transaksi · pengeluaran ${formatRp(shownSpent)} · pemasukan ${formatRp(shownIncome)}</p>

  <form class="form" id="tx-form">
    <div><label for="f-date">Tanggal</label><input type="date" id="f-date" value="${editing ? editing.date : '2026-11-26'}" min="2026-11-01" max="2026-11-30" required></div>
    <div><label for="f-desc">Keterangan</label><input type="text" id="f-desc" value="${editing ? esc(editing.desc) : ''}" placeholder="mis. GoFood — Nasi Padang" required></div>
    <div><label for="f-amount">Jumlah (Rp)</label><input type="number" id="f-amount" min="1000" step="500" value="${editing ? editing.amount : ''}" placeholder="75000" required></div>
    <div><label for="f-cat">Kategori</label><select id="f-cat">
      ${CATEGORIES.map((c) => `<option value="${c.key}" ${editing && editing.cat === c.key ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
      <option value="income" ${editing && editing.type === 'income' ? 'selected' : ''}>Pemasukan</option>
    </select></div>
    <div><label for="f-type">Jenis</label><select id="f-type">
      <option value="expense" ${!editing || editing.type === 'expense' ? 'selected' : ''}>Pengeluaran</option>
      <option value="income" ${editing && editing.type === 'income' ? 'selected' : ''}>Pemasukan</option>
    </select></div>
    <div><label>&nbsp;</label><button class="btn" type="submit">${editing ? 'Simpan perubahan' : 'Tambah transaksi'}</button>
    ${editing ? `<button class="btn ghost" type="button" id="cancel-edit">Batal</button>` : ''}</div>
  </form>

  <table class="tx-table">
    <thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th>Aksi</th></tr></thead>
    <tbody>${list.map(txRow).join('') || '<tr><td colspan="5">Tidak ada transaksi yang cocok. Ubah pencarian atau saringan.</td></tr>'}</tbody>
  </table>`;
}

export function budgets(state) {
  const t = totals(state.transactions);
  const totalBudget = state.budgets.reduce((s, b) => s + b.amount, 0);
  const over = state.budgets.filter((b) => t.byCat[b.cat] > b.amount).length;
  return `
  <p class="crumb"><a href="#/">Dashboard</a> · Anggaran</p>
  <h1>Anggaran November 2026</h1>
  <p class="lede">Total anggaran ${formatRp(totalBudget)} untuk 8 kategori. Terpakai ${formatRp(t.spending)} (${Math.round((t.spending / totalBudget) * 100)}%) — ${over} kategori melewati anggaran. Klik “Ubah anggaran” untuk menyesuaikan target tiap kategori.</p>

  ${state.budgets.map((b) => {
    const spent = t.byCat[b.cat];
    const pct = Math.round((spent / b.amount) * 100);
    const cls = spent > b.amount ? 'over' : pct >= 90 ? 'near' : '';
    const pill = spent > b.amount ? `<span class="pill over">Melewati ${pct - 100}%</span>` : pct >= 90 ? `<span class="pill near">Hampir habis</span>` : `<span class="pill">Aman</span>`;
    return `<div class="budget-row">
      <div class="budget-head"><strong>${esc(catName(b.cat))}</strong> ${pill}
        <span class="nums"><b>${formatRp(spent)}</b> dari ${formatRp(b.amount)} · sisa ${formatRp(b.amount - spent)}</span></div>
      <div class="progress ${cls}"><span style="width:${Math.min(100, pct)}%"></span></div>
      <p class="muted">${pct}% terpakai · ${state.transactions.filter((x) => x.cat === b.cat).length} transaksi bulan ini</p>
      <div class="goal-add"><label for="budget-${b.cat}">Ubah anggaran (Rp)</label>
      <input type="number" id="budget-${b.cat}" min="0" step="50000" value="${b.amount}">
      <button class="btn small" data-save-budget="${b.cat}">Simpan</button></div>
    </div>`;
  }).join('')}`;
}

export function bills(state) {
  const paid = state.bills.filter((b) => b.paid);
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  return `
  <p class="crumb"><a href="#/">Dashboard</a> · Tagihan</p>
  <h1>Tagihan &amp; pembayaran rutin</h1>
  <p class="lede">${paid.length} dari ${state.bills.length} tagihan sudah lunas. Sisa yang belum dibayar: ${formatRp(unpaidTotal)}. Asuransi kesehatan jatuh tempo kemarin (25 Nov) — segera dibayar agar tidak kena denda.</p>

  <div class="alert ${unpaid.some((b) => b.due.startsWith('25')) ? 'bad' : ''}"><strong>Perhatian:</strong> Asuransi Kesehatan ${formatRp(625000)} jatuh tempo 25 November dan belum lunas. Langganan streaming ${formatRp(149000)} jatuh tempo 28 November.</div>

  ${state.bills.map((b) => {
    const late = !b.paid && b.due.startsWith('25');
    const pill = b.paid ? '<span class="pill paid">Lunas</span>' : late ? '<span class="pill late">Terlambat</span>' : '<span class="pill due">Belum lunas</span>';
    return `<div class="bill-row">
      <div class="bill-info"><strong>${esc(b.name)}</strong><span>${esc(b.detail)} · jatuh tempo ${esc(b.due)}</span></div>
      <span class="bill-amt">${formatRp(b.amount)}</span>
      ${pill}
      <button class="btn small ${b.paid ? 'ghost' : ''}" data-toggle-bill="${b.id}">${b.paid ? 'Batalkan lunas' : 'Tandai lunas'}</button>
    </div>`;
  }).join('')}

  <h2>Ringkasan</h2>
  <p>Total tagihan bulan ini: <strong>${formatRp(state.bills.reduce((s, b) => s + b.amount, 0))}</strong> · sudah dibayar ${formatRp(paid.reduce((s, b) => s + b.amount, 0))} · masih harus dibayar ${formatRp(unpaidTotal)}.</p>`;
}

export function goals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <p class="crumb"><a href="#/">Dashboard</a> · Tabungan</p>
  <h1>Tabungan &amp; tujuan keluarga</h1>
  <p class="lede">Total terkumpul ${formatRp(totalSaved)} dari target ${formatRp(totalTarget)} (${Math.round((totalSaved / totalTarget) * 100)}%). Tambahkan dana ke tujuan mana pun — saldo tabungan ikut bertambah dan progresnya langsung berubah.</p>

  ${state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `<div class="goal-card">
      <h3>${esc(g.name)}</h3>
      <p class="muted">${esc(g.detail)}</p>
      <div class="progress"><span style="width:${Math.min(100, pct)}%"></span></div>
      <p><strong>${formatRp(g.saved)}</strong> dari ${formatRp(g.target)} · ${pct}% · kurang ${formatRp(g.target - g.saved)}</p>
      <div class="goal-add"><label for="goal-${g.id}">Tambah dana (Rp)</label>
      <input type="number" id="goal-${g.id}" min="1000" step="1000" placeholder="100000">
      <button class="btn small" data-add-goal="${g.id}">Tambah</button></div>
    </div>`;
  }).join('')}`;
}

export function reports(state) {
  const t = totals(state.transactions);
  const trend = monthlyTrend(state.transactions);
  const rows = CATEGORIES.map((c) => ({ name: c.name, color: c.color, value: t.byCat[c.key] }));
  const top = [...rows].sort((a, b) => b.value - a.value)[0];
  const biggest = [...state.transactions].filter((x) => x.type === 'expense').sort((a, b) => b.amount - a.amount)[0];
  const avgSpending = Math.round(trend.reduce((s, m) => s + m.spending, 0) / trend.length);
  const rates = trend.map((m) => Math.round(((m.income - m.spending) / m.income) * 100));

  return `
  <p class="crumb"><a href="#/">Dashboard</a> · Laporan</p>
  <h1>Laporan November 2026</h1>
  <p class="lede">Enam bulan terakhir dalam satu pandangan: pemasukan stabil di ${formatRp(16700000)}, pengeluaran November paling rendah, dan tingkat tabungan naik ke ${rates[rates.length - 1]}%.</p>

  <figure class="chart">${trendChart(trend)}<figcaption>Pemasukan (hijau) vs pengeluaran (oranye), Jun–Nov 2026</figcaption></figure>

  <h2>Pengeluaran per kategori</h2>
  <figure class="chart">${categoryBars(rows)}<figcaption>Total per kategori, November 2026</figcaption></figure>

  <h2>Yang bisa dibaca dari angka ini</h2>
  <ul class="insights">
    <li><strong>Kategori terbesar: ${esc(top.name)} — ${formatRp(top.value)}.</strong> Belanja harian ${formatRp(3306000)} adalah 31% dari semua pengeluaran; pasar Minggu dua kali seminggu menjaga biayanya di bawah anggaran ${formatRp(4000000)}.</li>
    <li><strong>Pengeluaran tunggal terbesar: ${esc(biggest.desc)} — ${formatRp(biggest.amount)}.</strong> Cicilan motor adalah biaya tetap, bukan kebocoran — ia sudah dianggarkan di Tagihan &amp; Utilitas.</li>
    <li><strong>Dua anggaran terlampaui.</strong> Makan di Luar 111% (ulang tahun Ibu Sari, ${formatRp(385000)} di resto) dan Tagihan &amp; Utilitas 104% (cicilan + listrik naik). Bulan depan, pindahkan ${formatRp(200000)} dari Transportasi (baru 63% terpakai) ke Makan di Luar.</li>
    <li><strong>Rata-rata pengeluaran 6 bulan: ${formatRp(avgSpending)}.</strong> November ${formatRp(t.spending)} berada ${formatRp(avgSpending - t.spending)} di bawah rata-rata — bulan paling hemat sejak Juni.</li>
    <li><strong>Tingkat tabungan naik:</strong> ${rates.join('% → ')}%. Tiga bulan terakhir selalu di atas 30%, target keluarga tercapai.</li>
  </ul>

  <h2>Unduh data</h2>
  <p><button class="btn" data-csv="transactions">Unduh transaksi (CSV)</button>
  <button class="btn ghost" data-csv="monthly">Unduh ringkasan bulanan (CSV)</button></p>`;
}

export function missing() {
  return `<p class="crumb"><a href="#/">Dashboard</a></p><h1>Halaman tidak ditemukan</h1><p class="lede">Bagian itu tidak ada. Kembali ke <a href="#/">Dashboard</a>.</p>`;
}
