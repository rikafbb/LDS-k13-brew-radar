# LDS-k13-brew-radar

[Papan Status](PAPAN-STATUS.md) · [Asal-usul data](README_data.md) · [Inventaris sumber](01-riset/sumber-data.md) · [Rencana data](01-riset/rencana-data.md)

# ☕ brew-radar
### Turning Coffee Transactions into Business Insights

*brew-radar* merupakan proyek analisis data yang berfokus pada eksplorasi histori transaksi penjualan kedai kopi untuk menghasilkan insight dan rekomendasi bisnis berbasis data.

Proyek ini bertujuan membantu pemilik atau manajer kedai kopi memahami pola penjualan, mengidentifikasi performa produk, memetakan waktu operasional dengan aktivitas transaksi tertinggi, serta memperkirakan kebutuhan persediaan produk prioritas.

---

## 1. Background

Operasional kedai kopi sering kali masih mengandalkan perkiraan atau kebiasaan dalam menentukan strategi penjualan dan pengelolaan operasional. Padahal, histori transaksi menyimpan informasi penting yang dapat dimanfaatkan untuk memahami perilaku pembelian pelanggan.

Tanpa analisis data yang terstruktur, kedai kopi berpotensi menghadapi beberapa permasalahan, seperti:

•⁠  ⁠Kesulitan menentukan produk yang memiliki kontribusi terbesar terhadap penjualan dan pendapatan.
•⁠  ⁠Pengelolaan stok dan tenaga kerja yang belum optimal berdasarkan pola jam ramai dan jam sepi.
•⁠  ⁠Kurangnya pemahaman mengenai hubungan harga produk dengan volume pembelian.
•⁠  ⁠Belum optimalnya pemanfaatan pola pembelian pelanggan untuk mengembangkan paket bundling.

Melalui *brew-radar*, histori transaksi diolah menjadi informasi yang dapat mendukung pengambilan keputusan operasional dan strategi penjualan secara lebih terukur.

## 2. Project Objectives

Proyek ini memiliki tiga fokus analisis utama:

### 2.1 Menu Optimization
Mengidentifikasi kategori dan produk berdasarkan kuantitas penjualan serta kontribusi pendapatan untuk mengetahui produk unggulan, produk pelengkap, dan produk dengan performa penjualan terendah.

### 2.2 Peak Hours Analysis
Menganalisis distribusi transaksi berdasarkan waktu, tanggal, hari, dan lokasi cabang untuk mengidentifikasi periode dengan aktivitas transaksi tertinggi maupun terendah.

### 2.3 Perencanaan persediaan

Manajer menentukan jumlah unit produk prioritas yang perlu disiapkan per cabang untuk tujuh hari berikutnya. Analisis bundling menunggu sumber dengan ID pesanan yang menghubungkan beberapa produk.

## 3. Research Questions

1. **Deskriptif.** Berapa unit dan pendapatan menurut cabang, produk, dan waktu?
2. **Diagnostik.** Produk dan slot waktu mana yang paling berkontribusi terhadap perubahan penjualan antarminggu?
3. **Prediktif.** Berapa unit produk prioritas yang diperkirakan terjual setiap hari selama tujuh hari berikutnya?
4. **Preskriptif.** Berapa unit yang sebaiknya disiapkan dengan kapasitas yang tersedia?

Baca [keputusan dan pertanyaan analitik](01-riset/keputusan-dan-pertanyaan.md) untuk pemetaan bukti.

## 4. Dataset

Proyek ini menggunakan dataset *Coffee Shop Sales* yang bersumber dari Kaggle.

| Informasi | Keterangan |
|---|---|
| Dataset | Coffee Shop Sales |
| Author | keremkarayaz |
| Platform | Kaggle |
| Jumlah data | 149.116 baris |
| Jumlah atribut | 11 kolom |
| Jenis data | Transaksi penjualan |

*Dataset Source:*  
https://www.kaggle.com/datasets/keremkarayaz/coffee-shop-sales

### Data Attributes

Dataset terdiri dari 11 atribut utama:

| Atribut | Deskripsi |
|---|---|
| transaction_id | Identitas transaksi |
| transaction_date | Tanggal transaksi |
| transaction_time | Waktu transaksi |
| transaction_qty | Jumlah produk yang dibeli |
| store_id | Identitas cabang |
| store_location | Lokasi cabang |
| product_id | Identitas produk |
| unit_price | Harga satuan produk |
| product_category | Kategori produk |
| product_type | Jenis produk |
| product_detail | Detail produk |

### Revenue Calculation

Perhitungan pendapatan produk menggunakan rumus:

⁠ Revenue = transaction_qty × unit_price ⁠

## 5. Analytical Methods

Pendekatan analisis yang direncanakan dalam proyek ini meliputi:

| Analytical Focus | Methods |
|---|---|
| Data Exploration | Exploratory Data Analysis (EDA) |
| Menu Performance | Sales & Revenue Analysis |
| Peak Hours | Temporal Analysis |
| Price & Volume | Descriptive Statistics & Distribution Analysis |
| Demand Forecast | Baseline musiman dan perbandingan MAE |
| Stock Planning | Simulasi jumlah unit dengan batas kapasitas |

Pemilihan metode akan disesuaikan dengan karakteristik dataset dan hasil eksplorasi data.

## 6. Expected Outcomes

Hasil yang diharapkan dari proyek brew-radar meliputi:

•⁠  ⁠*Product Insights:* Identifikasi produk unggulan dan produk dengan performa penjualan rendah.
•⁠  ⁠*Operational Insights:* Informasi pola jam ramai dan jam sepi untuk mendukung pengaturan operasional.
•⁠  ⁠*Pricing Insights:* Pemahaman mengenai distribusi harga dan volume pembelian berdasarkan kategori produk.
- **Saran persediaan.** Simulasi jumlah unit yang disiapkan per cabang.

Hasil analisis diharapkan dapat menjadi dasar pertimbangan dalam menentukan strategi penjualan dan pengelolaan operasional kedai kopi.

## 7. Repository Structure

Repository disusun secara terstruktur untuk memisahkan administrasi, dokumentasi riset, dan pengelolaan data.

⁠ text
LDS-k13-brew-radar/
│
├── 00-admin/
│   └── anggota.md
│
├── 01-riset/
│   ├── keputusan-dan-pertanyaan.md
│   ├── sumber-data.md
│   └── kamus-data.md
│
├── data/
│   └── sample/
│       └── coffee-shop-sales-sampel.csv
│
├── .gitignore
├── AGENTS.md
├── HARNESS.md
├── KENAPA-KAMI.md
├── LOG-AI.md
├── README.md
└── SKILL-TERPASANG.md
 ⁠

*Keterangan direktori:*

| Direktori / File | Fungsi |
|---|---|
| ⁠ 00-admin/ ⁠ | Dokumentasi administrasi dan anggota kelompok |
| ⁠ 01-riset/ ⁠ | Dokumentasi riset, sumber data, pertanyaan analitik, dan kamus data |
| ⁠ data/sample/ ⁠ | Penyimpanan sampel dataset untuk kebutuhan pengembangan |
| ⁠ AGENTS.md ⁠ | Panduan kerja agen dalam repository |
| ⁠ HARNESS.md ⁠ | Dokumentasi lingkungan dan alur kerja proyek |
| ⁠ KENAPA-KAMI.md ⁠ | Dokumentasi alasan dan dasar pemilihan proyek |
| ⁠ LOG-AI.md ⁠ | Pencatatan penggunaan AI |
| ⁠ SKILL-TERPASANG.md ⁠ | Dokumentasi skill yang digunakan |
| ⁠ README.md ⁠ | Dokumentasi utama proyek |

Lihat [kamus data](kamus-data.md) untuk definisi kolom.

## 8. Data Governance

Pengelolaan data dalam repository dilakukan dengan memperhatikan keamanan, transparansi, dan keteraturan dokumentasi.

Ketentuan pengelolaan data:

•⁠  ⁠Hanya menyimpan sampel dataset yang diperlukan di repository.
•⁠  ⁠Mendokumentasikan struktur, tipe, dan definisi atribut dalam kamus data.
•⁠  ⁠Menyimpan dataset mentah secara lokal dan tidak mengunggahnya ke repository.
•⁠  ⁠Mengecualikan file ⁠ .env ⁠, kredensial, dan data sensitif melalui ⁠ .gitignore ⁠.
•⁠  ⁠Menjaga konsistensi struktur dan penamaan file.
•⁠  ⁠Mendokumentasikan perubahan serta kontribusi anggota kelompok.
•⁠  ⁠Mencatat penggunaan AI secara transparan melalui ⁠ LOG-AI.md ⁠.

## 9. Team & Collaboration

Proyek *brew-radar* dikembangkan secara kolaboratif oleh anggota kelompok K13.

Setiap anggota berkontribusi dalam proses riset, pengelolaan data, pengolahan dan analisis, dokumentasi, serta pengembangan hasil proyek.

Pembagian tugas, tanggung jawab, dan kontribusi masing-masing anggota didokumentasikan dalam direktori ⁠ 00-admin/ ⁠.

## 10. Project Roadmap

Pengembangan proyek dilakukan secara bertahap melalui beberapa tahapan:

| Tahap | Aktivitas |
|---|---|
| 01 | Project Setup & Research |
| 02 | Dataset Understanding & Data Preparation |
| 03 | Data Cleaning & Preprocessing |
| 04 | Exploratory Data Analysis |
| 05 | Analytical Modeling & Market Basket Analysis |
| 06 | Visualization & Insight Development |
| 07 | Business Recommendations & Final Documentation |

*Current Status:* Project Setup & Research

Proyek berada pada tahap persiapan repository, dokumentasi riset, dan pemahaman sumber data. Tahapan selanjutnya adalah pemeriksaan dataset, penyusunan kamus data, dan persiapan proses analisis.

## Jalankan dashboard lokal

Install Node.js 24 atau lebih baru. Jalankan perintah berikut dari root repo.

```powershell
node dashboard/server.mjs
```

Buka [dashboard lokal](http://127.0.0.1:3476). Buat proyek per dataset, pilih mata uang, lalu unggah CSV sesuai template atau isi satu transaksi. Impor identik dilewati. ID konflik atau baris rusak membatalkan seluruh batch dan menghasilkan catatan peringatan. Satu proyek menyimpan satu kedai atau sumber penjualan. Bila satu ID pesanan dipakai untuk banyak produk, ekspor ID baris yang unik untuk setiap produk. Mata uang memakai 2 digit desimal.

Dashboard menyimpan transaksi dalam SQLite lokal. Gunakan satu instalasi terpisah per pengguna independen. Proyek terpisah aman dari tercampur dalam query, tetapi semua proyek pada instalasi lokal yang sama dapat dibuka oleh orang yang punya akses komputer tersebut. Jalankan aplikasi lokal untuk data pribadi atau cabang internal. Deployment multiakun membutuhkan autentikasi dan otorisasi tambahan.

### Bangun database historis dari nol

```powershell
New-Item -ItemType Directory -Force data/mentah
./etl/ekspor-xlsx.ps1 -Workbook "C:/lokasi/Coffee Shop Sales.xlsx" -OutputCsv "data/mentah/coffee.csv"
node etl/cli.mjs create "Maven Roasters" USD
node etl/cli.mjs import data/mentah/coffee.csv 1
node etl/evidence.mjs data/mentah/brew-radar.sqlite 1 .
node dashboard/server.mjs
```

Angka 1 adalah ID proyek baru pada database kosong. Jika menggunakan database yang sudah ada, pakai ID hasil perintah create. Workbook lengkap diambil dari Kaggle dan tidak disertakan dalam unduhan kode. Sampel 100 baris berguna untuk menguji impor. Prediksi memerlukan sekurang-kurangnya 56 hari kalender per cabang dan cukup observasi.

### Pembaruan terjadwal

Taruh CSV baru di folder `data/masuk/<id-proyek>/`. Server mengecek folder tiap 15 menit selama berjalan. Tombol **Periksa folder masuk** atau `node etl/cli.mjs refresh` menjalankan pemindaian segera. Untuk server yang tidak selalu menyala, jadwalkan perintah CLI dari root repo menggunakan penjadwal komputer yang menyimpan database. Berkas yang sama terdeteksi dari hash dan tidak diproses ulang setelah berhasil. Hasil pemeriksaan dan evaluasi ulang disimpan di database.

```powershell
node etl/cli.mjs export-log 1 data/mentah/log-impor.json
node test/integration.mjs data/mentah/coffee.csv
```

Lihat [hasil query](sql/tafsiran.md), [uji model](model/hasil-evaluasi.md), [simulasi persediaan](preskriptif/rekomendasi.md), dan [checklist](CHECKLIST.md).

## Peninjauan lewat URL HTTPS

[Brew Radar di Cloudflare Pages](https://brew-radar-k13.pages.dev/) menyediakan demo Kaggle dan proyek untuk CSV sendiri. Pilih **Pakai data sendiri**, buat proyek, lalu impor CSV. SQLite di browser memproses berkas dan menyimpan proyek pada profil browser. Unduh cadangan CSV jika perlu memindahkan data ke perangkat lain. Untuk pemindaian folder dan penjadwalan unattended, gunakan aplikasi SQLite lokal.

Lihat [panduan pengguna dan format delapan kolom](PANDUAN-CSV.md), [template](data/template/template.csv), dan [contoh teruji](data/template/contoh.csv).


Versi lokal mendukung input dan impor. Jika dosen perlu mengakses melalui tautan, jalankan mode peninjauan pada host dengan reverse proxy HTTPS. Buat SQLite khusus demo dari workbook Kaggle pada instalasi terpisah. Gunakan salinan database demo tersebut di host peninjauan. Jangan gunakan database yang berisi transaksi pengguna nyata.

Atur `BREW_REVIEW_ORIGIN=https://dashboard.domain-kelompok`, `BREW_REVIEW_PROJECT=1`, dan `BREW_DB` ke database demo. Server menampilkan satu proyek dan menolak perubahan dari web. Jadikan `127.0.0.1:3476` sebagai upstream reverse proxy dan teruskan host eksternal sesuai origin. Jika server berada dalam jaringan container privat, opsi `BREW_BIND=0.0.0.0` tersedia khusus mode peninjauan. Sediakan akses database baca pada akun proses. Lihat [langkah persiapan publikasi](PENINJAUAN.md).

## Ulangi empat pembaruan dengan data historis

```powershell
node etl/replay.mjs data/mentah/coffee.csv log/replay
```

Skrip membangun database sementara dari 116.057 transaksi hingga 2 Juni 2023. Empat batch transaksi asli berikutnya dimasukkan melalui folder masuk yang sama dengan proses operasional. Setiap batch diuji ulang agar tidak menggandakan data. Hasilnya mencakup jumlah transaksi, MAE per produk-cabang, dan simulasi stok. Bukti ini ditandai sebagai replay historis karena dijalankan dalam satu sesi.

### Notebook mandiri untuk verifikasi

[Notebook verifikasi](notebook/verifikasi-colab.ipynb) memuat ringkasan agregat publik dan pemeriksaan angka TK2, TK3, serta empat batch historis. Seluruh sel lulus di Python lokal dan melalui Run all di Google Colab. Notebook tidak memerlukan workbook atau ZIP tambahan. [Bukti verifikasi produksi dan Colab](test/verifikasi-produksi-colab.md).
