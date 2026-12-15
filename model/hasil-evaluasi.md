# Evaluasi prediksi

Kami memprediksi unit terjual per produk, cabang, dan hari. Kami memilih tiga produk tiap cabang memakai volume sebelum 3 Juni 2023. Model memakai rata-rata empat hari dengan hari pekan yang sama, minimal dua observasi. Baseline memakai hari pekan yang sama satu minggu sebelumnya.

Kami memilih metode memakai validasi 3–16 Juni 2023. Uji independen berlangsung 17–30 Juni 2023. Setiap blok tujuh hari memakai histori sebelum blok dimulai. MAE dihitung untuk pasangan tanggal yang tersedia pada kedua metode. Metode terkunci berdasarkan validasi sebelum skor uji dihitung.

Hasil pada [CSV](hasil-evaluasi.csv) memuat sembilan produk-cabang. Pada Peppermint Lg di Lower Manhattan, MAE model 4,625 unit dan baseline 5,0714 unit. Seluruh perbandingan memakai masing-masing 14 hari uji. Impor data baru menghitung kembali batas kronologis, ranking, pemilihan metode, dan evaluasi untuk data terakhir. Historis impor menyimpan hasil evaluasi pada waktu impor.

## Kebijakan saat pembaruan

Kami memantau MAE per produk dan cabang setelah setiap batch. Jika model kalah dari baseline dalam dua pembaruan berturut-turut, pakai baseline untuk produk tersebut sambil memeriksa stok kosong, perubahan jam buka, perubahan harga, atau gangguan data. Setelah data diperiksa, jalankan ulang pemilihan dari periode validasi dan bandingkan kembali pada holdout waktu yang sama. Pada replay, model unggul pada sembilan perbandingan di tiap batch. Kelompok dan produk prioritas dapat berubah antarbatas waktu, sehingga rerata tidak membuktikan kestabilan setiap produk.

File [evaluasi ulang](../log/replay/evaluasi-ulang.csv) menyimpan 36 hasil dari empat interval historis. Bukti operasional tetap perlu diambil dari log impor yang sesungguhnya.
