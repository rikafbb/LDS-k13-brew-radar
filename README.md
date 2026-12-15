# LDS-k13-brew-radar

[Lihat Papan Status proyek](PAPAN-STATUS.md) untuk progres TK1 dan target release.

# ☕ brew-radar
### Turning Coffee Transactions into Business Insights

*brew-radar* merupakan proyek analisis data yang berfokus pada eksplorasi histori transaksi penjualan kedai kopi untuk menghasilkan insight dan rekomendasi bisnis berbasis data.

Proyek ini bertujuan membantu pemilik atau manajer kedai kopi memahami pola penjualan, mengidentifikasi performa produk, memetakan waktu operasional dengan aktivitas transaksi tertinggi, serta menemukan peluang strategi bundling berdasarkan pola pembelian pelanggan.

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

### 2.3 Bundling Opportunity
Mengidentifikasi kombinasi produk atau kategori yang sering dibeli secara bersamaan untuk menemukan peluang pengembangan paket bundling berdasarkan pola pembelian pelanggan.

## 3. Research Questions

Proyek ini berangkat dari empat pertanyaan analitik utama:

1.⁠ ⁠*Menu & Revenue:* Kategori, jenis, dan detail produk apa saja yang memberikan kontribusi terbesar terhadap kuantitas penjualan dan pendapatan, serta produk mana yang memiliki performa terendah?

2.⁠ ⁠*Peak Hours & Time Patterns:* Pada jam dan hari apa transaksi mengalami peningkatan atau penurunan, serta bagaimana perbedaannya antar lokasi cabang?

3.⁠ ⁠*Price & Volume Distribution:* Bagaimana distribusi harga satuan dan jumlah pembelian pada setiap kategori produk?

4.⁠ ⁠*Bundling Opportunities:* Kombinasi kategori, jenis, atau varian produk apa yang memiliki potensi untuk dikembangkan menjadi paket bundling berdasarkan pola pembelian pelanggan?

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
| Bundling Opportunity | Market Basket Analysis |
| Product Association | Apriori / FP-Growth |

Pemilihan metode akan disesuaikan dengan karakteristik dataset dan hasil eksplorasi data.

## 6. Expected Outcomes

Hasil yang diharapkan dari proyek brew-radar meliputi:

•⁠  ⁠*Product Insights:* Identifikasi produk unggulan dan produk dengan performa penjualan rendah.
•⁠  ⁠*Operational Insights:* Informasi pola jam ramai dan jam sepi untuk mendukung pengaturan operasional.
•⁠  ⁠*Pricing Insights:* Pemahaman mengenai distribusi harga dan volume pembelian berdasarkan kategori produk.
•⁠  ⁠*Bundling Recommendations:* Rekomendasi kombinasi produk berdasarkan pola pembelian pelanggan.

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
│       └── Coffee Shop Sales.xlsx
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

Catatan: ⁠ kamus-data.md ⁠ merupakan file dokumentasi yang direncanakan untuk ditambahkan ke direktori ⁠ 01-riset/ ⁠.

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
