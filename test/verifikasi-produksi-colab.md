# Bukti verifikasi produksi dan Colab

## Cloudflare Pages

Pada 15 Desember 2026, Codex membuka versi produksi [Brew Radar](https://brew-radar-k13.pages.dev/) dan memeriksa tampilan glassy serta demo Lower Manhattan dengan 71.742 unit. Impor browser memakai file contoh yang tersedia di repo.

| Pemeriksaan | Hasil |
|---|---|
| Impor CSV langsung di produksi | Tiga baris diterima. Kedai Pusat menampilkan 68.000 IDR, sesuai dua baris sumbernya. |
| Pemulihan setelah reload | Proyek uji dan angka Kedai Pusat tetap tersedia. |
| Pemisahan browser | Proyek uji dari browser dalam aplikasi tidak muncul pada profil Chrome lain saat keduanya membuka URL produksi. |
| Analitik | Uji 149.116 baris membandingkan 8 query serta prediksi SQLite WebAssembly dan Node. Hasil cocok. |

## Google Colab

Codex membuka [notebook mandiri](../notebook/verifikasi-colab.ipynb), menyambungkan runtime Python 3, dan memilih Run all pada 15 Desember 2026. Keluaran yang terlihat:

```text
Lower Manhattan: [47782, 71742, '230057.25']
Peppermint Lg — MAE model: 4.625 MAE baseline: 5.071428571428571
Empat replay historis, 33.059 transaksi tambahan dan 36 evaluasi ulang.
```

Notebook hanya menyertakan ringkasan dari dataset Kaggle dan bukti replay. Tidak ada workbook transaksi lengkap atau data pengguna yang diunggah. Pengujian oleh orang di luar tim dan penerimaan replay oleh dosen masih perlu dicatat.
