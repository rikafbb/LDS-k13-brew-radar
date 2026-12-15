# Kamus data Coffee Shop Sales

Kami menyusun kamus untuk 11 kolom workbook yang berisi 149.116 baris dari tiga cabang. Bantuan Codex dicatat di [Log AI](LOG-AI.md). Validasi oleh anggota masih perlu dicatat.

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

Kami menghitung pendapatan bruto dengan mengalikan jumlah unit dan harga satuan. Semua ID transaksi di workbook unik, sehingga data ini belum bisa menghubungkan beberapa produk dalam satu pesanan. Pada audit awal, folder sampel berisi workbook lengkap. Kami sudah menggantinya dengan sampel 100 baris pada versi terbaru repo.
