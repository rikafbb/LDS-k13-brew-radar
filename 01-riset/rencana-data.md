# Rencana data Brew Radar

**Pengguna dan keputusan** — Setiap minggu, manajer cabang menentukan jumlah unit produk prioritas yang perlu disiapkan untuk tujuh hari berikutnya.

| Analitik | Bukti |
|---|---|
| Deskriptif | Unit, pendapatan, peringkat menu, dan jam ramai per cabang |
| Diagnostik | Dekomposisi perubahan antarminggu. Bandingkan hari dengan konteks cuaca atau observansi jika data memadai. |
| Prediktif | Prediksi unit terjual per hari untuk produk prioritas dengan MAE terhadap baseline musiman. Pisahkan evaluasi menurut waktu. |
| Preskriptif | Usulan jumlah unit per produk dan per hari sesuai kapasitas. Nyatakan kapasitas sebagai asumsi simulasi sampai tersedia data operasional. |

Coffee Shop Sales digunakan sebagai data transaksi utama. Cuaca NYC dan jadwal hari libur membantu membentuk variabel konteks. Gabungkan menurut tanggal lokal. Audit duplikasi, tipe, kelengkapan, cakupan, dan nilai yang tidak wajar sebelum membuat agregat. Pisahkan unit terjual dari permintaan yang tidak tercatat saat stok habis. Ringkas hasil dalam satu dashboard yang membaca database yang sama.
