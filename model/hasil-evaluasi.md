# Evaluasi prediksi

Target adalah unit terjual per produk per cabang per hari. Tiga produk tiap cabang dipilih memakai volume sebelum 3 Juni 2023. Model memakai rata-rata empat hari dengan hari pekan yang sama, minimal dua observasi. Baseline memakai hari pekan yang sama satu minggu sebelumnya.

Pemilihan metode menggunakan validasi 3–16 Juni 2023. Uji independen berlangsung 17–30 Juni 2023. Setiap blok tujuh hari memakai histori sebelum blok dimulai. MAE dihitung untuk pasangan tanggal yang tersedia pada kedua metode. Metode terkunci berdasarkan validasi sebelum skor uji dihitung.

Hasil pada [CSV](hasil-evaluasi.csv) memuat sembilan produk-cabang. Pada Peppermint Lg di Lower Manhattan, MAE model 4,625 unit dan baseline 5,0714 unit. Seluruh perbandingan memakai masing-masing 14 hari uji. Impor data baru menghitung kembali batas kronologis, ranking, pemilihan metode, dan evaluasi untuk data terakhir. Historis impor menyimpan hasil evaluasi pada waktu impor.
