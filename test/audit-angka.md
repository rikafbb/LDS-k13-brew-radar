# Audit ulang angka dari workbook

Pada 15 Desember 2026, kami memakai bantuan Codex untuk membaca XML workbook Coffee Shop Sales dengan Python di luar skrip ETL aplikasi. Semua 149.116 ID diuji unik. Total penjualan per cabang dicocokkan langsung dengan CSV D4.

- Lower Manhattan: 47.782 transaksi, 71.742 unit, pendapatan bruto USD 230.057,25.
- Peppermint Lg di Lower Manhattan pada 17–30 Juni: 14 hari uji. MAE model 4,625 unit dan MAE baseline 5,0714285714 unit dihitung ulang dari penjualan harian. Model memakai empat hari sejenis sebelumnya, sedangkan baseline memakai satu.
- Cloudflare: respons demo memuat 149.116 transaksi dari tiga cabang untuk 1 Januari–30 Juni 2023.
- Notebook mandiri memuat ringkasan agregat dan menjalankan kembali tiga pemeriksaan. Tidak membutuhkan unggah workbook atau data pribadi.

Kami mencatat pekerjaan ini sebagai audit teknis dengan bantuan Codex. Pengecekan langsung anggota dan uji README oleh pemeriksa luar tetap kami catat terpisah.
