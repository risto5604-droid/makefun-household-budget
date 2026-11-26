// DompetKeluarga — data for the fictional Hartono household, Jakarta Timur.
// November 2026. Every figure the site shows is computed from TRANSACTIONS
// below (income, spending per category, savings, balance), so the dashboard,
// budgets, bills and reports can never disagree with each other. Amounts are
// in rupiah. This is a demo household: names, places and figures are invented
// for the site, not a real family's accounts.

export const HOUSEHOLD = {
  name: 'Keluarga Hartono',
  city: 'Jakarta Timur',
  members: [
    { name: 'Andi Hartono', role: 'Ayah · staf IT, PT Nusantara Digital' },
    { name: 'Sari Hartono', role: 'Ibu · desainer freelance' },
    { name: 'Nara Hartono', role: 'Anak · 9 tahun, kelas 3 SD' },
  ],
  month: 'November 2026',
  asOf: '26 November 2026',
  openingBalance: 8450000, // saldo awal 1 November 2026
};

export const CATEGORIES = [
  { key: 'belanja', name: 'Belanja Harian', color: '#0e7c6b' },
  { key: 'makan', name: 'Makan di Luar', color: '#d97706' },
  { key: 'transport', name: 'Transportasi', color: '#2563eb' },
  { key: 'tagihan', name: 'Tagihan & Utilitas', color: '#7c3aed' },
  { key: 'pendidikan', name: 'Pendidikan', color: '#0891b2' },
  { key: 'kesehatan', name: 'Kesehatan', color: '#dc2626' },
  { key: 'hiburan', name: 'Hiburan', color: '#db2777' },
  { key: 'lainnya', name: 'Lainnya', color: '#64748b' },
];

export const BUDGETS = [
  { cat: 'belanja', amount: 4000000 },
  { cat: 'makan', amount: 1100000 },
  { cat: 'transport', amount: 1500000 },
  { cat: 'tagihan', amount: 2200000 },
  { cat: 'pendidikan', amount: 1500000 },
  { cat: 'kesehatan', amount: 800000 },
  { cat: 'hiburan', amount: 600000 },
  { cat: 'lainnya', amount: 500000 },
];

// Monthly summary, June–October 2026. November is not listed here: its
// figures are computed live from TRANSACTIONS, so the trend chart always
// matches the dashboard.
export const MONTHS = [
  { month: 'Jun 2026', income: 15800000, spending: 11240000 },
  { month: 'Jul 2026', income: 16100000, spending: 11875000 },
  { month: 'Agu 2026', income: 16350000, spending: 10940000 },
  { month: 'Sep 2026', income: 16700000, spending: 12130000 },
  { month: 'Okt 2026', income: 16700000, spending: 11560000 },
];

export const BILLS = [
  { id: 'listrik', name: 'Listrik PLN', detail: 'Token & tagihan bulanan', amount: 487500, due: '20 Nov 2026', paid: true },
  { id: 'pdam', name: 'PDAM — Air Bersih', detail: 'Tagihan air bulanan', amount: 212000, due: '15 Nov 2026', paid: true },
  { id: 'internet', name: 'Internet IndiHome', detail: 'Paket 50 Mbps', amount: 385000, due: '10 Nov 2026', paid: true },
  { id: 'iuran', name: 'Iuran RT & Kebersihan', detail: 'RT 04 / RW 09', amount: 50000, due: '5 Nov 2026', paid: true },
  { id: 'spp', name: 'SPP Sekolah Nara', detail: 'SDN 05, kelas 3', amount: 850000, due: '5 Nov 2026', paid: true },
  { id: 'cicilan', name: 'Cicilan Motor — Honda Beat', detail: 'Angsuran ke-14 dari 35', amount: 1150000, due: '12 Nov 2026', paid: true },
  { id: 'asuransi', name: 'Asuransi Kesehatan', detail: 'Premi keluarga, BPJS tambahan', amount: 625000, due: '25 Nov 2026', paid: false },
  { id: 'streaming', name: 'Langganan Streaming', detail: 'Vidio & Spotify Family', amount: 149000, due: '28 Nov 2026', paid: false },
];

export const GOALS = [
  { id: 'darurat', name: 'Dana Darurat', detail: '6 bulan pengeluaran, di deposito', target: 30000000, saved: 18450000 },
  { id: 'liburan', name: 'Liburan ke Yogyakarta', detail: 'Libur sekolah Desember, 4 hari', target: 8000000, saved: 5200000 },
  { id: 'motor', name: 'DP Motor Baru', detail: 'Ganti Beat 2019 dengan yang baru', target: 12000000, saved: 3750000 },
  { id: 'sekolah', name: 'Pendidikan Nara', detail: 'Tabungan pendidikan jangka panjang', target: 50000000, saved: 22000000 },
];

// 52 transactions, 1–26 November 2026: 2 income, 50 spending. The two bill
// payments that are still unpaid (asuransi, streaming 28 Nov) are not here;
// every paid bill above appears once as a transaction with the same amount.
export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', desc: 'Bensin Pertamina — motor', cat: 'transport', amount: 150000, type: 'expense' },
  { id: 2, date: '2026-11-01', desc: 'Pasar Minggu — sayur, buah & tempe', cat: 'belanja', amount: 185000, type: 'expense' },
  { id: 3, date: '2026-11-01', desc: 'Langganan streaming — Vidio & Spotify', cat: 'hiburan', amount: 149000, type: 'expense' },
  { id: 4, date: '2026-11-02', desc: 'GoFood — Nasi Padang Sederhana', cat: 'makan', amount: 78000, type: 'expense' },
  { id: 5, date: '2026-11-03', desc: 'Indomaret — kebutuhan dapur', cat: 'belanja', amount: 142500, type: 'expense' },
  { id: 6, date: '2026-11-04', desc: 'GoRide — Andi ke kantor', cat: 'transport', amount: 28000, type: 'expense' },
  { id: 7, date: '2026-11-05', desc: 'Super Indo — belanja mingguan', cat: 'belanja', amount: 486000, type: 'expense' },
  { id: 8, date: '2026-11-05', desc: 'Iuran RT & kebersihan', cat: 'tagihan', amount: 50000, type: 'expense' },
  { id: 9, date: '2026-11-05', desc: 'SPP sekolah — Nara, kelas 3 SD', cat: 'pendidikan', amount: 850000, type: 'expense' },
  { id: 10, date: '2026-11-06', desc: 'Apotek — vitamin & suplemen', cat: 'kesehatan', amount: 125000, type: 'expense' },
  { id: 11, date: '2026-11-06', desc: 'Bensin Pertamina — motor', cat: 'transport', amount: 150000, type: 'expense' },
  { id: 12, date: '2026-11-07', desc: 'Warteg Bahari — makan siang keluarga', cat: 'makan', amount: 96000, type: 'expense' },
  { id: 13, date: '2026-11-07', desc: 'Laundry kiloan', cat: 'lainnya', amount: 95000, type: 'expense' },
  { id: 14, date: '2026-11-08', desc: 'Pasar Minggu — ikan & ayam', cat: 'belanja', amount: 245000, type: 'expense' },
  { id: 15, date: '2026-11-08', desc: 'Parkir — Mall Kelapa Gading', cat: 'transport', amount: 25000, type: 'expense' },
  { id: 16, date: '2026-11-08', desc: 'Buku & alat tulis Nara', cat: 'pendidikan', amount: 185000, type: 'expense' },
  { id: 17, date: '2026-11-09', desc: 'GoFood — Ayam Geprek Bensu', cat: 'makan', amount: 64500, type: 'expense' },
  { id: 18, date: '2026-11-10', desc: 'Indomaret — susu, telur & roti', cat: 'belanja', amount: 98000, type: 'expense' },
  { id: 19, date: '2026-11-10', desc: 'Internet IndiHome — 50 Mbps', cat: 'tagihan', amount: 385000, type: 'expense' },
  { id: 20, date: '2026-11-11', desc: 'GoRide — Sari ke klien', cat: 'transport', amount: 32000, type: 'expense' },
  { id: 21, date: '2026-11-12', desc: 'Super Indo — belanja mingguan', cat: 'belanja', amount: 512000, type: 'expense' },
  { id: 22, date: '2026-11-12', desc: 'Cicilan motor — Honda Beat', cat: 'tagihan', amount: 1150000, type: 'expense' },
  { id: 23, date: '2026-11-13', desc: 'Bensin Pertamina — motor', cat: 'transport', amount: 150000, type: 'expense' },
  { id: 24, date: '2026-11-13', desc: 'Potong rambut — Andi & Nara', cat: 'lainnya', amount: 60000, type: 'expense' },
  { id: 25, date: '2026-11-14', desc: 'Bakso Pak Kumis — makan malam', cat: 'makan', amount: 85000, type: 'expense' },
  { id: 26, date: '2026-11-15', desc: 'Pasar Minggu — sayur & buah', cat: 'belanja', amount: 167000, type: 'expense' },
  { id: 27, date: '2026-11-15', desc: 'Tol JORR — ke rumah mertua', cat: 'transport', amount: 45000, type: 'expense' },
  { id: 28, date: '2026-11-15', desc: 'PDAM — air bersih', cat: 'tagihan', amount: 212000, type: 'expense' },
  { id: 29, date: '2026-11-15', desc: 'Les Matematika Nara', cat: 'pendidikan', amount: 400000, type: 'expense' },
  { id: 30, date: '2026-11-16', desc: 'GoFood — Soto Betawi H. Ma’ruf', cat: 'makan', amount: 72000, type: 'expense' },
  { id: 31, date: '2026-11-16', desc: 'Bioskop — nonton keluarga', cat: 'hiburan', amount: 120000, type: 'expense' },
  { id: 32, date: '2026-11-17', desc: 'Alfamart — kebutuhan rumah tangga', cat: 'belanja', amount: 121500, type: 'expense' },
  { id: 33, date: '2026-11-18', desc: 'GoRide — Andi ke kantor', cat: 'transport', amount: 27000, type: 'expense' },
  { id: 34, date: '2026-11-18', desc: 'Dokter gigi — Nara', cat: 'kesehatan', amount: 350000, type: 'expense' },
  { id: 35, date: '2026-11-19', desc: 'Super Indo — belanja mingguan', cat: 'belanja', amount: 498000, type: 'expense' },
  { id: 36, date: '2026-11-19', desc: 'Kado ulang tahun — Ibu Sari', cat: 'lainnya', amount: 150000, type: 'expense' },
  { id: 37, date: '2026-11-20', desc: 'Bensin Pertamina — motor', cat: 'transport', amount: 150000, type: 'expense' },
  { id: 38, date: '2026-11-20', desc: 'Listrik PLN', cat: 'tagihan', amount: 487500, type: 'expense' },
  { id: 39, date: '2026-11-20', desc: 'Freelance desain — Sari, 3 proyek', cat: null, amount: 4200000, type: 'income' },
  { id: 40, date: '2026-11-21', desc: 'Resto Sederhana — makan malam keluarga', cat: 'makan', amount: 245000, type: 'expense' },
  { id: 41, date: '2026-11-22', desc: 'Pasar Minggu — daging & ikan', cat: 'belanja', amount: 268000, type: 'expense' },
  { id: 42, date: '2026-11-22', desc: 'Parkir — Pasar Minggu', cat: 'transport', amount: 20000, type: 'expense' },
  { id: 43, date: '2026-11-22', desc: 'Mainan edukasi Nara', cat: 'hiburan', amount: 175000, type: 'expense' },
  { id: 44, date: '2026-11-23', desc: 'GoFood — Mie Ayam Bakso', cat: 'makan', amount: 58000, type: 'expense' },
  { id: 45, date: '2026-11-24', desc: 'Indomaret — susu, roti & telur', cat: 'belanja', amount: 112000, type: 'expense' },
  { id: 46, date: '2026-11-24', desc: 'Apotek — obat flu Andi', cat: 'kesehatan', amount: 87500, type: 'expense' },
  { id: 47, date: '2026-11-24', desc: 'Resto — makan ulang tahun Ibu Sari', cat: 'makan', amount: 385000, type: 'expense' },
  { id: 48, date: '2026-11-25', desc: 'Bensin Pertamina — motor', cat: 'transport', amount: 150000, type: 'expense' },
  { id: 49, date: '2026-11-25', desc: 'KFC — makan siang anak', cat: 'makan', amount: 132000, type: 'expense' },
  { id: 50, date: '2026-11-25', desc: 'Gaji Andi — PT Nusantara Digital', cat: null, amount: 12500000, type: 'income' },
  { id: 51, date: '2026-11-26', desc: 'Super Indo — belanja mingguan', cat: 'belanja', amount: 471000, type: 'expense' },
  { id: 52, date: '2026-11-26', desc: 'GoRide — Sari ke klien', cat: 'transport', amount: 24000, type: 'expense' },
];

// --- Derived figures (single source of truth for every page) ---------------

export function totals(transactions) {
  let income = 0;
  let spending = 0;
  const byCat = {};
  for (const c of CATEGORIES) byCat[c.key] = 0;
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount;
    else {
      spending += t.amount;
      if (t.cat && byCat[t.cat] !== undefined) byCat[t.cat] += t.amount;
    }
  }
  return { income, spending, saved: income - spending, byCat };
}

export function monthlyTrend(transactions) {
  const nov = totals(transactions);
  return [...MONTHS, { month: 'Nov 2026', income: nov.income, spending: nov.spending }];
}

export function formatRp(n) {
  return 'Rp' + n.toLocaleString('id-ID');
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} Nov ${y}`;
}
