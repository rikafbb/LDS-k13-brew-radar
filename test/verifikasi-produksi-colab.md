# Bukti verifikasi produksi dan Colab

## Cloudflare Pages

Pada 15 Desember 2026, kami memakai bantuan Codex untuk memeriksa [Brew Radar di produksi](https://brew-radar-k13.pages.dev/), termasuk tampilan glassy dan angka demo Lower Manhattan sebesar 71.742 unit. Impor browser memakai file contoh yang tersedia di repo.

| Pemeriksaan | Hasil |
|---|---|
| Impor CSV langsung di produksi | Tiga baris diterima. Kedai Pusat menampilkan 68.000 IDR, sesuai dua baris sumbernya. |
| Pemulihan setelah reload | Proyek uji dan angka Kedai Pusat tetap tersedia. |
| Pemisahan browser | Proyek uji dari browser dalam aplikasi tidak muncul pada profil Chrome lain saat keduanya membuka URL produksi. |
| Analitik | Uji 149.116 baris membandingkan 8 query serta prediksi SQLite WebAssembly dan Node. Hasil cocok. |

## Google Colab

Dengan bantuan Codex, kami menjalankan Run all pada [notebook mandiri](../notebook/verifikasi-colab.ipynb) di runtime Python 3 Colab pada 15 Desember 2026. Keluaran yang kami catat adalah sebagai berikut.

```text
Lower Manhattan: [47782, 71742, '230057.25']
Peppermint Lg — MAE model: 4.625 MAE baseline: 5.071428571428571
Empat replay historis, 33.059 transaksi tambahan dan 36 evaluasi ulang.
```

Notebook hanya menyertakan ringkasan dari dataset Kaggle dan bukti replay. Tidak ada workbook transaksi lengkap atau data pengguna yang diunggah. Pengujian oleh orang di luar tim dan penerimaan replay oleh dosen masih perlu dicatat.
