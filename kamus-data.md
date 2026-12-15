# Kamus data Coffee Shop Sales

Draf disiapkan dengan Codex. Tinjauan anggota masih diperlukan. Workbook memuat 149.116 baris dari tiga cabang.

| Kolom | Tipe | Arti |
|---|---|---|
| transaction_id | Integer | ID unik tiap baris penjualan |
| transaction_date | Tanggal | Tanggal penjualan |
| transaction_time | Waktu | Waktu penjualan |
| transaction_qty | Integer | Unit terjual |
| store_id | Integer | ID cabang |
| store_location | Teks | Lokasi cabang |
| product_id | Integer | ID varian produk |
| unit_price | Desimal | Harga satuan dalam mata uang sumber |
| product_category | Teks | Kategori produk |
| product_type | Teks | Jenis produk |
| product_detail | Teks | Varian produk |

Pendapatan bruto dihitung dengan mengalikan jumlah unit dan harga satuan. Semua ID transaksi di workbook unik, sehingga data ini belum bisa menghubungkan beberapa produk dalam satu pesanan. Workbook yang ada di folder sampel saat audit adalah file lengkap.
