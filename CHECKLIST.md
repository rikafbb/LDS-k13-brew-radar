# Checklist Brew Radar

Kami mencatat status per 15 Desember 2026. [P8](https://atlas.stdsquare.com/tambahan/lab-sains-data/p8/#1) · [TK1](https://atlas.stdsquare.com/tambahan/lab-sains-data/tk1/) · [TK2](https://atlas.stdsquare.com/tambahan/lab-sains-data/tk2/) · [TK3](https://atlas.stdsquare.com/tambahan/lab-sains-data/tk3/) · [Tugas Besar](https://atlas.stdsquare.com/tambahan/lab-sains-data/tb/)

## P8 dan TK1

- [x] Pengguna, keputusan mingguan, empat pertanyaan, pilihan dan ambang tercatat.
- [x] Lima kandidat diperiksa. Kaggle, hari libur, dan cuaca dipilih. Dataset utama tetap Coffee Shop Sales.
- [x] Sampel 100 baris, kamus, asal-usul data, serta data mentah lokal tersedia. Versi terbaru Git tidak melacak workbook penuh. Salinan lama masih ada di riwayat.
- [x] README, Papan Status, catatan AI, panduan agen, dokumen harness dan pembanding terdokumentasi.
- [ ] Anggota memeriksa ulang sumber dan satu angka, mencatat kontribusi dan review yang benar-benar dilakukan, serta memeriksa versi harness yang dipakai.
- [ ] Konfirmasi pemantau sudah menerima akses. Uji langsung atau tangkapan layar pembanding sesuai kolom Ideal TK1. Pastikan penggunaan skill dari GitHub dicatat dengan bukti jika menjadi bagian Paket Dasar kelompok.
- [ ] Kumpulkan data mentah melalui kanal yang ditetapkan dosen. Terbitkan release tugas-1 dan tautkan Papan Status ke tag pada snapshot tahap tersebut.

## TK2

- [x] Database SQLite dapat dibuat ulang. ERD dan skrip sesuai.
- [x] Laporan mutu data, lima SQL deskriptif dan tiga SQL diagnostik, CSV hasil serta interpretasi tersedia.
- [x] Impor 149.116 baris diverifikasi dan angka D4 Lower Manhattan cocok dengan dashboard.
- [x] Rekalkulasi independen dari workbook oleh Codex cocok dengan D4. Lower Manhattan tercatat 47.782 transaksi, 71.742 unit, dan USD 230.057,25.

- [ ] Catat pengecekan anggota dari workbook. Terbitkan release tugas-2 sesuai urutan kelas.

## TK3

- [x] Dashboard membaca SQLite. Empat analitik terhubung dalam satu aplikasi.
- [x] Model dan baseline dinilai pada holdout kronologis yang sama. Pemilihan metode memakai periode validasi sebelumnya.
- [x] Rekomendasi numerik, parameter kapasitas dan cadangan, serta simulasi terhadap periode uji tersedia.
- [x] Rekalkulasi independen dari workbook menghasilkan MAE Peppermint Lg 4,625 unit dan baseline 5,0714 unit pada 14 hari uji.
- [ ] Catat pengecekan MAE oleh anggota. Konfirmasi kapasitas jika memakai saran secara operasional. Tinjau dan terbitkan release tugas-3 sesuai jadwal.

## Tugas Besar

- [x] Proyek terpisah per dataset. Form transaksi dan impor CSV tanpa ketergantungan pada Kaggle saat input baru.
- [x] Pemindaian CSV lokal berkala, penolakan batch invalid, penanganan duplikat, log, dan evaluasi ulang setelah perubahan teruji. Dua refresh berturut-turut lulus pada database uji yang terpisah.
- [x] Memo, laporan, slide PDF dan notebook audit disiapkan dari bukti historis.
- [x] Empat pembaruan mingguan direplay dari transaksi asli Kaggle. Keempat batch dan 36 evaluasi ulang terdokumentasi. Ini bukti simulasi historis.
- [ ] Konfirmasi apakah replay historis diterima sebagai bukti pengumpulan. Jika dosen meminta empat minggu penggunaan aktual, kumpulkan log baru selama periode yang ditetapkan.
- [x] Notebook mandiri tanpa workbook lulus seluruh sel Python lokal. Lihat [bukti audit](test/audit-angka.md).
- [x] Notebook lulus Run all di Google Colab. Impor CSV produksi, persistensi setelah reload, dan pemisahan antarbrowser diuji. [Bukti pengujian](test/verifikasi-produksi-colab.md).
- [ ] Minta orang di luar kelompok menguji README. Konfirmasi akses pemantau dan penerimaan replay oleh dosen.
- [x] Uji proyek pribadi mencakup isolasi proyek, penyimpanan setelah reload, validasi, dan kesamaan hasil SQLite browser dengan Node. Tampilan desktop dan ponsel diuji. Empat analitik memiliki navigasi tersendiri dan opsi impor berada di Kelola data.
- [x] Mode peninjauan baca-saja dari satu database demo diuji. Server membatasi proyek dan menolak unggahan pada mode ini.
- [x] [Dashboard HTTPS Cloudflare Pages](https://brew-radar-k13.pages.dev/) tayang dan diuji. Demo Kaggle memakai snapshot historis. Proyek pribadi mendukung impor dan penyimpanan SQLite pada profil browser. Penjadwalan unattended berjalan melalui aplikasi SQLite lokal.
- [x] Release `final` sudah terbit di GitHub. [Lihat release](https://github.com/rikafbb/LDS-k13-brew-radar/releases/tag/final).

## Status pengumpulan di GitHub

Kami memeriksa bahwa GitHub menampilkan release final yang sudah terbit. Tag tugas-1 sampai tugas-3 dan tb-m1 sampai tb-m3 belum ditemukan saat audit. Kami masih perlu mencatat konfirmasi akses pemantau, penerimaan replay oleh dosen, dan uji README oleh pihak luar.