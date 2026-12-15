# Keputusan dan pertanyaan analitik

Kami merancang dashboard ini untuk manajer cabang kedai kopi.

Keputusan yang kami bantu adalah jumlah unit produk prioritas yang perlu disiapkan per cabang untuk tujuh hari berikutnya.

| Analitik | Pertanyaan | Bukti yang ditampilkan |
|---|---|---|
| Deskriptif | Berapa unit dan pendapatan per cabang, produk, serta slot hari dan jam? | Tren, peringkat menu, distribusi harga dan kuantitas, dan heatmap jam ramai |
| Diagnostik | Produk dan slot waktu mana yang paling berkontribusi pada perubahan penjualan antarminggu? | Dekomposisi perubahan berdasarkan cabang, produk, dan waktu. Hubungan harga dan volume ditafsirkan sebagai asosiasi. |
| Prediktif | Berapa unit yang diperkirakan terjual setiap hari selama tujuh hari ke depan? | Prediksi per cabang dan produk prioritas, MAE model dan baseline pada data uji kronologis |
| Preskriptif | Berapa unit yang sebaiknya disiapkan dengan kapasitas yang tersedia? | Jumlah per produk, kapasitas, cadangan, serta estimasi kekurangan dan kelebihan pada data uji |

Kami memakai data transaksi untuk mengukur unit yang terjual. Estimasi permintaan dapat bias apabila terjadi kehabisan stok. Kapasitas dan cadangan harus bersumber dari catatan operasional atau diberi label sebagai asumsi simulasi. Analisis bundling mensyaratkan ID pesanan yang menghubungkan beberapa produk.
