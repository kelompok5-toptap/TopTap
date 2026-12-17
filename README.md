# TopTap — Website Top Up Game

**TopTap** adalah aplikasi web top up game berbasis **HTML, CSS, JavaScript, PHP, dan MySQL** yang dikembangkan sebagai tugas kelompok mata kuliah **Pemrograman Berbasis Web (PBW)**. Aplikasi ini mencakup alur pemesanan top up game, pelacakan transaksi, layanan tiket Customer Service, autentikasi pengguna, serta dashboard pengelola (admin) yang terhubung langsung ke database MySQL.

---

## Live Demo

- **Website Live:** [http://toptap-kelompok5.gt.tc/](http://toptap-kelompok5.gt.tc/)
- **Repository:** [https://github.com/kelompok5-toptap/TopTap](https://github.com/kelompok5-toptap/TopTap)

> **Catatan Akses:**
> - Gunakan awalan **`http://`** sesuai tautan di atas (bukan `https://`).
> - Buka langsung di **browser utama** (Chrome, Safari, Edge, atau Firefox) — hindari membuka lewat *in-app browser* (seperti WhatsApp/Discord) agar pengecekan cookie bawaan hosting gratis tidak mengganggu respons `api.php`.
> - Proyek ini membutuhkan backend **PHP + MySQL**, sehingga di-hosting di **InfinityFree** (bukan GitHub Pages).

---

## Fitur Utama

### Pelanggan & Pengunjung
- **Form Pemesanan Top Up:** Pilih game (seperti Mobile Legends dan lainnya), masukkan User ID pemain, pilih nominal, metode pembayaran (**QRIS**, **E-Wallet**, **Virtual Account**), serta input kode promo (contoh: `TOPTAP10`).
- **Pembayaran & Konfirmasi:** Ringkasan invoice, biaya admin, total bayar, dan tombol konfirmasi pembayaran.
- **Cek Transaksi:** Lacak status pesanan berdasarkan invoice/data transaksi.
- **Live Chat CS (Tiket Bantuan):** Kirim keluhan atau pertanyaan yang tersimpan langsung ke tabel `tickets` di database.
- **Fitur Pendukung:** Leaderboard, Artikel, halaman Bantuan, serta toggle bahasa **ID / EN**.
- **Akun Member:** Login sebagai pelanggan untuk mengakses **diskon member 5%**.

### Admin (`Dashboard Admin TopTap`)
- Ringkasan **Total Transaksi** dan **Total Pendapatan**.
- Memantau dan memperbarui **status pesanan** pelanggan.
- Meninjau daftar **tiket Customer Service**.
- Tombol **Reset Data Demo** yang dikontrol melalui konstanta `ENABLE_RESET_DEMO` pada `config.php` (`false` pada environment live).

---

## Akun Demo

Data akun awal tersedia otomatis setelah mengimpor `database.sql`:

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` |
| **Pelanggan** | `pelanggan` | `user123` |

*(Sangat disarankan hanya menggunakan kredensial demo ini untuk keperluan pengujian tugas, bukan untuk data sensitif sungguhan.)*

---

## Teknologi yang Digunakan

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** PHP 8+ (berjalan di PHP 8.4 pada server hosting)
- **Database:** MySQL / MariaDB (`users`, `transactions`, `tickets`)
- **Local Server:** XAMPP (Apache & MySQL)
- **Web Hosting:** InfinityFree

---

## Struktur File

```text
TopTap/
├── gambar game/          # Aset gambar ikon dan banner game
├── api.php               # Endpoint backend PHP (auth, transaksi, tiket, admin)
├── config.example.php    # Template konfigurasi koneksi database
├── database.sql          # Skema tabel & data awal (users, transactions, tickets)
├── index.html            # Halaman utama aplikasi
├── script.js             # Logika frontend & pemanggilan API (fetch)
├── style.css             # Styling antarmuka
├── .gitignore            # Mengabaikan file sensitif seperti config.php
└── README.md             # Dokumentasi proyek
```

*(File `config.php` sengaja tidak disertakan di repository publik karena berisi kredensial koneksi database.)*

---

## Cara Menjalankan Secara Lokal (XAMPP)

1. **Clone repository ke folder `htdocs` XAMPP**
   ```bash
   cd C:\xampp\htdocs
   git clone [https://github.com/kelompok5-toptap/TopTap.git](https://github.com/kelompok5-toptap/TopTap.git)
   ```

2. **Nyalakan Apache dan MySQL**
   Buka **XAMPP Control Panel**, lalu klik **Start** pada layanan **Apache** dan **MySQL**.

3. **Buat database & impor `database.sql`**
   - Buka **phpMyAdmin** di browser (`http://localhost/phpmyadmin` atau sesuaikan port Apache, misalnya `:8080`).
   - Buat database baru bernama **`toptap_db`**.
   - Pilih database `toptap_db`, buka tab **Import**, lalu pilih file `database.sql` dari folder `TopTap` dan jalankan proses impor.
   - Pastikan tabel **`users`**, **`transactions`**, dan **`tickets`** sudah terbentuk.

4. **Siapkan file `config.php`**
   Salin file **`config.example.php`** menjadi **`config.php`**, lalu sesuaikan konfigurasi database lokal:
   ```php
   <?php

   if (!defined('APP_BOOTSTRAPPED')) {
       http_response_code(404);
       exit;
   }

   const DB_HOST = 'localhost';
   const DB_NAME = 'toptap_db';
   const DB_USER = 'root';
   const DB_PASS = '';
   const ENABLE_RESET_DEMO = false; // Ubah ke true hanya jika perlu fitur reset lokal
   ```

5. **Buka aplikasi di browser**
   Akses `http://localhost/TopTap/` (atau `http://localhost:8080/TopTap/` jika Apache menggunakan port `8080`).

---

## Catatan Keamanan

- **Jangan pernah** mengunggah `config.php` (baik lokal maupun hosting) beserta hostname, username, atau password database hosting ke repository GitHub publik.
- Jangan mengunggah `database.sql`, `.git`, `.gitignore`, atau `config.example.php` ke folder publik (`htdocs`) server hosting.

---

## Tim Pengembang — Kelompok 5

**Program Studi Sistem Informasi — Kelas 3KA04**  
**Universitas Gunadarma** | Mata Kuliah: Pemrograman Berbasis Web

| No | Nama | NPM |
| :-: | :--- | :--- |
| 1 | Muhammad Erick Erlangga | 10124828 |
| 2 | `[Isi Nama Anggota 2]` | `[Isi NPM]` |
| 3 | `[Isi Nama Anggota 3]` | `[Isi NPM]` |
| 4 | `[Isi Nama Anggota 4]` | `[Isi NPM]` |
