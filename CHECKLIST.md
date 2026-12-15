# Checklist Brew Radar

Pemeriksaan 15 Desember 2026. [P8](https://atlas.stdsquare.com/tambahan/lab-sains-data/p8/#1) · [TK1](https://atlas.stdsquare.com/tambahan/lab-sains-data/tk1/) · [TK2](https://atlas.stdsquare.com/tambahan/lab-sains-data/tk2/) · [TK3](https://atlas.stdsquare.com/tambahan/lab-sains-data/tk3/) · [Tugas Besar](https://atlas.stdsquare.com/tambahan/lab-sains-data/tb/)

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
- [ ] Anggota mengecek ulang angka langsung dari workbook. Terbitkan release tugas-2 sesuai urutan kelas.

## TK3

- [x] Dashboard membaca SQLite. Empat analitik terhubung dalam satu aplikasi.
- [x] Model dan baseline dinilai pada holdout kronologis yang sama. Pemilihan metode memakai periode validasi sebelumnya.
- [x] Rekomendasi numerik, parameter kapasitas dan cadangan, serta simulasi terhadap periode uji tersedia.
- [ ] Konfirmasi kapasitas operasional jika rekomendasi akan digunakan di kedai dan catat satu hitung MAE yang diverifikasi anggota.
- [ ] Peninjauan paket dan release tugas-3 sesuai jadwal.

## Tugas Besar

- [x] Proyek terpisah per dataset. Form transaksi dan impor CSV tanpa ketergantungan pada Kaggle saat input baru.
- [x] Pemindaian CSV lokal berkala, penolakan batch invalid, penanganan duplikat, log, dan evaluasi ulang setelah perubahan teruji. Dua refresh berturut-turut lulus pada database uji yang terpisah.
- [x] Memo, laporan, slide PDF dan notebook audit disiapkan dari bukti historis.
- [x] Empat pembaruan mingguan direplay dari transaksi asli Kaggle. Keempat batch dan 36 evaluasi ulang terdokumentasi. Ini bukti simulasi historis.
- [ ] Konfirmasi apakah replay historis diterima sebagai bukti pengumpulan. Jika dosen meminta empat minggu penggunaan aktual, kumpulkan log baru selama periode yang ditetapkan.
- [ ] Uji README oleh orang di luar kelompok dan jalankan notebook di Colab. Minta dosen atau pemantau membuka tautan yang telah terbit.
- [x] Tampilan desktop dan ponsel diuji. Empat analitik memiliki navigasi tersendiri dan opsi impor berada di Kelola data.
- [x] Mode peninjauan baca-saja dari satu database demo diuji. Server membatasi proyek dan menolak unggahan pada mode ini.
- [x] [Dashboard HTTPS Cloudflare Pages](https://brew-radar-k13.pages.dev/) tayang dan diuji. Versi publik memakai snapshot historis baca-saja. Impor, penyimpanan, dan pembaruan terjadwal tetap dijalankan melalui aplikasi SQLite lokal.
- [ ] Lengkapi evaluasi akhir dan memo setelah beberapa minggu, lalu terbitkan tag titik cek dan release final sesuai jadwal dosen.
