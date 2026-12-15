# Verifikasi paket Brew Radar

Kami memakai bantuan Codex untuk menguji ZIP repo dari direktori bersih pada 15 Desember 2026. Node.js 26.14.0 menjalankan test/integration.mjs. Pengujian memuat 149.116 transaksi, menjalankan delapan SQL, dan memeriksa prediksi, rencana stok, rollback, deduplikasi, pemisahan proyek, dan pembaruan terjadwal. Mode peninjauan menerima satu proyek tanpa akses ubah data.

Sel kode notebook dieksekusi ulang melalui Python lokal dengan ZIP sebagai masukan. Semua sel lulus, termasuk empat pembaruan historis dan 36 evaluasi ulang. Catatan ini mencakup pengujian ZIP lokal. Untuk bukti Run all di Colab, lihat [uji produksi dan Colab](verifikasi-produksi-colab.md).

Uji antarmuka di Chrome mencakup navigasi desktop dan viewport 390 piksel, pemilihan produk, dan kapasitas stok. Kami mencatat hasil verifikasi URL publik di [uji produksi dan Colab](verifikasi-produksi-colab.md). Tinjauan anggota dan percobaan README oleh orang di luar tim masih perlu kami catat.
