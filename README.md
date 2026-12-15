# Brew Radar

Kami dari Kelompok K13 mengembangkan Brew Radar untuk membantu manajer kedai kopi memperkirakan berapa unit produk prioritas yang perlu disiapkan tiap cabang untuk tujuh hari ke depan. Kami menyatukan penjualan, perubahan antarminggu, prediksi, dan simulasi persediaan dalam satu dashboard.

[Dashboard online](https://brew-radar-k13.pages.dev/) · [Panduan CSV](PANDUAN-CSV.md) · [Papan Status](PAPAN-STATUS.md) · [Release final](https://github.com/rikafbb/LDS-k13-brew-radar/releases/tag/final)

## Cara memakai dashboard

Di [Brew Radar](https://brew-radar-k13.pages.dev/), pilih **Maven Roasters · Demo** untuk menjelajahi data historis kami. Pilih cabang, buka salah satu dari empat analitik, lalu coba ubah kapasitas dan cadangan di **Rencana stok**.

Untuk memakai data sendiri, pilih **Pakai data sendiri → Buat proyek → Impor ke proyek ini**. Pilih mata uang proyek, lalu gunakan [template CSV](data/template/template.csv) atau mulai dari [contoh yang telah diuji](data/template/contoh.csv). Dashboard web bisa digunakan tanpa Node.js atau akun GitHub.

Kami memproses transaksi proyek pribadi dengan SQLite di browser dan menyimpannya di IndexedDB dalam profil browser yang sama. Berkas CSV pengguna tidak dikirim ke Cloudflare. Pakai profil browser terpisah jika memakai komputer bersama. Unduh cadangan CSV sebelum mengganti perangkat atau menghapus data situs. Delapan kolom wajib, aturan ID, harga, dan tanggal tersedia di [panduan CSV](PANDUAN-CSV.md).

## Pertanyaan kami

| Analitik | Pertanyaan yang kami jawab | Keluaran |
|---|---|---|
| **Deskriptif** | Berapa unit dan pendapatan menurut cabang, produk, serta waktu? | Ringkasan penjualan, produk terlaris, dan peta jam ramai |
| **Diagnostik** | Produk dan slot waktu mana yang paling berkontribusi pada perubahan penjualan antarminggu? | Perbandingan kategori, slot waktu, dan hari teramati |
| **Prediktif** | Berapa unit produk prioritas yang diperkirakan terjual setiap hari selama tujuh hari berikutnya? | Prediksi per produk serta MAE model dan baseline |
| **Preskriptif** | Berapa unit yang sebaiknya disiapkan dengan kapasitas yang tersedia? | Simulasi unit, cadangan, dan dampak terhadap kelebihan serta kekurangan |

Kami menafsirkan perbedaan antarperiode sebagai petunjuk untuk diperiksa. Untuk prediksi, kami membandingkan rata-rata penjualan hari sejenis dengan baseline hari yang sama minggu sebelumnya pada periode uji kronologis. Saran stok kami beri label simulasi selama kapasitas aktual belum tersedia. Lihat [keputusan dan pertanyaan analitik](01-riset/keputusan-dan-pertanyaan.md).

## Sumber dan batas data

Kami memakai [Coffee Shop Sales dari Kaggle](https://www.kaggle.com/datasets/keremkarayaz/coffee-shop-sales). Workbook mencakup 149.116 baris dan 11 kolom di tiga cabang New York dari 1 Januari sampai 30 Juni 2023. Kami menghitung pendapatan bruto sebagai `transaction_qty × unit_price`.

Kami mendokumentasikan [asal-usul data](README_data.md), [inventaris sumber](01-riset/sumber-data.md), [rencana data](01-riset/rencana-data.md), dan [kamus kolom](kamus-data.md). Repo versi terbaru menyimpan sampel 100 baris. Workbook lengkap disimpan lokal. Di workbook, setiap ID transaksi unik, sehingga kami belum dapat mengukur pembelian beberapa produk dalam satu pesanan. Prediksi memakai unit terjual. Permintaan yang tidak tercatat saat stok habis tidak dapat kami ukur dari data ini.

## Bukti per tahap

| Tahap | Berkas yang kami siapkan |
|---|---|
| **P8 / TK1** | [Keputusan dan pertanyaan](01-riset/keputusan-dan-pertanyaan.md), [rencana data](01-riset/rencana-data.md), [verifikasi sumber](01-riset/sumber-data.md), [alasan pemilihan proyek](KENAPA-KAMI.md) |
| **TK2** | [ERD dan skema SQLite](skema/erd.md), [laporan mutu](laporan-mutu-data.md), [lima query deskriptif dan tiga diagnostik](sql/), [hasil dan tafsiran](sql/tafsiran.md) |
| **TK3** | [Evaluasi prediksi](model/hasil-evaluasi.md), [simulasi persediaan](preskriptif/rekomendasi.md), [audit angka](test/audit-angka.md) |
| **Tugas Besar** | [Bukti pembaruan](log/pembaruan.md), [verifikasi produksi dan Colab](test/verifikasi-produksi-colab.md), [memo](memo-keputusan.pdf), [laporan](laporan.pdf), [slide](presentasi.pdf), [notebook verifikasi](notebook/verifikasi-colab.ipynb) |

Release `final` sudah terbit. Kami mencatat verifikasi yang masih terbuka secara terpisah di [checklist](CHECKLIST.md), termasuk penerimaan replay historis dan uji oleh orang di luar kelompok. Lihat [pembagian peran kami](00-admin/anggota.md) serta [catatan penggunaan AI](LOG-AI.md).

## Jalankan dashboard lokal

Kami menyediakan versi Node.js untuk memuat workbook dan menjalankan pembaruan berkala dari folder masuk. Pasang Node.js 24 atau lebih baru dan jalankan dari root repo. Pengguna Windows juga dapat menjalankan `BUKA-DASHBOARD.cmd`.

```powershell
node dashboard/server.mjs
```

Buka [dashboard lokal](http://127.0.0.1:3476). Buat proyek, pilih mata uang, lalu impor CSV atau masukkan transaksi. Impor ulang identik tidak menambah total. Baris invalid atau ID lama dengan isi berbeda membatalkan seluruh batch dan tercatat sebagai peringatan.

### Bangun database historis dari awal

```powershell
New-Item -ItemType Directory -Force data/mentah
./etl/ekspor-xlsx.ps1 -Workbook "C:/lokasi/Coffee Shop Sales.xlsx" -OutputCsv "data/mentah/coffee.csv"
node etl/cli.mjs create "Maven Roasters" USD
node etl/cli.mjs import data/mentah/coffee.csv 1
node etl/evidence.mjs data/mentah/brew-radar.sqlite 1 .
node dashboard/server.mjs
```

Gunakan ID yang dikembalikan oleh perintah `create`. Pada database kosong, proyek pertama mendapat ID 1. Prediksi memerlukan setidaknya 56 hari kalender per cabang dan observasi hari sejenis yang cukup.

### Pembaruan terjadwal dan pengujian

Letakkan CSV baru di `data/masuk/<id-proyek>/`. Server memindai folder setiap 15 menit selama berjalan. Pada halaman **Kelola data**, pilih **Periksa sekarang** untuk memindai segera. Untuk menjalankan pemindaian ketika browser ditutup, gunakan penjadwal di komputer yang menyimpan database dengan perintah `node etl/cli.mjs refresh` dari root repo.

```powershell
node etl/cli.mjs export-log 1 data/mentah/log-impor.json
node test/integration.mjs data/mentah/coffee.csv
node test/browser-sqlite.mjs data/mentah/coffee.csv
node etl/replay.mjs data/mentah/coffee.csv log/replay
```

Kami mengulang empat batch mingguan transaksi asli dari Kaggle dalam satu sesi pengujian. Sistem memasukkan 33.059 transaksi dan menghasilkan 36 evaluasi ulang. Bukti tersebut kami catat sebagai replay historis. Notebook verifikasi sudah lulus **Run all** di Google Colab dan bisa dijalankan tanpa workbook tambahan. [Bukti pengujian](test/verifikasi-produksi-colab.md) · [Cara membangun versi Cloudflare](PENINJAUAN.md)
