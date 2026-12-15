# Simulasi rekomendasi persediaan

Kami membulatkan prediksi ke atas setelah menambahkan cadangan, lalu membatasi hasilnya sesuai kapasitas per produk per hari. Kapasitas dan cadangan dapat diubah di dasbor. Data historis tidak mencakup stok, umur simpan, atau penjualan yang hilang sehingga simulasi membandingkan rencana dengan unit yang benar-benar tercatat terjual.

Dalam contoh Lower Manhattan, kami mengasumsikan kapasitas 35 unit dan cadangan 5 persen. Untuk Peppermint Lg pada 1 Juli 2023, prediksi 9,25 unit menghasilkan saran 10 unit. Dalam uji 14 hari, estimasi kelebihan dan kekurangan untuk produk itu adalah 30 dan 37 unit. Pembanding baseline tanpa cadangan menghasilkan 22 unit kelebihan dan 49 unit kekurangan. Jika sisa lebih mahal daripada kehilangan penjualan, uji cadangan 0 persen atau pilih baseline. Verifikasi kapasitas nyata sebelum dipakai untuk operasional.

Bukti tersedia di [rencana simulasi](simulasi-rencana.csv) serta [uji historis](simulasi-uji.csv).
