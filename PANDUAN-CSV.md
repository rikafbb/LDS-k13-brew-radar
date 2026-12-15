# Panduan CSV Brew Radar

Kami menyediakan [Brew Radar](https://brew-radar-k13.pages.dev/) dengan dua alur. Pilih **Maven Roasters · Demo** untuk mencoba data Kaggle. Untuk CSV sendiri, pilih **Pakai data sendiri → Buat proyek → Impor ke proyek ini**. Tentukan mata uang saat membuat proyek. Menjalankan dashboard web tidak memerlukan Node.js atau akun GitHub.

- [Template CSV](data/template/template.csv)
- [Contoh CSV yang diuji](data/template/contoh.csv)

| Kolom wajib | Isi | Contoh |
|---|---|---|
| `transaction_id` | ID unik per baris produk | `POS001-01` |
| `transaction_date` | Tanggal dengan format YYYY-MM-DD | `2026-12-15` |
| `transaction_time` | Jam lokal dengan format HH:mm atau HH:mm:ss | `08:30` |
| `transaction_qty` | Jumlah unit positif bulat | `2` |
| `store_location` | Nama cabang yang konsisten | `Kedai Pusat` |
| `product_detail` | Nama atau varian produk | `Es Kopi Susu` |
| `product_category` | Kategori produk | `Kopi` |
| `unit_price` | Harga satuan dalam mata uang proyek | `25000` |

Gunakan CSV UTF-8 dengan pemisah koma dan ukuran maksimal 40 MB per file. Gunakan satu mata uang per proyek. Tulis harga tanpa simbol mata uang dan tanpa pemisah ribuan. Pakai titik untuk desimal. Jika satu pesanan mencakup beberapa produk, beri tiap baris ID yang berbeda, misalnya POS001-01 dan POS001-02. Gunakan nama cabang serta produk yang sama pada setiap ekspor. Jangan sertakan kolom identitas pelanggan.

### Data dan cadangan

Kami memproses proyek pribadi dengan SQLite WebAssembly di perangkat dan menyimpannya di IndexedDB. Cloudflare mengirim aset aplikasi dan ringkasan demo. CSV, transaksi, dan analitik proyek pribadi tidak diunggah ke Cloudflare. Setiap profil browser mempunyai tempat penyimpanan sendiri. Jika beberapa orang memakai profil browser yang sama, mereka dapat melihat proyek yang disimpan pada profil itu. Gunakan profil terpisah di komputer bersama.

Gunakan **Unduh cadangan CSV** untuk menyalin satu proyek ke perangkat lain. Buat proyek baru dengan mata uang yang sama, lalu impor file cadangan. Menghapus data situs atau mengakhiri sesi privat dapat menghapus proyek lokal. Cadangan menyimpan transaksi. Riwayat impor serta pengaturan simulasi tidak ikut tersalin.

### Setelah impor

Ringkasan dan diagnostik tampil setelah ada transaksi. Perbandingan antarminggu memerlukan data kedua periode. Prediksi per cabang memerlukan setidaknya 56 hari kalender dan observasi hari sejenis. Isi kapasitas serta cadangan di Rencana stok untuk mendapatkan simulasi.

Impor transaksi identik dilewati dan tidak menambah total. Jika ID lama muncul dengan isi berbeda atau ada baris invalid, seluruh batch dibatalkan. Periksa pesan pada Riwayat impor dan perbaiki CSV sebelum mencoba lagi.

Aplikasi SQLite lokal dengan Node.js tetap tersedia untuk memproses folder masuk berkala dan menghasilkan bukti pembaruan. Proyek browser dan proyek server lokal disimpan terpisah. Pindahkan data menggunakan cadangan CSV bila dibutuhkan.
