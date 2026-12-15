# Bukti pengujian pembaruan

Pada 15 Desember 2026, kami menguji integrasi dengan 149.116 transaksi historis menggunakan pengujian otomatis dan bantuan Codex. Kami menjalankan uji dalam database sementara yang terpisah.

| Uji | Bukti |
|---|---|
| Dua pembaruan berturut-turut | Dua file uji, masing-masing 1 transaksi, berhasil masuk melalui pemindaian folder. Hitungan meningkat dari 149.116 ke 149.118. |
| Pemrosesan ulang | Pengulangan pemindaian memasukkan 0 baris tambahan. |
| Kesalahan data | Konflik ID dan tanggal yang tidak valid membatalkan seluruh batch. Baris yang sudah dimuat sebelumnya tetap utuh. |
| Pemindaian terjadwal | CSV pada proyek kedua masuk otomatis saat timer pengujian berjalan. |
| Evaluasi ulang | MAE disimpan setelah penambahan transaksi. Tanggal awal horizon berpindah mengikuti tanggal terakhir per cabang. |

Kami memakai transaksi uji untuk pengujian lokal. Penggunaan operasional selama empat minggu belum tercatat. Catatan produksi dapat diekspor dengan perintah export-log pada README.

## Replay empat batch mingguan

| Akhir data | Baris baru | Total kumulatif | MAE model rata-rata | MAE baseline rata-rata |
|---|---:|---:|---:|---:|
| 9 Juni 2023 | 8.001 | 124.058 | 4,63 | 6,48 |
| 16 Juni 2023 | 8.623 | 132.681 | 4,64 | 6,50 |
| 23 Juni 2023 | 8.401 | 141.082 | 4,59 | 6,03 |
| 30 Juni 2023 | 8.034 | 149.116 | 4,98 | 6,25 |

Masing-masing batch menghasilkan sembilan evaluasi produk-cabang. Angka MAE pada tabel adalah rerata sederhana dari sembilan hasil per batch. Keempat pemindaian ulang melaporkan SKIP dan menambahkan nol transaksi.

- [Bukti pembaruan](replay/pembaruan.csv)
- [Evaluasi ulang 36 kombinasi produk-cabang dan batch](replay/evaluasi-ulang.csv)
- [Simulasi stok saat data bertambah](replay/simulasi-stok.csv)

Tanggal di tabel adalah tanggal transaksi historis. Replay membuktikan pipeline bisa memperbarui keluaran pada empat penambahan data nyata secara berurutan. Kami mencatat pengujian ini sebagai empat batch historis dalam satu sesi.
