# Kenapa Brew Radar — v1

Manajer kedai perlu menentukan jumlah unit produk prioritas yang disiapkan di setiap cabang untuk tujuh hari ke depan. Brew Radar menghubungkan riwayat penjualan, perubahan antarminggu, prediksi, dan simulasi persediaan dalam satu dashboard.

## Pilihan dan alternatif

| Pilihan | Kapan cocok | Batasan |
|---|---|---|
| Laporan penjualan dari kasir | Untuk memeriksa angka aktual dan operasional harian langsung di sistem kasir | Kemampuan prediksi dan saran persediaan bergantung pada sistem yang dipakai |
| Spreadsheet dengan pivot | Untuk satu cabang, periode pendek, atau saat tim perlu mengoreksi data secara manual | Evaluasi model dan pembaruan lintas cabang memerlukan langkah tambahan |
| Brew Radar | Untuk membandingkan beberapa cabang dan menguji saran penyiapan unit setiap minggu | Butuh data penjualan yang bisa diperbarui dan batas kapasitas agar saran dapat dipakai secara operasional |

Alternatif di atas membandingkan pendekatan umum. Perbandingan dokumentasi resmi tercatat di bagian Bukti pembanding.

## Batas data dan kriteria keputusan

Workbook historis mencatat 149.116 baris penjualan dari tiga cabang. Setiap ID transaksi unik. Analisis bundling membutuhkan sumber yang menghubungkan beberapa produk dengan satu pesanan.

Saat evaluasi model, bandingkan galat dengan cara yang sederhana, seperti penjualan pada hari yang sama minggu sebelumnya. Jika model tidak memberi perbaikan yang bisa dibuktikan, gunakan baseline. Jika kapasitas aktual belum tersedia, beri label saran sebagai simulasi.

Rincian pengguna dan empat pertanyaan ada di [keputusan dan pertanyaan analitik](01-riset/keputusan-dan-pertanyaan.md).

Draf disiapkan dengan Codex. Tinjauan anggota dan uji produk secara langsung masih diperlukan.

## Bukti pembanding

- [Square for Retail](https://squareup.com/help/us/en/article/8652-troubleshoot-sell-through-reports) mendokumentasikan rasio produk terjual, kecepatan penjualan, dan prediksi stok. Ini relevan saat kedai sudah memakai Square dan rutin mencatat persediaan. Penilaian berdasarkan dokumentasi resmi. Akses akun berbayar dan pengujian langsung belum dilakukan.
- [Dashboard Excel dengan PivotTable dan PivotChart](https://support.microsoft.com/en-us/excel/create-and-share-a-dashboard-with-excel-and-microsoft-groups) memberi cara untuk meringkas data serta membuat grafik yang bisa difilter. Ini cocok untuk eksplorasi cepat. Evaluasi prediksi dan pengujian rekomendasi membutuhkan proses tambahan. Penilaian berdasarkan panduan resmi.

## Pembaruan TK2 dan TK3

SQLite memungkinkan database dibangun ulang dari workbook lokal dan query dipakai ulang pada dashboard. Hasil audit memuat 149.116 baris valid. Bukti query dan interpretasi ada di sql/hasil dan sql/tafsiran.md. Dengan data kecil dan satu cabang, PivotTable tetap bisa cukup cepat untuk eksplorasi.

Model sederhana membandingkan rata-rata hari sejenis dengan baseline satu minggu. Pada holdout historis, MAE sembilan produk-cabang dilaporkan per kombinasi. Kapasitas dalam rekaman simulasi harus diganti dengan batas nyata sebelum rekomendasi dipakai untuk operasi. Tidak ada biaya server untuk menjalankan prototipe pada komputer dengan Node.js dan ruang penyimpanan sendiri. Deployment bersama dan kebutuhan dukungan belum diberi harga. Evaluasi biaya ini dibuat 15 Desember 2026. Keputusan final masih perlu bukti operasional beberapa minggu.
