# Tafsiran hasil 8 query

Kami menjalankan delapan query dari database Maven Roasters setelah impor Coffee Shop Sales. Kami menyertakan CSV di folder [hasil](hasil/), yang dapat dibuat ulang lewat ETL. Dashboard memakai query yang sama untuk filter cabang.

| Query | Tafsiran bukti |
|---|---|
| D1 | Unit bulanan naik dari 23.550 pada Februari menjadi 50.942 pada Juni. Total Februari juga dipengaruhi jumlah hari yang lebih sedikit. |
| D2 | Earl Grey Rg mencatat 4.708 unit, tertinggi pada data keseluruhan. Daftar prioritas model menggunakan histori sebelum holdout untuk menghindari kebocoran data. |
| D3 | Pada hari Minggu pukul 09.00 tercatat 2.563 transaksi. Gunakan filter cabang untuk menguji kebutuhan slot waktu tertentu. |
| D4 | Lower Manhattan mencatat 71.742 unit dan 47.782 transaksi. Angka 71.742 sama dengan kartu unit pada dasbor untuk cabang itu. |
| D5 | Harga rata-rata per baris Coffee adalah 3,02 USD dan rata-rata jumlah 1,53 unit. Statistik ini tidak mengukur respons pelanggan terhadap perubahan harga. |
| G1 | Dibanding tujuh hari sebelumnya, Coffee naik 383 unit dan Flavours turun 419 unit pada total tiga cabang. Komposisi menu dan perubahan ketersediaan masih perlu diselidiki. |
| G2 | Hari kerja mencatat rata-rata 1.189,80 unit, sedangkan akhir pekan 1.172,47 unit pada hari teramati. Volume per hari dapat dipengaruhi jam operasi atau distribusi cabang. |
| G3 | Unit sebelum pukul 12 turun 1.312, sementara unit mulai pukul 12 naik 1.215 antara dua pekan terakhir. Perbandingan agregat belum mengendalikan komposisi produk. |
