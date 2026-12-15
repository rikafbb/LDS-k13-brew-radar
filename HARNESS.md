# Dokumentasi AI Harness — Brew Radar

- **Nama Proyek:** Brew Radar
- **Repository:** `LDS-k13-brew-radar`
- **GitHub:** https://github.com/rikafbb/LDS-k13-brew-radar

---

## 1. Harness yang Digunakan

- **AI Harness:** Google Antigravity
- **Versi / Build Google Antigravity:** Belum diverifikasi
- **Model AI yang Digunakan:** Belum diverifikasi (pengaturan model dapat berubah per sesi)

---

## 2. Instalasi dan Lingkungan Kerja

- **Sistem Operasi:** Windows
- **Lokasi Repository Lokal:** `C:\Users\Rakha\Documents\GitHub\LDS-k13-brew-radar`
- **Git:** GitHub Desktop Git, versi `2.56.1.windows.1`
- **Status Workspace di Antigravity:** Repository diakses secara lokal dan belum dibuka sebagai *active workspace* di Antigravity.
- **Detail Instalasi Google Antigravity (metode instalasi & konfigurasi lokal):** Belum diverifikasi
- **Lingkungan Runtime Analisis Data (Python / Notebook / Dependensi):** Belum diverifikasi (belum terdapat konfigurasi environment di repository)

---

## 3. Dukungan Agent Skills

- Google Antigravity mendukung penggunaan *Agent Skills* berbasis file `SKILL.md`.
- Di root repository sudah tersedia file [`SKILL-TERPASANG.md`](SKILL-TERPASANG.md), namun isinya saat ini masih kosong.
- Belum ada direktori skill khusus proyek di dalam repository.
- **Daftar skill terpasang untuk proyek dan hasil uji eksekusi skill:** Belum diverifikasi

---

## 4. File Instruksi AI

- [`AGENTS.md`](AGENTS.md) sudah tersedia di root repository, namun isinya saat ini masih kosong.
- [`LOG-AI.md`](LOG-AI.md) sudah tersedia di root repository untuk pencatatan penggunaan AI, namun isinya saat ini masih kosong.
- File instruksi AI lain (seperti `GEMINI.md`) belum tersedia di repository.
- **Efektivitas penerapan instruksi AI dari `AGENTS.md`:** Belum diverifikasi (menunggu pengisian file)

---

## 5. Kemampuan Git (Commit dan Push)

- **Branch Utama:** `main`
- **Remote:** `origin` (`https://github.com/rikafbb/LDS-k13-brew-radar.git` untuk `fetch` dan `push`)
- **Kemampuan Baca / Status Git:** Terverifikasi dapat menjalankan `git --version`, `git status`, dan `git remote -v` melalui terminal harness.
- **Kemampuan `git commit`:** Belum diverifikasi
- **Kemampuan `git push` ke `origin/main`:** Belum diverifikasi
- **Konfigurasi identitas Git (`user.name`, `user.email`) dan autentikasi push:** Belum diverifikasi

---

## 6. Bukti Pengujian

### Sudah Diverifikasi
1. **Pemeriksaan versi Git:**
   - Perintah: `git --version`
   - Hasil: `git version 2.56.1.windows.1`
2. **Pemeriksaan status repository:**
   - Perintah: `git status`
   - Hasil: `On branch main`, `Your branch is up to date with 'origin/main'.`, `nothing to commit, working tree clean`
3. **Pemeriksaan remote repository:**
   - Perintah: `git remote -v`
   - Hasil: `origin https://github.com/rikafbb/LDS-k13-brew-radar.git (fetch)` dan `(push)`
4. **Pembacaan dan perangkuman dokumentasi:**
   - [`README.md`](README.md) (197 baris) berhasil dibaca dan dirangkum oleh Google Antigravity.
5. **Pemeriksaan struktur folder dan file repository:**
   - Struktur folder (`00-admin/`, `01-riset/`, `data/sample/`) dan keberadaan file dokumentasi di repository berhasil diperiksa.

### Belum Diverifikasi
- Pengujian `git commit` dan `git push` dari Google Antigravity.
- Pengujian pembacaan dan kepatuhan instruksi pada `AGENTS.md`.
- Pengujian pencatatan aktivitas pada `LOG-AI.md` serta penggunaan skill pada `SKILL-TERPASANG.md`.

## Lingkungan Codex untuk TK1

Codex membantu membaca Atlas, mengolah sampel XLSX, memeriksa metadata sumber, dan mengunggah dokumen. Ekspor lokal dijalankan di Windows dengan PowerShell. Prototipe memakai Node.js 26.14.0 dan SQLite bawaan. Versi Google Antigravity milik anggota belum diverifikasi.
