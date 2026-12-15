# Pemeriksaan data pembaruan

Empat batch replay memakai transaksi Coffee Shop Sales dari Kaggle, 3 sampai 30 Juni 2023. Basis awal memiliki 116.057 baris. Hasil akhir memuat 149.116 baris. Setiap batch dicek terhadap jumlah baris sumber dan dipindai sekali lagi untuk memastikan nol penambahan ganda.

| Periode historis | Ditambahkan | Total |
|---|---:|---:|
| 3-9 Juni | 8.001 | 124.058 |
| 10-16 Juni | 8.623 | 132.681 |
| 17-23 Juni | 8.401 | 141.082 |
| 24-30 Juni | 8.034 | 149.116 |

[CSV hasil](replay/pembaruan.csv) dan [catatan pembaruan](pembaruan.md) membedakan replay dari operasi kedai. Untuk batch nyata, simpan ekspor mingguan di folder proyek, gunakan ID baris unik, dan periksa laporan sebelum mengulangi batch yang gagal. Perubahan pada ID lama perlu diperiksa karena impor tidak akan menimpanya.

Bukti ekspor dan verifikasi dijalankan Codex. Tinjauan pemilik data masih perlu dicatat oleh anggota.
