# Verifikasi paket Brew Radar

Pengujian dijalankan Codex pada 15 Desember 2026 dalam direktori bersih dengan paket ZIP repo. Node.js 26.14.0 menjalankan test/integration.mjs. Pengujian memuat 149.116 transaksi, menjalankan delapan SQL, dan memeriksa prediksi, rencana stok, rollback, deduplikasi, pemisahan proyek, dan pembaruan terjadwal. Mode peninjauan menerima satu proyek tanpa akses ubah data.

Sel kode notebook dieksekusi ulang melalui Python lokal dengan ZIP sebagai masukan. Semua sel lulus, termasuk empat pembaruan historis dan 36 evaluasi ulang. Lingkungan Colab belum diuji.

Uji antarmuka di Chrome mencakup navigasi desktop dan viewport 390 piksel, pemilihan produk, dan kapasitas stok. Review manusia, percobaan README oleh orang di luar tim, dan verifikasi URL publik masih perlu dicatat.
