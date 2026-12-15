# Papan Status Brew Radar

Draf disiapkan dengan Codex. Tinjauan kelompok masih diperlukan.

| Tahap | Hasil yang diperiksa sebelum release | Tag |
|---|---|---|
| TK1 | Keputusan dan empat pertanyaan, sumber terverifikasi, sampel, kamus data, dan dokumentasi AI | tugas-1 |
| TK2 | ERD, ETL, laporan mutu data, lima query deskriptif dan tiga query diagnostik | tugas-2 |
| TK3 | Evaluasi prediksi, rekomendasi dengan batas terukur, dan dashboard awal | tugas-3 |
| Tugas Besar | Satu dashboard empat analitik, pembaruan data terjadwal, evaluasi ulang, memo dan dokumentasi | final |

Status TK1: draf keputusan dan kamus data tersedia untuk review. Sumber tambahan dan kelengkapan Paket Dasar masih perlu diverifikasi. Tautkan release ke README setelah tag diterbitkan.

## Pemeriksaan TK1

- Keputusan mingguan dan empat pertanyaan tersedia.
- Dataset utama Kaggle, dua sumber konteks, kamus, dan sampel tersedia.
- Pembanding berdasarkan dokumentasi Square dan Excel tersedia. Uji langsung Square belum dilakukan.
- Peninjauan anggota dan status undangan pemantau masih perlu dikonfirmasi oleh tim.

## Implementasi dan pengujian

Dashboard lokal, query, evaluasi model, simulasi persediaan, dan bukti pengujian pembaruan tersedia. Status pengumpulan per tahap ada di [checklist](CHECKLIST.md). Data baru dari penggunaan operasional, konfirmasi pemantau, dan review pihak lain masih terbuka.


## Dashboard peninjauan

[Demo Brew Radar di Cloudflare Pages](https://brew-radar-k13.pages.dev/) sudah tayang dan diuji. Dashboard menampilkan empat analitik dengan data demo Kaggle dan menerima CSV pada proyek pribadi di browser. Aplikasi lokal tetap mendukung pembaruan terjadwal.

Lihat [hasil uji Cloudflare](test/verifikasi-cloudflare.md) dan [serah terima Tugas Besar](00-admin/serah-terima-tugas-besar.md). Penerimaan replay, uji pihak luar, dan pengumpulan release tetap perlu dicatat.

[Impor CSV produksi dan Run all di Colab lulus](test/verifikasi-produksi-colab.md). Draf release diperbarui. Penerimaan replay dan pemeriksaan eksternal masih terbuka.
