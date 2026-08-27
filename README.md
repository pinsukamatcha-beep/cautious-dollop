# 🇮🇩 Dirgahayu RI ke-81 — SMK Negeri 1 Adiwerna

Situs web perayaan HUT Kemerdekaan Republik Indonesia ke-81, dibuat untuk **SMK Negeri 1 Adiwerna**. Dibangun dengan **HTML, CSS, JavaScript**, dan **Python (Flask)**.

## ✨ Fitur

- **Hero elegan & animatif** — angka besar "81", latar bergelombang merah–emas, dan motif batik kawung sebagai elemen visual khas.
- **Countdown otomatis** menuju HUT RI berikutnya (17 Agustus tahun berjalan/berikutnya), lengkap dengan progress bar milestone antar-tahun. Angka dihitung otomatis oleh JavaScript sehingga situs tetap akurat di tahun-tahun mendatang.
- **Galeri Nusantara** — 6 destinasi dunia dari Indonesia (Borobudur, Raja Ampat, Bromo, Komodo, Danau Toba, Tanah Lot) lengkap dengan lightbox foto.
- **Jelajah Budaya** — tab interaktif 6 wilayah besar Indonesia (Sumatera, Jawa, Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku & Papua) menampilkan rumah adat, tarian, alat musik, kuliner, dan busana khas.
- **Kuis Merdeka** — 10 soal seputar sejarah kemerdekaan RI, skor tersimpan otomatis (localStorage), efek kembang api saat skor tinggi.
- **Bagian Sekolah** — daftar kegiatan HUT RI di SMK Negeri 1 Adiwerna (bisa disesuaikan).
- **Navbar pintar** — highlight menu aktif sesuai posisi scroll + progress bar baca.
- **Scroll reveal** halus di setiap bagian, dioptimalkan untuk mobile & `prefers-reduced-motion`.
- **Backend Flask (opsional)** — API papan skor bersama (`/api/leaderboard`) yang menyimpan skor ke `data/leaderboard.json`.

## 🗂️ Struktur Proyek

```
hut-ri-81/
├── index.html          # Struktur halaman
├── css/
│   └── style.css       # Semua gaya visual
├── js/
│   ├── data.js         # Data konten (landmark, budaya, soal kuis)
│   └── script.js       # Logika interaktif situs
├── data/
│   └── leaderboard.json  # (dibuat otomatis oleh app.py saat berjalan)
├── app.py              # Server Flask + API papan skor
├── requirements.txt    # Dependensi Python
└── README.md
```

## ▶️ Cara Menjalankan

### Opsi 1 — Langsung dibuka (tanpa Python)
Cukup buka `index.html` di browser, atau jalankan server statis sederhana:

```bash
python3 -m http.server 8000
```

lalu buka `http://localhost:8000`. Semua fitur utama (countdown, galeri, budaya, kuis) berjalan penuh — skor kuis tersimpan di localStorage browser.

### Opsi 2 — Menggunakan server Flask (dengan API papan skor)

```bash
pip install -r requirements.txt
python app.py
```

lalu buka `http://127.0.0.1:5000`.

## 📌 Catatan Penting soal GitHub

- **GitHub Pages** hanya menyajikan berkas statis. Jika di-deploy ke GitHub Pages, situs akan **tetap berfungsi penuh** (semua fitur berbasis JavaScript), **kecuali** API papan skor bersama di `app.py` (karena Pages tidak menjalankan Python). Skor tetap tersimpan otomatis per perangkat lewat localStorage.
- Jika ingin fitur papan skor server aktif secara publik, deploy `app.py` ke layanan yang mendukung Python seperti Render, Railway, PythonAnywhere, atau Fly.io — lalu arahkan situs ke URL API tersebut.
- Folder `data/leaderboard.json` dibuat otomatis saat `app.py` pertama kali berjalan, dan sudah dikecualikan dari git lewat `.gitignore`.

## 🖼️ Sumber Foto

Foto destinasi pada bagian Galeri Nusantara diambil dari **Wikimedia Commons** (lisensi Creative Commons), diakses melalui redirector resmi `Special:FilePath` — tidak ada berkas gambar yang di-hosting ulang secara lokal.

## 🎨 Kredit Desain

- Font: [Fraunces](https://fonts.google.com/specimen/Fraunces), [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (font karya studio Indonesia, Tokotype), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono).
- Motif batik kawung digambar ulang sebagai pola SVG (`#kawungPattern`) dan digunakan sebagai elemen signature berulang di berbagai bagian situs.

---

Dibuat dengan semangat kebangsaan. **Dirgahayu Republik Indonesia! 🇮🇩**
