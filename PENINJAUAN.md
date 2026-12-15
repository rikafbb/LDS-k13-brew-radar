# Peninjauan Tugas Besar

Mode peninjauan menayangkan empat bagian analitik dari satu proyek demo dalam database SQLite. Laporan tetap membaca database saat halaman diminta. Formulir impor, data operasional proyek lain, dan riwayat nama berkas impor tidak tersedia untuk peninjau.

1. Siapkan salinan aplikasi dan database baru yang hanya memuat Coffee Shop Sales milik proyek demo.
2. Muat data demo menggunakan perintah README. Catat ID yang dikembalikan ketika proyek dibuat.
3. Pilih host, tentukan URL HTTPS, dan jalankan Node.js melalui pengelola proses. Isi BREW_REVIEW_ORIGIN, BREW_REVIEW_PROJECT, dan BREW_DB. Teruskan permintaan dari reverse proxy ke alamat lokal server dengan header Host dari origin yang dipilih.
4. Uji URL dari perangkat lain. Cek bahwa keempat bagian terbuka, halaman peninjauan tidak menawarkan impor, serta angka cabang cocok dengan bukti SQL. Pasang URL pada README setelah berhasil.
5. Untuk data baru yang boleh dibagikan, perbarui database demo lewat proses lokal yang berwenang. Mode peninjauan bersifat baca dan tidak memindai folder impor sendiri.

Mode peninjauan tidak memberi akun individual untuk pengguna publik. Pengguna independen mengimpor data sendiri melalui instalasi lokal masing-masing. Pengujian aplikasi membuktikan pembatasan server peninjauan di localhost. Domain, host, dan sertifikat HTTPS belum dipasang pada repo ini.

## Cloudflare Pages

[Cloudflare Pages](https://brew-radar-k13.pages.dev/) memuat dua alur. Demo Kaggle membaca ringkasan SQLite yang diterbitkan sebagai aset. Proyek pribadi memakai SQLite WebAssembly dan IndexedDB di perangkat pengguna. Tidak ada API untuk mengirim transaksi pribadi. Rahasia, workbook, dan database tidak masuk dalam arsip web.

```powershell
node etl/export-review.mjs data/mentah/brew-radar.sqlite 1 work/cloudflare-web
```

Publikasikan isi folder hasil melalui Direct Upload di proyek Pages yang sama. Uji pilihan cabang demo, pembuatan dua proyek pribadi, impor, reload, serta simulasi. Untuk pembaruan scheduled yang berjalan saat browser ditutup, jalankan pipeline folder masuk di server lokal. Ekspor dan deploy ulang jika ingin memperbarui snapshot publik Kaggle.
