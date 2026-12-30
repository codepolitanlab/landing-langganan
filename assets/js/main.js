// Harga langganan. Untuk mengubah harga, cukup ganti angka di sini.
// Urutannya sama dengan urutan tab. Harga 1 tahun juga tertulis di index.html sebagai tampilan awal.
// Harga 1 bulan harus tetap paling akhir, karena dipakai untuk menghitung hemat.
// usulan: true menampilkan catatan "Harga usulan, belum disetujui" di sebelah tab.
const PAKET = [
  { per: 'untuk 1 tahun', bulan: 12, basic: 545000, pro: 795000, usulan: true },
  { per: 'untuk 6 bulan', bulan: 6, basic: 305000, pro: 445000, usulan: true },
  { per: 'untuk 1 bulan', bulan: 1, basic: 65000, pro: 95000, usulan: false }
];

const rupiah = (n) => 'Rp' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');

function tampilkanHarga(pilihan) {
  const p = PAKET[pilihan];
  document.querySelectorAll('[data-durasi]').forEach((tombol) => {
    tombol.setAttribute('aria-pressed', String(Number(tombol.dataset.durasi) === pilihan));
  });
  document.querySelectorAll('[data-per]').forEach((el) => { el.textContent = p.per; });
  document.querySelector('[data-usulan]').hidden = !p.usulan;
  ['basic', 'pro'].forEach((jenis) => {
    const hemat = PAKET[PAKET.length - 1][jenis] * p.bulan - p[jenis];
    document.querySelector(`[data-total="${jenis}"]`).textContent = rupiah(p[jenis]);
    document.querySelector(`[data-info="${jenis}"]`).textContent = p.bulan === 1
      ? 'Cocok untuk mencoba dulu.'
      : `Sekitar Rp${Math.round(p[jenis] / p.bulan / 1000)} ribu per bulan. Hemat ${rupiah(hemat)}.`;
  });
}

document.querySelectorAll('[data-durasi]').forEach((tombol) => {
  tombol.addEventListener('click', () => tampilkanHarga(Number(tombol.dataset.durasi)));
});

// Baris kelas yang bisa digeser dengan tombol panah
document.querySelectorAll('[data-rak]').forEach((rak) => {
  const isi = rak.querySelector('.shelf');
  const kiri = rak.querySelector('[data-geser="kiri"]');
  const kanan = rak.querySelector('[data-geser="kanan"]');
  const perbarui = () => {
    kiri.hidden = isi.scrollLeft < 4;
    kanan.hidden = isi.scrollLeft + isi.clientWidth > isi.scrollWidth - 4;
  };
  const geser = (arah) => {
    const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
    isi.scrollBy({ left: arah * isi.clientWidth, behavior: tenang ? 'auto' : 'smooth' });
  };
  kiri.addEventListener('click', () => geser(-1));
  kanan.addEventListener('click', () => geser(1));
  isi.addEventListener('scroll', perbarui, { passive: true });
  addEventListener('resize', perbarui);
  perbarui();
});

// Animasi mockup terdiri dari banyak bagian berdurasi 20 detik yang harus mulai bersamaan
function samakanAnimasi() {
  document.querySelectorAll('#platform, #jalur, #uji').forEach((section) => {
    const animasi = section.getAnimations({ subtree: true })
      .filter((a) => a.startTime !== null && a.effect.getTiming().duration === 20000);
    const awal = Math.min(...animasi.map((a) => a.startTime));
    animasi.forEach((a) => { a.startTime = awal; });
  });
}
addEventListener('load', () => requestAnimationFrame(samakanAnimasi));

// Menu untuk ponsel dan tablet
const tombolMenu = document.querySelector('.menu');
const menu = document.getElementById('menu-utama');
function aturMenu(terbuka) {
  menu.classList.toggle('buka-menu', terbuka);
  tombolMenu.setAttribute('aria-expanded', String(terbuka));
  tombolMenu.setAttribute('aria-label', terbuka ? 'Tutup menu' : 'Buka menu');
}
tombolMenu.addEventListener('click', () => aturMenu(tombolMenu.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) aturMenu(false); });
document.addEventListener('click', (e) => { if (!e.target.closest('#navbar')) aturMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && tombolMenu.getAttribute('aria-expanded') === 'true') { aturMenu(false); tombolMenu.focus(); }
});

// Animasi hero dan mockup digambar dengan ukuran tetap, lalu diperkecil mengikuti lebar layar.
// Angka pertama adalah lebar bagian yang tampil di tablet, angka kedua di ponsel.
const ponsel = matchMedia('(max-width: 767px)');
const LEBAR = { mosaik: [1160, 696], mockup: [684, 652] };
function aturSkala() {
  Object.entries(LEBAR).forEach(([kelas, [tablet, hp]]) => {
    document.querySelectorAll('.' + kelas).forEach((el) => {
      el.style.setProperty('--skala', el.clientWidth / (ponsel.matches ? hp : tablet));
    });
  });
}
addEventListener('resize', aturSkala);
aturSkala();
