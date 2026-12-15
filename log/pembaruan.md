# Bukti pengujian pembaruan

Pada 15 Desember 2026, integrasi diuji dengan 149.116 transaksi historis di proyek utama. Pengujian otomatis menggunakan database sementara terpisah.

| Uji | Bukti |
|---|---|
| Dua pembaruan berturut-turut | Dua file uji, masing-masing 1 transaksi, berhasil masuk melalui pemindaian folder. Hitungan meningkat dari 149.116 ke 149.118. |
| Pemrosesan ulang | Pengulangan pemindaian memasukkan 0 baris tambahan. |
| Kesalahan data | Konflik ID dan tanggal yang tidak valid membatalkan seluruh batch. Baris yang sudah dimuat sebelumnya tetap utuh. |
| Pemindaian terjadwal | CSV pada proyek kedua masuk otomatis saat timer pengujian berjalan. |
| Evaluasi ulang | MAE disimpan setelah penambahan transaksi. Tanggal awal horizon berpindah mengikuti tanggal terakhir per cabang. |

Ini adalah pengujian lokal dengan transaksi uji. Tidak ada log operasional empat minggu. Catatan produksi dapat diekspor dengan perintah export-log pada README.
