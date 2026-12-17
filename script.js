// Fallback QR SVG jika API QR eksternal gagal dimuat
const FALLBACK_QR_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
    <rect width="160" height="160" fill="#ffffff"/>
    <g fill="#10091f">
      <rect x="14" y="14" width="38" height="38"/><rect x="20" y="20" width="26" height="26" fill="#fff"/><rect x="26" y="26" width="14" height="14"/>
      <rect x="108" y="14" width="38" height="38"/><rect x="114" y="20" width="26" height="26" fill="#fff"/><rect x="120" y="26" width="14" height="14"/>
      <rect x="14" y="108" width="38" height="38"/><rect x="20" y="114" width="26" height="26" fill="#fff"/><rect x="26" y="120" width="14" height="14"/>
      <rect x="66" y="20" width="12" height="12"/><rect x="84" y="34" width="12" height="12"/><rect x="64" y="64" width="32" height="32"/>
      <rect x="24" y="70" width="20" height="12"/><rect x="114" y="72" width="24" height="14"/><rect x="70" y="114" width="16" height="28"/>
      <rect x="108" y="112" width="34" height="14"/><rect x="118" y="132" width="24" height="14"/>
    </g>
  </svg>`)}`;

const API_URL = 'api.php';

// DAFTAR GAME DENGAN GAMBAR LOKAL DI FOLDER "gambar game"
const GAMES = [
  { id: 'ml', name: 'Mobile Legends', cur: 'Diamond', pub: 'Moonton', uid: [8, 12], img: 'gambar game/Mobile Legend.webp', pos: 'center 22%' },
  { id: 'ff', name: 'Free Fire', cur: 'Diamond', pub: 'Garena', uid: [8, 12], img: 'gambar game/free fire.jpg', pos: 'center 18%' },
  { id: 'val', name: 'Valorant', cur: 'VP', pub: 'Riot Games', uid: [6, 20], img: 'gambar game/valorant.jpg', pos: 'center center' },
  { id: 'gi', name: 'Genshin Impact', cur: 'Genesis Crystal', pub: 'HoYoverse', uid: [9, 10], img: 'gambar game/genshin.avif', pos: 'center 22%' },
  { id: 'pubg', name: 'PUBG Mobile', cur: 'UC', pub: 'Krafton', uid: [8, 12], img: 'gambar game/PUBG.jpg', pos: 'center 18%' },
  { id: 'hok', name: 'Honor of Kings', cur: 'Token', pub: 'TiMi Studio', uid: [8, 14], img: 'gambar game/Honor Of Kings.webp', pos: 'center 22%' }
];

const PACKS = [
  [50, 14500],
  [86, 22900],
  [172, 44900],
  [344, 88500],
  [514, 129000],
  [1000, 248000]
];

const PAY_METHODS = {
  qris: [
    { id: 'qris_all', name: 'QRIS Instan', desc: 'Semua Bank & E-Wallet', type: 'pct', fee: 0.007 }
  ],
  ewallet: [
    { id: 'gopay', name: 'GoPay', desc: 'Otomatis', type: 'pct', fee: 0.015 },
    { id: 'dana', name: 'DANA', desc: 'Otomatis', type: 'pct', fee: 0.015 },
    { id: 'ovo', name: 'OVO', desc: 'Otomatis', type: 'pct', fee: 0.015 },
    { id: 'shopeepay', name: 'ShopeePay', desc: 'Otomatis', type: 'pct', fee: 0.015 }
  ],
  va: [
    { id: 'bca_va', name: 'BCA Virtual Account', desc: 'Cek Otomatis', type: 'flat', fee: 2500 },
    { id: 'mandiri_va', name: 'Mandiri VA', desc: 'Cek Otomatis', type: 'flat', fee: 2500 },
    { id: 'bri_va', name: 'BRI Virtual Account', desc: 'Cek Otomatis', type: 'flat', fee: 2500 },
    { id: 'bni_va', name: 'BNI Virtual Account', desc: 'Cek Otomatis', type: 'flat', fee: 2500 }
  ]
};

const LEADERBOARD_GROUPS = [
  {
    title: 'Top 10 - Hari Ini',
    rows: [
      { name: 'Dr***y13', total: 'Rp 2.480.000' },
      { name: 'Fa***zz8', total: 'Rp 1.920.000' },
      { name: 'Ky***zaa', total: 'Rp 1.540.000' },
      { name: 'Al***ra99', total: 'Rp 1.120.000' },
      { name: 'Re***v24', total: 'Rp 980.000' },
      { name: 'Na***shi', total: 'Rp 745.000' },
      { name: 'Zi***x01', total: 'Rp 610.000' },
      { name: 'Da***n77', total: 'Rp 495.000' },
      { name: 'Vi***k12', total: 'Rp 360.000' },
      { name: 'Ra***p09', total: 'Rp 248.000' }
    ]
  },
  {
    title: 'Top 10 - Minggu Ini',
    rows: [
      { name: 'Ky***zaa', total: 'Rp 7.890.000' },
      { name: 'Dr***y13', total: 'Rp 6.450.000' },
      { name: 'Al***ra99', total: 'Rp 5.120.000' },
      { name: 'Re***v24', total: 'Rp 4.300.000' },
      { name: 'Mi***el5', total: 'Rp 3.780.000' },
      { name: 'Na***shi', total: 'Rp 2.940.000' },
      { name: 'Sa***ra2', total: 'Rp 2.510.000' },
      { name: 'Jo***y88', total: 'Rp 1.980.000' },
      { name: 'Ca***n11', total: 'Rp 1.650.000' },
      { name: 'He***o34', total: 'Rp 1.290.000' }
    ]
  },
  {
    title: 'Top 10 - Bulan Ini',
    rows: [
      { name: 'Dr***y13', total: 'Rp 18.450.000' },
      { name: 'Ky***zaa', total: 'Rp 14.200.000' },
      { name: 'Al***ra99', total: 'Rp 11.890.000' },
      { name: 'Re***v24', total: 'Rp 8.340.000' },
      { name: 'Na***shi', total: 'Rp 6.120.000' },
      { name: 'Fa***zz8', total: 'Rp 5.480.000' },
      { name: 'Mi***el5', total: 'Rp 4.910.000' },
      { name: 'Zi***x01', total: 'Rp 4.150.000' },
      { name: 'Da***n77', total: 'Rp 3.670.000' },
      { name: 'Vi***k12', total: 'Rp 3.120.000' }
    ]
  }
];

const ARTICLES = [
  {
    id: 1,
    featured: true,
    cat: 'Tips & Promo',
    date: '13 Nov 2026',
    title: 'Cara Hemat Top Up Diamond MLBB Pakai QRIS & Kode Promo TOPTAP10',
    excerpt: 'Simak trik memilih nominal paket dan metode pembayaran dengan biaya admin paling rendah serta potongan diskon member hingga 15%.',
    img: 'gambar game/Mobile Legend.webp',
    content: 'Untuk mendapatkan harga diamond paling hemat, gunakan metode pembayaran QRIS Instan dengan biaya layanan hanya 0,7% serta masukkan kode promo TOPTAP10 saat checkout untuk potongan tambahan 10%. Jika sudah login akun member, kamu otomatis mendapat ekstra diskon 5% lagi.'
  },
  {
    id: 2,
    cat: 'Update Patch',
    date: '11 Nov 2026',
    title: 'Daftar Skin Collector & Event Starlight Bulan Ini',
    excerpt: 'Persiapkan diamond kamu sebelum event terbatas berakhir minggu depan.',
    img: 'gambar game/Honor Of Kings.webp',
    content: 'Event bulan ini menghadirkan berbagai skin eksklusif dengan sistem draw harian. Pastikan ID Pemain sudah benar sebelum melakukan pemesanan agar item masuk dalam hitungan detik.'
  },
  {
    id: 3,
    cat: 'Update Banner',
    date: '10 Nov 2026',
    title: 'Jadwal Rerun Karakter Bintang 5 Genshin Impact Terbaru',
    excerpt: 'Hitung kebutuhan Genesis Crystal dan Primogem kamu sebelum banner dimulai.',
    img: 'gambar game/genshin.avif',
    content: 'Update versi terbaru membawa kembali karakter favorit Traveler beserta senjata signature-nya. Top up Genesis Crystal di TopTap diproses instan tanpa perlu login akun.'
  },
  {
    id: 4,
    cat: 'Keamanan Akun',
    date: '09 Nov 2026',
    title: 'Kenapa Top Up Legal Cukup Pakai User ID Tanpa Password?',
    excerpt: 'Pahami perbedaan top up resmi berbasis API publisher dengan metode login yang berisiko.',
    img: 'gambar game/valorant.jpg',
    content: 'TopTap terhubung langsung dengan sistem distribusi voucher resmi sehingga hanya membutuhkan User ID. Jangan pernah memberikan password atau kode OTP kepada pihak mana pun.'
  }
];

const I18N = {
  id: {
    nav_topup: 'Topup', nav_track: 'Cek Transaksi', nav_leader: 'Leaderboard',
    nav_articles: 'Artikel', nav_cs: 'Bantuan', nav_login: 'Masuk',
    hero_pill: 'Proses otomatis, rata-rata di bawah 1 menit',
    hero_t1: 'Top up game.', hero_t2: 'Sat-set, langsung main.',
    hero_lead: 'Isi diamond dan voucher game favoritmu dengan rincian harga transparan, metode pembayaran lengkap, dan pelacakan pesanan instan.',
    hero_cta1: 'Mulai top up', hero_cta2: 'Cek status pesanan',
    stat_1: 'Transaksi berhasil', stat_2: 'Pesanan selesai', stat_3: 'Call center aktif',
    order_title: 'Pesan sekarang', order_tag: 'Instan',
    lbl_game: '1. Pilih game', lbl_uid: '2. ID Pemain (User ID)',
    lbl_pack: '3. Pilih nominal', lbl_pay: '4. Metode pembayaran',
    btn_apply: 'Pakai', bill_title: 'Rincian Pembayaran',
    bill_item: 'Harga paket', bill_method: 'Metode bayar',
    bill_fee: 'Biaya layanan', bill_disc: 'Potongan promo / member',
    total_pay: 'Total bayar', btn_buy: 'Beli sekarang',
    sec_games_t: 'Pilih Game Favoritmu', sec_games_sub: 'Klik kartu game untuk mengisi form pemesanan secara otomatis.',
    sec_track_t: 'Cek Invoice Kamu dengan Mudah dan Cepat', sec_track_sub: 'Lihat detail pembelian dan progres pembuatan pesanan kamu menggunakan nomor Invoice.',
    btn_track: 'Cari Invoice',
    sec_lead_t: 'Top 10 Pembelian Terbanyak di TopTap', sec_lead_sub: 'Berikut ini adalah daftar 10 pembelian terbanyak yang dilakukan oleh pelanggan kami. Data ini diambil dari sistem kami dan selalu diperbaharui.',
    sec_art_t: 'Artikel & Info Update Game', sec_art_sub: 'Tips hemat top up, info patch terbaru, dan panduan event game favoritmu.',
    sec_cs_t: 'Pusat Bantuan & Call Center TopTap',
    sec_cs_sub: 'Tim Customer Service kami siap membantu kendala transaksi, salah ID, atau pertanyaan pembayaran kapan saja.',
    cs_form_t: 'Kirim Tiket Bantuan (Contact Us)', cs_form_sub: 'Respon rata-rata di bawah 5 menit.',
    cs_btn: 'Kirim ke Customer Service'
  },
  en: {
    nav_topup: 'Topup', nav_track: 'Track Order', nav_leader: 'Leaderboard',
    nav_articles: 'Articles', nav_cs: 'Support', nav_login: 'Login',
    hero_pill: 'Automated process, under 1 minute average',
    hero_t1: 'Game top up.', hero_t2: 'Fast, instant play.',
    hero_lead: 'Recharge your favorite game diamonds and vouchers with transparent billing, complete payment options, and live order tracking.',
    hero_cta1: 'Top up now', hero_cta2: 'Track order status',
    stat_1: 'Success rate', stat_2: 'Completed orders', stat_3: '24/7 Call center',
    order_title: 'Order now', order_tag: 'Instant',
    lbl_game: '1. Select game', lbl_uid: '2. Player ID (User ID)',
    lbl_pack: '3. Select amount', lbl_pay: '4. Payment method',
    btn_apply: 'Apply', bill_title: 'Payment Breakdown',
    bill_item: 'Package price', bill_method: 'Payment method',
    bill_fee: 'Service fee', bill_disc: 'Promo / member discount',
    total_pay: 'Total payment', btn_buy: 'Buy now',
    sec_games_t: 'Choose Your Favorite Game', sec_games_sub: 'Click a game card to automatically fill the order form.',
    sec_track_t: 'Check Your Invoice Easily & Quickly', sec_track_sub: 'View your purchase details and order creation progress using your Invoice number.',
    btn_track: 'Search Invoice',
    sec_lead_t: 'Top 10 Highest Purchases on TopTap', sec_lead_sub: 'Here is the list of the top 10 purchases made by our customers, updated automatically from our system.',
    sec_art_t: 'Gaming Articles & Updates', sec_art_sub: 'Top-up saving tips, latest patch notes, and event guides.',
    sec_cs_t: 'TopTap Help Center & Call Center',
    sec_cs_sub: 'Our Customer Service team is ready 24/7 to help with your transactions.',
    cs_form_t: 'Send Support Ticket (Contact Us)', cs_form_sub: 'Average response under 5 minutes.',
    cs_btn: 'Send to Customer Service'
  }
};

const DEFAULT_TRANSACTIONS = [
  {
    inv: 'TT-20261113-8821',
    game: 'Mobile Legends',
    uid: '84920192',
    pack: '172 Diamond',
    pay: 'QRIS Instan',
    total: 45214,
    status: 'Pesanan Selesai (Item Terkirim)',
    time: '13 Nov 2026, 17:10 WIB'
  },
  {
    inv: 'TT-20261113-7410',
    game: 'Valorant',
    uid: '88291044',
    pack: '344 VP',
    pay: 'BCA Virtual Account',
    total: 91000,
    status: 'Pesanan Selesai (Item Terkirim)',
    time: '13 Nov 2026, 16:42 WIB'
  }
];

const DEFAULT_TICKETS = [
  {
    id: 'CS-49201',
    name: 'Ky***zaa',
    inv: 'TT-20261113-8821',
    msg: 'Halo min, konfirmasi diamond ML sudah masuk dengan cepat. Terima kasih!',
    time: '13 Nov 2026, 17:15 WIB'
  }
];

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
  } catch {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* ignore */ }
}

async function callBackend(action, payload = null) {
  const options = payload !== null
    ? {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }
    : { method: 'GET', credentials: 'same-origin' };
  const res = await fetch(`${API_URL}?action=${encodeURIComponent(action)}`, options);

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error('Respons backend tidak valid. Periksa server PHP dan database.');
  }

  if (!res.ok || !data || data.ok !== true) {
    const fallbackMessages = {
      401: 'Sesi tidak valid atau kredensial salah. Silakan masuk kembali.',
      403: 'Akses ditolak untuk tindakan ini.',
      405: 'Metode permintaan tidak diizinkan.',
      415: 'Format permintaan tidak didukung.',
      422: 'Data yang dikirim tidak valid.'
    };
    throw new Error(data?.message || fallbackMessages[res.status] || 'Permintaan backend gagal.');
  }

  return data;
}

let TRANSACTIONS = loadStorage('toptap_transactions', DEFAULT_TRANSACTIONS);
let TICKETS = loadStorage('toptap_tickets', DEFAULT_TICKETS);

const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const $ = s => document.querySelector(s);

let state = {
  lang: 'id',
  user: null,
  game: GAMES[0],
  packIdx: 1,
  payCat: 'qris',
  payIdx: 0,
  promo: false
};

// ==========================================
// SISTEM PERPINDAHAN HALAMAN (MULTI-PAGE ROUTING)
// ==========================================
const VALID_PAGES = ['topup', 'transaksi', 'leaderboard', 'artikel', 'bantuan', 'admin'];

function switchPage(pageName, updateHash = true) {
  let target = VALID_PAGES.includes(pageName) ? pageName : 'topup';
  if (target === 'admin' && state.user?.role !== 'admin') {
    target = 'topup';
  }

  document.querySelectorAll('.page-view').forEach(sec => {
    sec.classList.toggle('active', sec.id === `page-${target}`);
  });

  document.querySelectorAll('[data-page]').forEach(link => {
    link.classList.toggle('active', link.dataset.page === target);
  });

  if (updateHash) {
    history.replaceState(null, '', `#${target}`);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', e => {
  const pageLink = e.target.closest('[data-page]');
  if (pageLink) {
    e.preventDefault();
    switchPage(pageLink.dataset.page);
    return;
  }
  const gotoBtn = e.target.closest('[data-goto]');
  if (gotoBtn) {
    e.preventDefault();
    switchPage(gotoBtn.dataset.goto);
  }
});

window.addEventListener('hashchange', () => {
  const hash = location.hash.replace('#', '');
  if (VALID_PAGES.includes(hash)) switchPage(hash, false);
});

// ==========================================
// SINKRONISASI STATUS LOGIN & PANEL ADMIN
// ==========================================
function syncAuthUI() {
  const isAdmin = state.user?.role === 'admin';
  $('#navAdmin').style.display = isAdmin ? 'inline-flex' : 'none';
  $('#mobileNavAdmin').style.display = isAdmin ? 'inline-block' : 'none';

  if (state.user) {
    $('#authBtn').textContent = isAdmin ? `🛡️ ${state.user.name}` : `👤 ${state.user.name}`;
  } else {
    $('#authBtn').textContent = I18N[state.lang].nav_login;
    if (location.hash === '#admin') switchPage('topup');
  }
}

function renderAdminDashboard() {
  const totalRevenue = TRANSACTIONS
    .filter(t => t.status !== 'Dibatalkan')
    .reduce((sum, t) => sum + Number(t.total), 0);

  $('#adminStats').innerHTML = `
    <div class="admin-stat-box">
      <small>Total Transaksi</small>
      <b>${TRANSACTIONS.length} Pesanan</b>
    </div>
    <div class="admin-stat-box">
      <small>Total Pendapatan Aktif</small>
      <b>${rp(totalRevenue)}</b>
    </div>
    <div class="admin-stat-box">
      <small>Tiket Bantuan Masuk</small>
      <b>${TICKETS.length} Tiket</b>
    </div>
  `;

  const statuses = [
    'Pesanan Selesai (Item Terkirim)',
    'Sedang Diproses Server',
    'Menunggu Pembayaran',
    'Dibatalkan'
  ];

  $('#adminTrxBody').innerHTML = TRANSACTIONS.map((t, idx) => `
    <tr>
      <td><b>${t.inv}</b><br><small style="color:var(--mute)">${t.time}</small></td>
      <td>${t.game}<br><small style="color:var(--purple2)">ID: ${t.uid}</small></td>
      <td>${t.pack}</td>
      <td>${t.pay}<br><b style="color:var(--lime)">${rp(t.total)}</b></td>
      <td>
        <select class="status-select" data-trx-idx="${idx}" aria-label="Ubah status ${t.inv}">
          ${statuses.map(st => `<option value="${st}" ${t.status === st ? 'selected' : ''}>${st}</option>`).join('')}
        </select>
      </td>
    </tr>
  `).join('');

  $('#adminTicketList').innerHTML = TICKETS.length ? TICKETS.map(tk => `
    <div class="ticket-item">
      <div class="ticket-top">
        <span><b>${tk.id}</b> • Pengirim: <b>${tk.name}</b> ${tk.inv ? `(Invoice: <code>${tk.inv}</code>)` : ''}</span>
        <small style="color:var(--mute)">${tk.time}</small>
      </div>
      <p style="font-size:13.5px;color:var(--text)">${tk.msg}</p>
    </div>
  `).join('') : '<p style="color:var(--mute);font-size:13.5px">Belum ada tiket bantuan masuk.</p>';
}

document.addEventListener('change', async e => {
  const sel = e.target.closest('.status-select');
  if (!sel) return;
  const idx = +sel.dataset.trxIdx;
  if (TRANSACTIONS[idx]) {
    const previousStatus = TRANSACTIONS[idx].status;
    try {
      await callBackend('update_status', { inv: TRANSACTIONS[idx].inv, status: sel.value });
    } catch (error) {
      sel.value = previousStatus;
      window.alert(error.message);
      return;
    }

    TRANSACTIONS[idx].status = sel.value;
    saveStorage('toptap_transactions', TRANSACTIONS);
    renderAdminDashboard();
    if ($('#invoiceInput').value.trim().toLowerCase() === TRANSACTIONS[idx].inv.toLowerCase()) {
      showTransaction(TRANSACTIONS[idx].inv);
    }
  }
});

$('#resetDemoBtn').onclick = async () => {
  let resetData;
  try {
    resetData = await callBackend('reset_demo', {});
  } catch (error) {
    window.alert(error.message);
    return;
  }

  TRANSACTIONS = resetData.transactions;
  TICKETS = resetData.tickets;
  saveStorage('toptap_transactions', TRANSACTIONS);
  saveStorage('toptap_tickets', TICKETS);
  renderRecentChips();
  showTransaction(TRANSACTIONS[0].inv);
  renderAdminDashboard();
};

// ==========================================
// RENDER FORM ORDER & RINCIAN PEMBAYARAN
// ==========================================
function calcBilling() {
  const base = PACKS[state.packIdx][1];
  const method = PAY_METHODS[state.payCat][state.payIdx];
  const isCustomer = state.user?.role === 'customer';
  const discountRate = (state.promo ? 0.10 : 0) + (isCustomer ? 0.05 : 0);
  const discount = Math.round(base * discountRate);
  const afterDisc = base - discount;
  const fee = method.type === 'pct' ? Math.round(afterDisc * method.fee) : method.fee;
  const total = afterDisc + fee;
  return { base, method, discount, fee, total };
}

function renderOrderForm() {
  $('#gameSel').innerHTML = GAMES.map(g =>
    `<option value="${g.id}" ${g.id === state.game.id ? 'selected' : ''}>${g.name}</option>`
  ).join('');

  $('#selectedGameBadge').innerHTML = `<img src="${state.game.img}" alt="${state.game.name}"><span>${state.game.name}</span>`;

  $('#packs').innerHTML = PACKS.map((p, i) => `
    <button type="button" class="pack" data-i="${i}" aria-pressed="${i === state.packIdx}">
      <b>${p[0]} ${state.game.cur}</b>
      <small>${rp(p[1])}</small>
    </button>`).join('');

  const list = PAY_METHODS[state.payCat];
  $('#pays').innerHTML = list.map((m, i) => `
    <button type="button" class="pay" data-i="${i}" aria-pressed="${i === state.payIdx}">
      <span>${m.name}</span>
      <small>${m.type === 'pct' ? (m.fee * 100) + '%' : rp(m.fee)}</small>
    </button>`).join('');

  const bill = calcBilling();
  $('#billBase').textContent = rp(bill.base);
  $('#billMethod').textContent = bill.method.name;
  $('#billFee').textContent = rp(bill.fee);

  if (bill.discount > 0) {
    $('#discountRow').style.display = 'flex';
    $('#billDisc').textContent = '- ' + rp(bill.discount);
  } else {
    $('#discountRow').style.display = 'none';
  }

  $('#total').textContent = rp(bill.total);

  const buyBtn = $('#orderCard button[type="submit"]');
  if (buyBtn) {
    const isAdmin = state.user?.role === 'admin';
    buyBtn.disabled = isAdmin;
    buyBtn.textContent = isAdmin ? 'Mode Admin (Tidak Bisa Top Up)' : I18N[state.lang].btn_buy;
    buyBtn.style.opacity = isAdmin ? '0.55' : '';
    buyBtn.style.cursor = isAdmin ? 'not-allowed' : '';
  }
}

function renderGames(filter = '') {
  const list = GAMES.filter(g => g.name.toLowerCase().includes(filter.toLowerCase()));
  $('#gameGrid').innerHTML = list.length ? list.map(g => `
    <button type="button" class="game" data-id="${g.id}">
      <img class="game-cover" src="${g.img}" alt="${g.name}" style="object-position:${g.pos || 'center 22%'}">
      <div class="game-body">
        <b>${g.name}</b>
        <small>${g.pub}</small>
      </div>
    </button>`).join('') : '<p style="color:var(--mute)">Game tidak ditemukan.</p>';
}

function renderLeaderboard() {
  $('#leaderColumns').innerHTML = LEADERBOARD_GROUPS.map(group => `
    <div class="leader-col">
      <span class="leader-col-badge">${group.title}</span>
      ${group.rows.map((r, idx) => `
        <div class="leader-item">
          <div class="leader-left">
            <span class="rank-num ${idx < 3 ? 'rank-top' : ''}">${idx + 1}</span>
            <b>${r.name}</b>
          </div>
          <span style="color:var(--lime);font-weight:700">${r.total}</span>
        </div>`).join('')}
    </div>`).join('');
}

function renderArticles(filter = '') {
  const q = filter.toLowerCase();
  const featured = ARTICLES.find(a => a.featured);
  if (featured && !q) {
    $('#featuredArticle').innerHTML = `
      <article class="featured-art">
        <img src="${featured.img}" alt="${featured.title}">
        <div class="featured-body">
          <span class="art-meta">${featured.cat} • ${featured.date}</span>
          <h2>${featured.title}</h2>
          <p>${featured.excerpt}</p>
          <div><button type="button" class="btn btn-lime btn-sm" data-art="${featured.id}">Baca Selengkapnya</button></div>
        </div>
      </article>`;
  } else {
    $('#featuredArticle').innerHTML = '';
  }

  const list = ARTICLES.filter(a => (!a.featured || q) && (a.title.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q)));
  $('#articleGrid').innerHTML = list.length ? list.map(a => `
    <article class="art-card">
      <img class="art-thumb" src="${a.img}" alt="${a.title}">
      <div class="art-body">
        <div class="art-meta">${a.cat} • ${a.date}</div>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <button type="button" class="btn btn-ghost btn-sm" data-art="${a.id}">Baca artikel</button>
      </div>
    </article>`).join('') : '<p style="color:var(--mute)">Artikel tidak ditemukan.</p>';
}

function renderRecentChips() {
  $('#recentChips').innerHTML = `<span>Riwayat cepat:</span>` +
    TRANSACTIONS.slice(0, 4).map(t => `<button type="button" class="chip" data-inv="${t.inv}">${t.inv}</button>`).join('');
}

function showTransaction(invCode) {
  const trx = TRANSACTIONS.find(t => t.inv.toLowerCase() === invCode.trim().toLowerCase());
  if (!trx) {
    $('#trackResult').innerHTML = `<p style="color:#ff8da0;font-size:14px">Nomor invoice <b>${invCode}</b> tidak ditemukan. Coba klik salah satu nomor riwayat di atas.</p>`;
    return;
  }
  $('#trackResult').innerHTML = `
    <div class="status-card">
      <div>
        <span class="badge-ok">${trx.status}</span>
        <h3 style="margin:10px 0 4px">${trx.inv}</h3>
        <p style="font-size:13px;color:var(--mute)">Waktu transaksi: ${trx.time}</p>
      </div>
      <div class="receipt-mini">
        <div class="r"><span>Game</span><b>${trx.game}</b></div>
        <div class="r"><span>ID Pemain</span><b>${trx.uid}</b></div>
        <div class="r"><span>Item</span><b>${trx.pack}</b></div>
        <div class="r"><span>Pembayaran</span><b>${trx.pay}</b></div>
        <div class="r"><span>Total Bayar</span><b style="color:var(--lime)">${rp(trx.total)}</b></div>
      </div>
    </div>`;
}

function openModal(html) {
  $('#sheet').innerHTML = html;
  $('#modal').classList.add('open');
}
function closeModal() {
  $('#modal').classList.remove('open');
}

function validUid() {
  const v = $('#uid').value.trim();
  const [min, max] = state.game.uid;
  let msg = '';
  if (!v) msg = 'ID pemain wajib diisi.';
  else if (!/^\d+$/.test(v)) msg = 'ID pemain hanya boleh angka.';
  else if (v.length < min || v.length > max) msg = `ID ${state.game.name} harus ${min}–${max} digit.`;
  $('#uidHint').textContent = msg;
  $('#uid').classList.toggle('err', !!msg);
  return !msg;
}

// ==========================================
// RUANG CHAT ADMIN CUSTOMER SERVICE
// ==========================================
function nowTime() {
  return new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function appendChatMessage(sender, htmlText) {
  const div = document.createElement('div');
  div.className = `msg ${sender}`;
  div.innerHTML = `${htmlText}<span class="msg-time">${nowTime()}</span>`;
  $('#chatBody').appendChild(div);
  $('#chatBody').scrollTop = $('#chatBody').scrollHeight;
}

function handleAdminAutoReply(userText) {
  const typing = document.createElement('div');
  typing.className = 'typing-msg';
  typing.textContent = 'Admin CS sedang mengetik...';
  $('#chatBody').appendChild(typing);
  $('#chatBody').scrollTop = $('#chatBody').scrollHeight;

  setTimeout(() => {
    typing.remove();
    const q = userText.toLowerCase();

    const invMatch = userText.match(/tt-\d+-\d+/i);
    if (invMatch) {
      const found = TRANSACTIONS.find(t => t.inv.toLowerCase() === invMatch[0].toLowerCase());
      if (found) {
        appendChatMessage('admin',
          `Data invoice <b>${found.inv}</b> ditemukan:<br>• Game: <b>${found.game}</b> (${found.pack})<br>• ID Pemain: <b>${found.uid}</b><br>• Status: <b>${found.status}</b>`
        );
      } else {
        appendChatMessage('admin',
          `Nomor invoice <b>${invMatch[0].toUpperCase()}</b> belum tercatat di sistem kami. Pastikan formatnya benar (contoh: <b>TT-20261113-8821</b>).`
        );
      }
      return;
    }

    if (q.includes('belum masuk') || q.includes('lama') || q.includes('pending')) {
      appendChatMessage('admin',
        'Mohon maaf atas ketidaknyamanannya. Silakan kirimkan <b>Nomor Invoice</b> kamu (contoh: <code>TT-20261113-8821</code>) di chat ini agar langsung saya cek status pengirimannya.'
      );
    } else if (q.includes('salah') || q.includes('id')) {
      appendChatMessage('admin',
        'Jika transaksi sudah berstatus selesai, item otomatis terkirim ke ID yang diinput. Namun bila status masih diproses, segera ketik <b>Nomor Invoice</b> dan <b>ID yang benar</b> di sini ya.'
      );
    } else if (q.includes('promo') || q.includes('diskon')) {
      appendChatMessage('admin',
        'Kamu bisa memakai kode promo <b>TOPTAP10</b> untuk diskon 10%, dan login akun member untuk ekstra potongan 5%!'
      );
    } else {
      appendChatMessage('admin',
        'Terima kasih telah menghubungi Live Chat TopTap! Ada kendala transaksi tertentu? Kamu bisa ketik langsung <b>Nomor Invoice</b> atau jelaskan keluhanmu di sini.'
      );
    }
  }, 850);
}

function openChatRoom() {
  $('#chatWidget').classList.add('open');
  const badge = $('#chatBadge');
  if (badge) badge.style.display = 'none';
  $('#chatInput').focus();
}

$('#openChatBtn').onclick = () => {
  if ($('#chatWidget').classList.contains('open')) {
    $('#chatWidget').classList.remove('open');
  } else {
    openChatRoom();
  }
};
$('#csLiveBtn').onclick = openChatRoom;
$('#closeChatBtn').onclick = () => $('#chatWidget').classList.remove('open');

$('#chatForm').onsubmit = e => {
  e.preventDefault();
  const text = $('#chatInput').value.trim();
  if (!text) return;
  appendChatMessage('user', text);
  $('#chatInput').value = '';
  handleAdminAutoReply(text);
};

$('#chatQuick').onclick = e => {
  const chip = e.target.closest('.q-chip');
  if (!chip) return;
  const q = chip.dataset.q;
  appendChatMessage('user', q);
  handleAdminAutoReply(q);
};

// ==========================================
// EVENT LISTENERS ORDER & FITUR LAINNYA
// ==========================================
$('#focusOrderBtn').onclick = e => {
  e.preventDefault();
  $('#orderCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('#uid').focus({ preventScroll: true });
};

$('#gameSel').onchange = e => {
  state.game = GAMES.find(g => g.id === e.target.value);
  $('#uidHint').textContent = '';
  $('#uid').classList.remove('err');
  renderOrderForm();
};

$('#uid').oninput = () => {
  if ($('#uid').classList.contains('err')) validUid();
};

$('#packs').onclick = e => {
  const btn = e.target.closest('.pack');
  if (btn) { state.packIdx = +btn.dataset.i; renderOrderForm(); }
};

$('#payTabs').onclick = e => {
  const tab = e.target.closest('.pay-tab');
  if (!tab) return;
  document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  state.payCat = tab.dataset.cat;
  state.payIdx = 0;
  renderOrderForm();
};

$('#pays').onclick = e => {
  const btn = e.target.closest('.pay');
  if (btn) { state.payIdx = +btn.dataset.i; renderOrderForm(); }
};

$('#applyPromoBtn').onclick = () => {
  const code = $('#promoInput').value.trim().toUpperCase();
  if (code === 'TOPTAP10') {
    state.promo = true;
    $('#promoHint').classList.add('ok-txt');
    $('#promoHint').textContent = 'Kode TOPTAP10 aktif! Diskon 10% diterapkan.';
    renderOrderForm();
  } else {
    state.promo = false;
    $('#promoHint').classList.remove('ok-txt');
    $('#promoHint').textContent = 'Kode tidak valid. Gunakan kode TOPTAP10 untuk diskon 10%.';
    renderOrderForm();
  }
};

$('#gameGrid').onclick = e => {
  const card = e.target.closest('.game');
  if (!card) return;
  state.game = GAMES.find(g => g.id === card.dataset.id);
  renderOrderForm();
  $('#orderCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('#uid').focus({ preventScroll: true });
};

$('#q').oninput = e => renderGames(e.target.value);
$('#artSearch').oninput = e => renderArticles(e.target.value);

// ALUR PEMBAYARAN -> SIMPAN KE DATABASE BACKEND
$('#orderCard').onsubmit = e => {
  e.preventDefault();
  if (state.user?.role === 'admin') return;
  if (!validUid()) { $('#uid').focus(); return; }

  const bill = calcBilling();
  const pack = PACKS[state.packIdx];
  const uidVal = $('#uid').value.trim();
  const invCode = 'TT-20261113-' + Math.floor(1000 + Math.random() * 9000);

  let paymentInstruction = '';
  if (state.payCat === 'qris') {
    const qrPayload = `TOPTAP|${invCode}|${bill.total}`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=4&data=${encodeURIComponent(qrPayload)}`;
    paymentInstruction = `
      <div class="pay-box">
        <div style="display:flex;justify-content:center;align-items:center;gap:6px;margin-bottom:4px">
          <span style="background:#fff;color:#000;font-weight:900;font-size:11px;padding:2px 8px;border-radius:4px;letter-spacing:.05em">QRIS</span>
          <small style="color:var(--mute)">GoPay / DANA / OVO / Mobile Banking</small>
        </div>
        <div style="margin:10px auto;width:148px;height:148px;background:#fff;padding:8px;border-radius:14px;display:grid;place-items:center;box-shadow:0 8px 20px rgba(0,0,0,.25)">
          <img src="${qrUrl}" onerror="this.onerror=null;this.src='${FALLBACK_QR_SVG}'" alt="QRIS ${invCode}" style="width:100%;height:100%;display:block;border-radius:6px">
        </div>
        <small style="color:var(--purple2);font-size:11.5px;display:block">Scan kode QR di atas • Nominal otomatis terisi</small>
      </div>`;
  } else if (state.payCat === 'va') {
    const vaNum = '8801' + uidVal.padEnd(10, '9').slice(0, 10);
    paymentInstruction = `
      <div class="pay-box" style="text-align:left">
        <div style="text-align:center;padding-bottom:10px;margin-bottom:10px;border-bottom:1px dashed var(--line)">
          <small style="color:var(--mute)">Nomor Tujuan ${bill.method.name}</small>
          <div class="va-code">${vaNum}</div>
        </div>
        <label for="vaAccInput" class="lbl" style="color:var(--text)">Masukkan Nomor Rekening Pengirim</label>
        <input type="text" class="input" id="vaAccInput" inputmode="numeric" maxlength="16" placeholder="Contoh: 1234567890" autocomplete="off">
        <div class="hint" id="vaAccHint"></div>
        <small style="color:var(--purple2);font-size:11.5px;display:block">Nomor rekening digunakan untuk verifikasi transfer otomatis.</small>
      </div>`;
  } else {
    paymentInstruction = `
      <div class="pay-box" style="text-align:left">
        <div style="text-align:center;margin-bottom:10px">
          <small style="color:var(--mute)">Pembayaran Instan ${bill.method.name}</small>
        </div>
        <label for="ewalletPhone" class="lbl" style="color:var(--text)">Masukkan Nomor ${bill.method.name} / No. Telepon</label>
        <input type="tel" class="input" id="ewalletPhone" inputmode="numeric" maxlength="15" placeholder="Contoh: 081234567890" autocomplete="tel">
        <div class="hint" id="ewalletHint"></div>
        <small style="color:var(--purple2);font-size:11.5px;display:block">Push notification tagihan akan dikirim ke aplikasi ${bill.method.name} pada nomor di atas.</small>
      </div>`;
  }

  openModal(`
    <h3>Menunggu Pembayaran</h3>
    <p class="sub">Invoice: <b>${invCode}</b></p>
    ${paymentInstruction}
    <div class="receipt-mini">
      <div class="r"><span>Game & ID</span><b>${state.game.name} (${uidVal})</b></div>
      <div class="r"><span>Paket</span><b>${pack[0]} ${state.game.cur}</b></div>
      <div class="r"><span>Harga + Admin</span><b>${rp(bill.base)} + ${rp(bill.fee)}</b></div>
      <div class="r"><span>Total Bayar</span><b style="color:var(--lime)">${rp(bill.total)}</b></div>
    </div>
    <div class="btns">
      <button type="button" class="btn btn-ghost" data-close>Batal</button>
      <button type="button" class="btn btn-lime" id="confirmPayBtn">Konfirmasi Sudah Bayar</button>
    </div>
  `);

  const phoneInput = $('#ewalletPhone');
  if (phoneInput) {
    phoneInput.focus();
    phoneInput.oninput = () => {
      phoneInput.value = phoneInput.value.replace(/\D/g, '');
      if (phoneInput.classList.contains('err')) {
        phoneInput.classList.remove('err');
        $('#ewalletHint').textContent = '';
      }
    };
  }

  const vaInput = $('#vaAccInput');
  if (vaInput) {
    vaInput.focus();
    vaInput.oninput = () => {
      vaInput.value = vaInput.value.replace(/\D/g, '');
      if (vaInput.classList.contains('err')) {
        vaInput.classList.remove('err');
        $('#vaAccHint').textContent = '';
      }
    };
  }

  $('#confirmPayBtn').onclick = async () => {
    let payMethodLabel = bill.method.name;

    if (state.payCat === 'ewallet') {
      const phoneVal = $('#ewalletPhone').value.trim();
      if (!phoneVal) {
        $('#ewalletHint').textContent = `Nomor ${bill.method.name} / nomor telepon wajib diisi.`;
        $('#ewalletPhone').classList.add('err');
        $('#ewalletPhone').focus();
        return;
      }
      if (!/^(08|628)\d{8,12}$/.test(phoneVal)) {
        $('#ewalletHint').textContent = 'Format nomor tidak valid (gunakan awalan 08, 10–14 digit).';
        $('#ewalletPhone').classList.add('err');
        $('#ewalletPhone').focus();
        return;
      }
      payMethodLabel = `${bill.method.name} (${phoneVal})`;
    }

    if (state.payCat === 'va') {
      const accVal = $('#vaAccInput').value.trim();
      if (!accVal) {
        $('#vaAccHint').textContent = 'Nomor rekening pengirim wajib diisi.';
        $('#vaAccInput').classList.add('err');
        $('#vaAccInput').focus();
        return;
      }
      if (!/^\d{8,16}$/.test(accVal)) {
        $('#vaAccHint').textContent = 'Nomor rekening harus 8–16 digit angka.';
        $('#vaAccInput').classList.add('err');
        $('#vaAccInput').focus();
        return;
      }
      payMethodLabel = `${bill.method.name} (Rek: ${accVal})`;
    }

    const newTrx = {
      inv: invCode,
      game: state.game.name,
      uid: uidVal,
      pack: `${pack[0]} ${state.game.cur}`,
      pay: payMethodLabel,
      total: bill.total,
      status: 'Pesanan Selesai (Item Terkirim)',
      time: new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' WIB'
    };

    try {
      await callBackend('create_transaction', newTrx);
    } catch (error) {
      window.alert(error.message);
      return;
    }

    TRANSACTIONS.unshift(newTrx);
    saveStorage('toptap_transactions', TRANSACTIONS);
    renderRecentChips();
    renderAdminDashboard();

    appendChatMessage('admin',
      `Info Pesanan Baru: Pembayaran invoice <b>${invCode}</b> (${pack[0]} ${state.game.cur} - ${state.game.name}) via <b>${payMethodLabel}</b> telah berhasil diproses!`
    );

    openModal(`
      <h3>Pembuatan Pesanan</h3>
      <p class="sub">Pembayaran terverifikasi! Sistem sedang membuat pesanan untuk <b>${invCode}</b>.</p>
      <div class="order-steps">
        <div class="step-item done"><div class="step-dot">✓</div><div><b>1. Pembayaran Diterima</b><br><small>${payMethodLabel} • ${rp(bill.total)}</small></div></div>
        <div class="step-item" id="step2"><div class="step-dot">2</div><div><b>2. Pembuatan Pesanan ke Server ${state.game.name}</b><br><small>Mengirim ${pack[0]} ${state.game.cur} ke ID ${uidVal}...</small></div></div>
        <div class="step-item" id="step3"><div class="step-dot">3</div><div><b>3. Pesanan Selesai</b><br><small>Item berhasil masuk ke akun game.</small></div></div>
      </div>
      <div class="btns">
        <button type="button" class="btn btn-lime" id="goTrackBtn" disabled>Memproses...</button>
      </div>
    `);

    setTimeout(() => {
      const s2 = $('#step2');
      if (s2) { s2.classList.add('done'); s2.querySelector('.step-dot').textContent = '✓'; }
    }, 600);

    setTimeout(() => {
      const s3 = $('#step3');
      const btn = $('#goTrackBtn');
      if (s3) { s3.classList.add('done'); s3.querySelector('.step-dot').textContent = '✓'; }
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Lihat di Cek Transaksi';
        btn.onclick = () => {
          closeModal();
          switchPage('transaksi');
          $('#invoiceInput').value = invCode;
          showTransaction(invCode);
        };
      }
    }, 1400);
  };
};

// CEK TRANSAKSI
$('#trackForm').onsubmit = e => {
  e.preventDefault();
  showTransaction($('#invoiceInput').value);
};
$('#recentChips').onclick = e => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  $('#invoiceInput').value = chip.dataset.inv;
  showTransaction(chip.dataset.inv);
};

// ARTIKEL MODAL
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-art]');
  if (!btn) return;
  const art = ARTICLES.find(a => a.id === +btn.dataset.art);
  if (!art) return;
  openModal(`
    <span class="pill" style="margin-bottom:10px">${art.cat} • ${art.date}</span>
    <h3>${art.title}</h3>
    <img src="${art.img}" alt="${art.title}" style="width:100%;height:170px;object-fit:cover;border-radius:14px;margin:14px 0">
    <p style="font-size:14px;color:var(--text);line-height:1.65">${art.content}</p>
    <div class="btns"><button type="button" class="btn btn-lime" data-close>Tutup</button></div>
  `);
});

// LOGIN AKUN VIA BACKEND DATABASE
$('#authBtn').onclick = () => {
  if (state.user) {
    const isAdmin = state.user.role === 'admin';
    openModal(`
      <span class="pill" style="margin-bottom:8px">${isAdmin ? 'Peran: Administrator' : 'Peran: Pelanggan (Member)'}</span>
      <h3>Profil Akun TopTap</h3>
      <p class="sub">Halo, <b>${state.user.name}</b> (${state.user.email})! ${isAdmin
        ? 'Kamu memiliki akses penuh ke Dashboard Admin untuk mengelola transaksi & tiket CS.'
        : 'Diskon member 5% otomatis aktif di setiap transaksi.'}</p>
      <div class="btns">
        ${isAdmin ? '<button type="button" class="btn btn-lime" id="openAdminFromModal">Buka Dashboard Admin</button>' : ''}
        <button type="button" class="btn btn-ghost" id="logoutBtn">Keluar (Logout)</button>
      </div>
    `);

    const openAdminBtn = $('#openAdminFromModal');
    if (openAdminBtn) {
      openAdminBtn.onclick = () => {
        closeModal();
        switchPage('admin');
      };
    }

    $('#logoutBtn').onclick = async () => {
      try {
        await callBackend('logout', {});
      } catch (error) {
        window.alert(error.message);
        return;
      }

      state.user = null;
      saveStorage('toptap_user', null);
      syncAuthUI();
      renderOrderForm();
      closeModal();
    };
    return;
  }

  openModal(`
    <h3>Masuk Akun TopTap</h3>
    <p class="sub">Masuk untuk mengakses diskon member 5% atau dashboard pengelola.</p>
    <form id="loginForm" novalidate>
      <div class="field">
        <label for="loginUser">Username / Email</label>
        <input class="input" id="loginUser" required placeholder="Masukkan email atau username">
      </div>
      <div class="field">
        <label for="loginPass">Password</label>
        <input class="input" id="loginPass" type="password" required placeholder="Masukkan password">
        <div class="hint" id="loginHint"></div>
      </div>
      <div class="btns">
        <button type="button" class="btn btn-ghost" data-close>Batal</button>
        <button type="submit" class="btn btn-lime">Masuk Sekarang</button>
      </div>
    </form>
  `);

  $('#loginForm').onsubmit = async e => {
    e.preventDefault();
    const idVal = $('#loginUser').value.trim().toLowerCase();
    const passVal = $('#loginPass').value;

    let authenticatedUser;
    try {
      const apiRes = await callBackend('login', { identifier: idVal, password: passVal });
      authenticatedUser = apiRes.user;
    } catch (error) {
      $('#loginHint').textContent = error.message;
      return;
    }

    state.user = authenticatedUser;
    saveStorage('toptap_user', state.user);
    syncAuthUI();
    renderOrderForm();
    closeModal();

    if (authenticatedUser.role === 'admin') {
      renderAdminDashboard();
      switchPage('admin');
    }
  };
};

// CUSTOMER SERVICE FORM -> SIMPAN KE DATABASE BACKEND
$('#csForm').onsubmit = async e => {
  e.preventDefault();
  const ticketId = 'CS-' + Math.floor(10000 + Math.random() * 90000);
  const newTicket = {
    id: ticketId,
    name: $('#csName').value.trim(),
    inv: $('#csInv').value.trim(),
    msg: $('#csMsg').value.trim(),
    time: new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' WIB'
  };

  try {
    await callBackend('create_ticket', newTicket);
  } catch (error) {
    window.alert(error.message);
    return;
  }

  TICKETS.unshift(newTicket);
  saveStorage('toptap_tickets', TICKETS);
  renderAdminDashboard();

  openModal(`
    <h3>Tiket Bantuan Terkirim</h3>
    <p class="sub">Nomor Tiket: <b>${ticketId}</b></p>
    <p style="font-size:14px;color:var(--mute)">Halo <b>${newTicket.name}</b>, laporanmu sudah diterima tim Customer Service TopTap dan tercatat di database.</p>
    <div class="btns"><button type="button" class="btn btn-lime" data-close>Selesai</button></div>
  `);
  $('#csForm').reset();
};

// GANTI BAHASA (ID / EN)
$('#langBtn').onclick = () => {
  state.lang = state.lang === 'id' ? 'en' : 'id';
  const dict = I18N[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  syncAuthUI();
  renderOrderForm();
};

$('#modal').onclick = e => {
  if (e.target.id === 'modal' || e.target.hasAttribute('data-close')) closeModal();
};

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    $('#chatWidget').classList.remove('open');
  }
});

// INISIALISASI AWAL & SINKRONISASI DATA DARI DATABASE
async function initApp() {
  renderGames();
  renderLeaderboard();
  renderArticles();

  try {
    const serverData = await callBackend('init');
    TRANSACTIONS = serverData.transactions;
    TICKETS = serverData.tickets;
    saveStorage('toptap_transactions', TRANSACTIONS);
    saveStorage('toptap_tickets', TICKETS);
  } catch (error) {
    window.alert(error.message);
  }

  try {
    const sessionData = await callBackend('session');
    state.user = sessionData.user;
    saveStorage('toptap_user', state.user);
  } catch (error) {
    state.user = null;
    window.alert(error.message);
  }

  syncAuthUI();
  renderOrderForm();
  renderRecentChips();
  renderAdminDashboard();
  if (TRANSACTIONS.length) {
    showTransaction(TRANSACTIONS[0].inv);
  }
  appendChatMessage('admin', 'Halo! Selamat datang di <b>TopTap Support</b> 👋 Ada kendala top up atau ingin cek status invoice?');

  const initialHash = location.hash.replace('#', '');
  if (VALID_PAGES.includes(initialHash)) {
    switchPage(initialHash, false);
  }
}

initApp();