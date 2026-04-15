// ================================
// SCRIPT.JS — Jam Digital Weton
// ================================

// --- DATA HARI & BULAN ---
const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN_INDO = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

// --- DATA PASARAN JAWA ---
const PASARAN = ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'];

// --- NILAI NEPTU HARI ---
const NEPTU_HARI = {
  'Minggu' : 5,
  'Senin'  : 4,
  'Selasa' : 3,
  'Rabu'   : 7,
  'Kamis'  : 8,
  'Jumat'  : 6,
  'Sabtu'  : 9
};

// --- NILAI NEPTU PASARAN ---
const NEPTU_PASARAN = {
  'Legi'   : 5,
  'Pahing' : 9,
  'Pon'    : 7,
  'Wage'   : 4,
  'Kliwon' : 8
};

/**
 * Menghitung pasaran Jawa berdasarkan tanggal.
 * Menggunakan tanggal referensi: Sabtu Legi = 1 Januari 2000
 * Siklus pasaran berulang setiap 5 hari.
 *
 * @param {Date} date - Objek tanggal
 * @returns {string} - Nama pasaran
 */
function hitungPasaran(date) {
  const REF_DATE  = new Date(2000, 0, 1); // 1 Januari 2000 = Legi
  const selisihMs = date.setHours(0, 0, 0, 0) - REF_DATE.setHours(0, 0, 0, 0);
  const selisihHari = Math.floor(selisihMs / 86400000);
  const indexPasaran = ((selisihHari % 5) + 5) % 5; // pastikan positif
  return PASARAN[indexPasaran];
}

/**
 * Menambahkan nol di depan angka satuan.
 * @param {number} n
 * @returns {string}
 */
function pad(n) {
  return String(n).padStart(2, '0');
}

/**
 * Fungsi utama yang dijalankan setiap detik.
 * Memperbarui jam, tanggal, dan weton di DOM.
 */
function tick() {
  const now = new Date();

  // --- JAM ---
  const jam    = now.getHours();
  const menit  = now.getMinutes();
  const detik  = now.getSeconds();

  document.getElementById('jam').textContent    = pad(jam);
  document.getElementById('menit').textContent  = pad(menit);
  document.getElementById('detik').textContent  = pad(detik);

  // Progress bar detik (0–59 => 0%–100%)
  const persen = (detik / 59) * 100;
  document.getElementById('sec-bar').style.width = persen + '%';

  // --- TANGGAL ---
  const namaHari  = HARI_INDO[now.getDay()];
  const tanggal   = now.getDate();
  const bulan     = BULAN_INDO[now.getMonth()];
  const tahun     = now.getFullYear();

  document.getElementById('hari-nama').textContent   = namaHari;
  document.getElementById('tgl-lengkap').textContent = `${tanggal} ${bulan} ${tahun}`;

  // --- WETON JAWA ---
  const pasaran      = hitungPasaran(new Date()); // buat instance baru agar tidak mutasi
  const neptHari     = NEPTU_HARI[namaHari];
  const neptPasaran  = NEPTU_PASARAN[pasaran];
  const totalNeptu   = neptHari + neptPasaran;

  document.getElementById('weton-nama').textContent    = `${namaHari} ${pasaran}`;
  document.getElementById('hari-jawa').textContent     = namaHari;
  document.getElementById('pasaran').textContent       = pasaran;
  document.getElementById('neptu-hari').textContent    = neptHari;
  document.getElementById('neptu-pasaran').textContent = neptPasaran;
  document.getElementById('total-neptu').textContent   = totalNeptu;
}

// Jalankan langsung & ulangi tiap 1 detik
tick();
setInterval(tick, 1000);