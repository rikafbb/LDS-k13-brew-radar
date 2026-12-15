# Log penggunaan AI

Kami memakai Codex untuk membantu implementasi, pengujian, dan penulisan. Kami mencatat bantuan dan batas verifikasi di bawah. Pemeriksaan yang kami lakukan sebagai anggota kelompok dicatat terpisah ketika ada buktinya.

| Alat | Pekerjaan | Verifikasi | Status |
|---|---|---|---|
| Codex | Membaca panduan Atlas dan repo, menyusun draf keputusan dan empat pertanyaan, memeriksa workbook | Codex mencocokkan revisi dengan tugas dan memeriksa ukuran worksheet serta hash SHA-256 | Draf menunggu tinjauan kelompok |
| Codex | Memeriksa metadata Kaggle, menguji akses API cuaca, memeriksa jadwal OPM, menyiapkan sampel dan membandingkan dokumentasi solusi | Workbook dan respons API diperiksa oleh Codex. Peninjauan oleh anggota belum dicatat. | Paket data dan bukti pembanding didokumentasikan |
| Codex | Mengembangkan dashboard, impor CSV, SQL, evaluasi, simulasi, dan dokumentasi | Codex menjalankan pengujian integrasi, membuka dashboard di Chrome, mencocokkan kartu Lower Manhattan dengan query D4, serta memeriksa perubahan filter dan kapasitas | Tinjauan manusia belum tercatat |
| Codex | Merancang ulang navigasi, grafik, dan tampilan ponsel. Menyiapkan mode peninjauan baca-saja. | Uji Chrome desktop dan lebar 390 px, simulasi kapasitas, serta tes programatik batas proyek dan pemblokiran perubahan. | Tinjauan pengguna dan deployment HTTPS terbuka. |
| Codex | Membangun ulang data tahap demi tahap dan mengulang empat batch historis Juni 2023 | Total, deduplikasi, dan periode diverifikasi dengan assertion. Riwayat pemakaian langsung belum diklaim. | Bukti dan notebook disiapkan |
| Codex | Audit GitHub, Cloudflare, workbook, dan MAE secara independen | Hitung ulang XML workbook dengan Python. D4 dan MAE cocok. Notebook mandiri lulus lokal. | Colab belum terverifikasi dan pemeriksaan manusia masih terbuka. |
| Codex | Mengembangkan impor CSV, SQLite browser, pemisahan proyek, dan tampilan glassy | SQLite browser dibandingkan dengan Node pada 149.116 baris. Proyek terpisah dan reload diperiksa di Chrome lokal. | Fitur web dan dokumentasi disiapkan |
| Codex | Menerbitkan impor browser melalui Cloudflare dan menjalankan notebook di Colab | File CSV contoh diimpor di produksi. Data bertahan setelah reload dan tidak muncul di browser terpisah. Keluaran Colab diperiksa. | Bukti produksi dan Colab tersedia |
