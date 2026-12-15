# Rencana data Brew Radar

**Pengguna dan keputusan** — Setiap minggu, manajer cabang menentukan jumlah unit produk prioritas yang perlu disiapkan untuk tujuh hari berikutnya.

| Analitik | Bukti |
|---|---|
| Deskriptif | Unit, pendapatan, peringkat menu, dan jam ramai per cabang |
| Diagnostik | Dekomposisi perubahan antarminggu. Bandingkan hari dengan konteks cuaca atau observansi jika data memadai. |
| Prediktif | Prediksi unit terjual per hari untuk produk prioritas dengan MAE terhadap baseline musiman. Pisahkan evaluasi menurut waktu. |
| Preskriptif | Usulan jumlah unit per produk dan per hari sesuai kapasitas. Nyatakan kapasitas sebagai asumsi simulasi sampai tersedia data operasional. |

Coffee Shop Sales digunakan sebagai data transaksi utama. Cuaca NYC dan jadwal hari libur membantu membentuk variabel konteks. Gabungkan menurut tanggal lokal. Audit duplikasi, tipe, kelengkapan, cakupan, dan nilai yang tidak wajar sebelum membuat agregat. Pisahkan unit terjual dari permintaan yang tidak tercatat saat stok habis. Ringkas hasil dalam satu dashboard yang membaca database yang sama.

## Pilihan, angka pembeda, dan ambang

A menyiapkan unit sesuai prediksi dengan cadangan 5 persen. B memakai hari sejenis minggu lalu tanpa cadangan. C mempertahankan jumlah tetap yang sedang dipakai manajer. Angka pembeda adalah unit tidak tercukupi dan unit berlebih selama periode uji, dihitung dari penjualan yang teramati. Sebagai ambang simulasi awal, pilih A bila mengurangi kekurangan dibanding B dan kenaikan kelebihannya tidak melebihi penurunan kekurangan. Tetapkan kapasitas nyata sebelum keputusan. C belum dapat dihitung karena jumlah persediaan rutin tidak tersedia. Bila data kapasitas tidak diperoleh, tampilkan simulasi secara eksplisit dan pertahankan kebijakan aktual sebelum uji operasional.

Data berstatus hijau untuk proyek kelas adalah transaksi fiktif tanpa identitas, cuaca agregat, dan kalender federal. Data kedai nyata hanya dipakai dengan akses yang sah dan tanpa identitas pelanggan. Cuaca dan hari libur digunakan sebagai konteks dan belum masuk model utama.
