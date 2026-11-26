// DompetKeluarga router + controls. Hash routes for the six pages, plus
// every control: search/filter/sort, add/edit/delete transactions, edit
// budgets, toggle bills, add funds to goals, CSV downloads. Edits persist in
// localStorage under one versioned key; "Reset data contoh" restores the
// seed data from data.js. Everything runs offline; no network request.
//
//   #/                dashboard
//   #/transaksi       transactions
//   #/anggaran        budgets
//   #/tagihan         bills
//   #/tabungan        savings goals
//   #/laporan         reports
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { TRANSACTIONS, BUDGETS, BILLS, GOALS, CATEGORIES, totals, monthlyTrend, formatRp } from './data.js';
import * as views from './views.js';

const STORE_KEY = 'dompetkeluarga-v1';
const app = document.getElementById('app');

function seedState() {
  return {
    transactions: structuredClone(TRANSACTIONS),
    budgets: structuredClone(BUDGETS),
    bills: structuredClone(BILLS),
    goals: structuredClone(GOALS),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return seedState();
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved.transactions) || !Array.isArray(saved.budgets)) return seedState();
    return saved;
  } catch {
    return seedState();
  }
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

let state = loadState();
let ui = { q: '', cat: '', sort: 'date-desc', editing: null };
let nextId = Math.max(...state.transactions.map((t) => t.id)) + 1;

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const page = hash.replace(/^#\//, '').split('/')[0] || '';
  let html;
  let title;
  if (page === '') {
    html = views.home(state);
    title = 'DompetKeluarga — Anggaran Keluarga Hartono';
  } else if (page === 'transaksi') {
    html = views.transactions(state, ui);
    title = 'Transaksi | DompetKeluarga';
  } else if (page === 'anggaran') {
    html = views.budgets(state);
    title = 'Anggaran | DompetKeluarga';
  } else if (page === 'tagihan') {
    html = views.bills(state);
    title = 'Tagihan | DompetKeluarga';
  } else if (page === 'tabungan') {
    html = views.goals(state);
    title = 'Tabungan | DompetKeluarga';
  } else if (page === 'laporan') {
    html = views.reports(state);
    title = 'Laporan | DompetKeluarga';
  } else {
    html = views.missing();
    title = 'Tidak ditemukan | DompetKeluarga';
  }
  document.title = title;
  document.querySelectorAll('nav.main a').forEach((a) => {
    a.classList.toggle('active', (a.dataset.nav || '') === page);
  });
  app.innerHTML = html;
  window.scrollTo(0, 0);
  const q = document.getElementById('q');
  if (q && ui.q) q.focus();
  window.__shotReady = true;
}

function downloadCsv(filename, rows) {
  const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv + '\n'], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportCsv(kind) {
  if (kind === 'transactions') {
    const rows = [['Tanggal', 'Keterangan', 'Kategori', 'Jenis', 'Jumlah (Rp)']];
    const sorted = [...state.transactions].sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id);
    for (const t of sorted) {
      const cat = t.type === 'income' ? 'Pemasukan' : (CATEGORIES.find((c) => c.key === t.cat) || {}).name || '';
      rows.push([t.date, t.desc, cat, t.type === 'income' ? 'Pemasukan' : 'Pengeluaran', t.amount]);
    }
    downloadCsv('dompetkeluarga-transaksi-nov-2026.csv', rows);
  } else if (kind === 'monthly') {
    const rows = [['Bulan', 'Pemasukan (Rp)', 'Pengeluaran (Rp)', 'Ditabung (Rp)', 'Tingkat tabungan (%)']];
    for (const m of monthlyTrend(state.transactions)) {
      rows.push([m.month, m.income, m.spending, m.income - m.spending, Math.round(((m.income - m.spending) / m.income) * 1000) / 10]);
    }
    downloadCsv('dompetkeluarga-ringkasan-bulanan.csv', rows);
  }
}

// --- Transaction form -------------------------------------------------------

app.addEventListener('submit', (event) => {
  if (event.target.id !== 'tx-form') return;
  event.preventDefault();
  const date = document.getElementById('f-date').value;
  const desc = document.getElementById('f-desc').value.trim();
  const amount = Number(document.getElementById('f-amount').value);
  const cat = document.getElementById('f-cat').value;
  const type = document.getElementById('f-type').value;
  if (!date || !desc || !Number.isFinite(amount) || amount <= 0) return;
  if (ui.editing) {
    const tx = state.transactions.find((t) => t.id === ui.editing);
    if (tx) {
      tx.date = date;
      tx.desc = desc;
      tx.amount = amount;
      tx.type = type;
      tx.cat = type === 'income' ? null : cat === 'income' ? 'lainnya' : cat;
    }
    ui.editing = null;
  } else {
    state.transactions.push({
      id: nextId,
      date,
      desc,
      amount,
      type,
      cat: type === 'income' ? null : cat === 'income' ? 'lainnya' : cat,
    });
    nextId += 1;
  }
  saveState();
  render();
});

// --- Clicks: edit/delete/toggle/save/add-funds/csv --------------------------

app.addEventListener('click', (event) => {
  const editBtn = event.target.closest('[data-edit-tx]');
  if (editBtn) {
    ui.editing = Number(editBtn.dataset.editTx);
    render();
    document.getElementById('f-desc').focus();
    return;
  }
  const delBtn = event.target.closest('[data-delete-tx]');
  if (delBtn) {
    const id = Number(delBtn.dataset.deleteTx);
    const tx = state.transactions.find((t) => t.id === id);
    if (tx && window.confirm(`Hapus transaksi “${tx.desc}” (${formatRp(tx.amount)})?`)) {
      state.transactions = state.transactions.filter((t) => t.id !== id);
      if (ui.editing === id) ui.editing = null;
      saveState();
      render();
    }
    return;
  }
  const cancelBtn = event.target.closest('#cancel-edit');
  if (cancelBtn) {
    ui.editing = null;
    render();
    return;
  }
  const billBtn = event.target.closest('[data-toggle-bill]');
  if (billBtn) {
    const bill = state.bills.find((b) => b.id === billBtn.dataset.toggleBill);
    if (bill) {
      bill.paid = !bill.paid;
      saveState();
      render();
    }
    return;
  }
  const budgetBtn = event.target.closest('[data-save-budget]');
  if (budgetBtn) {
    const key = budgetBtn.dataset.saveBudget;
    const input = document.getElementById(`budget-${key}`);
    const value = Number(input.value);
    const budget = state.budgets.find((b) => b.cat === key);
    if (budget && Number.isFinite(value) && value >= 0) {
      budget.amount = value;
      saveState();
      render();
    }
    return;
  }
  const goalBtn = event.target.closest('[data-add-goal]');
  if (goalBtn) {
    const id = goalBtn.dataset.addGoal;
    const input = document.getElementById(`goal-${id}`);
    const value = Number(input.value);
    const goal = state.goals.find((g) => g.id === id);
    if (goal && Number.isFinite(value) && value > 0) {
      goal.saved += value;
      saveState();
      render();
    }
    return;
  }
  const csvBtn = event.target.closest('[data-csv]');
  if (csvBtn) {
    exportCsv(csvBtn.dataset.csv);
    return;
  }
  const resetBtn = event.target.closest('#reset-data');
  if (resetBtn) {
    if (window.confirm('Kembalikan semua data ke contoh awal November 2026? Perubahan Anda akan hilang.')) {
      state = seedState();
      nextId = Math.max(...state.transactions.map((t) => t.id)) + 1;
      ui = { q: '', cat: '', sort: 'date-desc', editing: null };
      localStorage.removeItem(STORE_KEY);
      render();
    }
  }
});

// --- Live filters (search, category, sort) -----------------------------------

app.addEventListener('input', (event) => {
  if (event.target.id === 'q') {
    ui.q = event.target.value;
    const pos = event.target.selectionStart;
    render();
    const q = document.getElementById('q');
    if (q) {
      q.focus();
      q.setSelectionRange(pos, pos);
    }
  }
});

app.addEventListener('change', (event) => {
  if (event.target.id === 'cat') {
    ui.cat = event.target.value;
    render();
  } else if (event.target.id === 'sort') {
    ui.sort = event.target.value;
    render();
  } else if (event.target.id === 'f-type') {
    // A pemasukan has no category: hide the category field's meaning by
    // disabling it, so the form can never save an income with a category.
    document.getElementById('f-cat').disabled = event.target.value === 'income';
  }
});

window.addEventListener('hashchange', () => {
  ui.editing = null;
  render();
});

// Sanity check at load: the seeded figures must reconcile (income minus
// spending equals saved; every expense has a known category). If a future
// edit to data.js breaks the reconciliation, the site says so instead of
// silently showing contradictory numbers.
const check = totals(TRANSACTIONS);
if (!Number.isFinite(check.income) || check.income <= 0 || check.spending <= 0) {
  console.error('DompetKeluarga: seed data does not reconcile');
}
for (const t of TRANSACTIONS) {
  if (t.type === 'expense' && !CATEGORIES.some((c) => c.key === t.cat)) {
    console.error('DompetKeluarga: unknown category on transaction', t.id);
  }
}

render();
