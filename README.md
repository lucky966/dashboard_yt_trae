# YouTube Channel Manager Dashboard

Aplikasi web sederhana untuk mengelola daftar channel YouTube Anda. Aplikasi ini dibuat dengan HTML, CSS, dan JavaScript murni tanpa backend.

## Fitur

- **Tambah Channel**: Tambahkan channel YouTube dengan nama, URL, dan kategori/niche
- **Lihat Channel**: Lihat semua channel yang telah ditambahkan dalam tampilan card
- **Edit Channel**: Ubah informasi channel yang sudah ada
- **Hapus Channel**: Hapus channel dari daftar
- **Filter & Pencarian**: Cari channel berdasarkan nama atau URL, dan filter berdasarkan kategori
- **Penyimpanan Lokal**: Data disimpan di localStorage browser sehingga tidak hilang saat halaman di-refresh
- **Shortcut Tombol**: Setiap channel memiliki tombol cepat untuk:
  - Buka Channel
  - Buka YouTube Studio
  - Buka Analytics
  - Buka Dashboard
- **Content Funnel**: Kelola ide konten/video untuk setiap channel:
  - Tambah ide konten dengan judul (max 100 karakter), deskripsi (max 5000 karakter), tag, dan tanggal upload
  - Edit dan hapus ide konten
  - Filter konten berdasarkan tanggal upload
  - Penyimpanan data konten per channel di localStorage

## Teknologi

- **HTML5**: Struktur dasar aplikasi
- **CSS3**: Styling dengan desain modern dan responsive
- **JavaScript**: Logika aplikasi dan manipulasi DOM
- **LocalStorage API**: Penyimpanan data di browser
- **Font Awesome**: Untuk ikon-ikon dalam aplikasi

## Cara Menggunakan

1. Buka file `index.html` di browser
2. Isi form untuk menambahkan channel YouTube baru
3. Lihat daftar channel yang telah ditambahkan
4. Gunakan tombol edit atau hapus untuk mengelola channel
5. Gunakan fitur pencarian dan filter untuk menemukan channel tertentu
6. Klik tombol shortcut untuk membuka halaman terkait di YouTube

## Struktur Proyek

- `index.html`: Struktur HTML aplikasi
- `styles.css`: File CSS untuk styling aplikasi
- `script.js`: File JavaScript untuk logika aplikasi

## Responsive Design

Aplikasi ini dirancang untuk bekerja dengan baik di berbagai ukuran layar, dari desktop hingga perangkat mobile.