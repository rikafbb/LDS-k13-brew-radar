# Uji proyek CSV di browser

Kami memakai skema, SQL, validasi impor, dan perhitungan model yang sama di SQLite WebAssembly dan SQLite bawaan Node.

- Uji perbandingan pada 149.116 transaksi menghasilkan delapan query serta evaluasi model yang identik.
- Uji validasi meliputi duplikat, rollback ketika ID bertentangan, proyek dengan ID transaksi sama di database yang sama, dan memuat ulang database hasil ekspor.
- Uji Chrome memeriksa proyek pribadi dengan entri transaksi, proyek kedua yang masih kosong, pemulihan proyek pertama setelah reload, pergantian kembali ke demo, serta efek transparan pada panel ringkasan.
- Empat analitik tetap terhubung. Browser tidak menjalankan pemantauan folder saat tertutup. Penjadwalan tersebut adalah fitur aplikasi SQLite lokal.

```powershell
node test/browser-sqlite.mjs data/mentah/coffee.csv
node test/integration.mjs data/mentah/coffee.csv
```
