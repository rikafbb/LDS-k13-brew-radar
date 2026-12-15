# Kenapa Brew Radar — v1

Manajer kedai perlu menentukan jumlah unit produk prioritas yang disiapkan di setiap cabang untuk tujuh hari ke depan. Brew Radar menghubungkan riwayat penjualan, perubahan antarminggu, prediksi, dan simulasi persediaan dalam satu dashboard.

## Pilihan dan alternatif

| Pilihan | Kapan cocok | Batasan |
|---|---|---|
| Laporan penjualan dari kasir | Untuk memeriksa angka aktual dan operasional harian langsung di sistem kasir | Kemampuan prediksi dan saran persediaan bergantung pada sistem yang dipakai |
| Spreadsheet dengan pivot | Untuk satu cabang, periode pendek, atau saat tim perlu mengoreksi data secara manual | Evaluasi model dan pembaruan lintas cabang memerlukan langkah tambahan |
| Brew Radar | Untuk membandingkan beberapa cabang dan menguji saran penyiapan unit setiap minggu | Butuh data penjualan yang bisa diperbarui dan batas kapasitas agar saran dapat dipakai secara operasional |

Alternatif di atas membandingkan pendekatan umum. Bukti uji produk sejenis dan tautan hasil riset masih perlu ditambahkan setelah tim meninjau produk yang dipilih.

## Batas data dan kriteria keputusan

Workbook historis mencatat 149.116 baris penjualan dari tiga cabang. Setiap ID transaksi unik. Analisis bundling membutuhkan sumber yang menghubungkan beberapa produk dengan satu pesanan.

Saat evaluasi model, bandingkan galat dengan cara yang sederhana, seperti penjualan pada hari yang sama minggu sebelumnya. Jika model tidak memberi perbaikan yang bisa dibuktikan, gunakan baseline. Jika kapasitas aktual belum tersedia, beri label saran sebagai simulasi.

Rincian pengguna dan empat pertanyaan ada di [keputusan dan pertanyaan analitik](01-riset/keputusan-dan-pertanyaan.md).

Draf disiapkan dengan Codex. Tinjauan anggota dan verifikasi alternatif masih diperlukan.
