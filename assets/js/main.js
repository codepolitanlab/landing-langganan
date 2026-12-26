// Harga langganan. Untuk mengubah harga, cukup ganti angka di sini.
// Harga 1 bulan juga tertulis di index.html sebagai tampilan awal.
// usulan: true menampilkan catatan "Harga usulan, belum disetujui" di sebelah tab.
const PAKET = [
  { per: 'untuk 1 bulan', bulan: 1, basic: 65000, pro: 95000, usulan: false },
  { per: 'untuk 6 bulan', bulan: 6, basic: 305000, pro: 445000, usulan: true },
  { per: 'untuk 1 tahun', bulan: 12, basic: 545000, pro: 795000, usulan: true }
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
    const hemat = PAKET[0][jenis] * p.bulan - p[jenis];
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
