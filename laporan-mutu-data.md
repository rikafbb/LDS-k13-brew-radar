# Mutu data Coffee Shop Sales

| Pemeriksaan | Hasil |
|---|---|
| Baris sumber sebelum ETL | 149.116 |
| Baris tersimpan setelah impor bersih | 149.116 |
| ID transaksi berulang di sumber | 0 |
| Baris ditolak pada impor bersih | 0 |
| Cakupan tanggal | 1 Januari sampai 30 Juni 2023 |
| Cabang | 3 |
| Transformasi | Serial tanggal dan waktu Excel menjadi ISO. Harga disimpan sebagai integer sen. Selisih floating-point pada workbook yang merepresentasikan harga tepat dua desimal dinormalisasi. |

Seluruh batch ditolak bila ada kolom wajib kosong, nilai tidak valid, atau ID lama dengan isi berbeda. Baris yang identik dilewati agar data tidak bertambah saat file yang sama masuk kembali. Pengujian konflik, nilai tanggal tidak valid, pemrosesan ulang, dan pemisahan proyek menggunakan data uji yang tidak masuk ke angka sumber.

Data ini merekam unit terjual. Hari tanpa transaksi untuk suatu cabang ditandai sebagai hari tanpa observasi pada model. Untuk hari cabang yang teramati, produk yang tidak muncul mendapat nol unit terjual.
