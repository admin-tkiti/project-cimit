# Sistem Manajemen Data Mahasiswa

Aplikasi web full-stack sederhana untuk mengelola data mahasiswa dengan fitur autentikasi (Login & Logout) berbasis JWT dan operasi CRUD (Create, Read, Update, Delete) yang terhubung ke database MySQL.

---

## 1. Deskripsi Aplikasi

**Sistem Manajemen Data Mahasiswa** adalah aplikasi administrasi berbasis web yang memungkinkan administrator untuk masuk ke sistem, melihat ringkasan jumlah mahasiswa pada dashboard, serta mengelola data mahasiswa (tambah, lihat, cari berdasarkan NIM/nama, edit, dan hapus).

---

## 2. Teknologi yang Digunakan

**Frontend:**
- React.js
- Vite
- React Router DOM
- Axios
- Tailwind CSS

**Backend:**
- Node.js
- Express.js
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- mysql2

**Database:**
- MySQL

---

## 3. Persyaratan Instalasi

Pastikan perangkat Anda sudah terpasang:
- **Node.js** (disarankan versi 18 ke atas) dan **npm**
- **MySQL Server** (bisa menggunakan MySQL standalone, XAMPP, Laragon, atau Docker)

---

## 4. Cara Membuat Database

1. Jalankan MySQL Server Anda.
2. Impor file `database/schema.sql` ke MySQL:
   - Menggunakan terminal MySQL:
     ```bash
     mysql -u root -p < database/schema.sql
     ```
   - Atau buka **phpMyAdmin** / **MySQL Workbench**, lalu jalankan isi file `database/schema.sql` untuk membuat database `db_manajemen_mahasiswa` beserta tabel `users` dan `mahasiswa`.
3. Jalankan database seeder untuk membuat akun administrator awal (pastikan langkah 5 & instalasi backend sudah dilakukan):
   ```bash
   cd backend
   npm run seed
   ```
   *(Atau dari folder root: `node database/seed.js`)*

---

## 5. Cara Mengatur Environment Variables

### Backend
Salin file `backend/.env.example` menjadi `backend/.env`:

```bash
cd backend
cp .env.example .env
```

Lalu sesuaikan isinya dengan konfigurasi MySQL lokal Anda:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=db_manajemen_mahasiswa
JWT_SECRET=ganti_dengan_secret_key_yang_aman
```

### Frontend (Opsional)
Secara default frontend terhubung ke `http://localhost:5000/api`. Jika backend berjalan di URL/port berbeda, salin `frontend/.env.example` menjadi `frontend/.env` dan ubah `VITE_API_URL`.

---

## 6. Cara Menjalankan Backend

```bash
cd backend
npm install
npm run seed
npm run dev
```

Server backend akan berjalan di `http://localhost:5000`.
Cek status API melalui `http://localhost:5000/api/health`.

---

## 7. Cara Menjalankan Frontend

Buka terminal baru, lalu jalankan:

```bash
cd frontend
npm install
npm run dev
```

Aplikasi frontend dapat diakses melalui browser di `http://localhost:5173`.

---

## 8. Akun Login Administrator

Setelah menjalankan database seeder (`npm run seed`), gunakan kredensial berikut untuk login:

- **Username:** `admin`
- **Password:** `admin123`

---

## 9. Daftar Endpoint API

### Authentication
| Method | Endpoint | Deskripsi | Auth |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | Login dengan username & password, mengembalikan token JWT | Tidak |
| `GET` | `/api/auth/me` | Mengambil data pengguna yang sedang login | Ya (Bearer Token) |

### Mahasiswa
| Method | Endpoint | Deskripsi | Auth |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/mahasiswa` | Mengambil semua data mahasiswa (mendukung query `?search=`) | Ya (Bearer Token) |
| `GET` | `/api/mahasiswa/:id` | Mengambil detail mahasiswa berdasarkan ID | Ya (Bearer Token) |
| `POST` | `/api/mahasiswa` | Menambahkan data mahasiswa baru | Ya (Bearer Token) |
| `PUT` | `/api/mahasiswa/:id` | Memperbarui data mahasiswa berdasarkan ID | Ya (Bearer Token) |
| `DELETE` | `/api/mahasiswa/:id` | Menghapus data mahasiswa berdasarkan ID | Ya (Bearer Token) |

---

## 10. Cara Melakukan Pengujian Aplikasi

1. **Autentikasi:**
   - Akses `http://localhost:5173/dashboard` sebelum login -> pastikan otomatis diarahkan ke `/login`.
   - Coba login dengan username/password salah -> pastikan muncul pesan error.
   - Login dengan `admin` / `admin123` -> pastikan berhasil masuk ke halaman Dashboard dan nama pengguna tampil di topbar.
2. **Dashboard:**
   - Pastikan kartu statistik menampilkan total data mahasiswa yang sesuai dengan database.
3. **CRUD Data Mahasiswa:**
   - **Create:** Buka menu **Data Mahasiswa** -> klik **Tambah Mahasiswa**, isi form, lalu simpan. Coba masukkan NIM atau email yang sama -> pastikan muncul pesan error duplikat.
   - **Read & Search:** Pastikan data mahasiswa muncul di tabel. Coba cari berdasarkan NIM atau nama di kolom pencarian.
   - **Update:** Klik **Edit** pada salah satu baris -> pastikan form terisi otomatis dengan data sebelumnya, ubah data, lalu simpan.
   - **Delete:** Klik **Hapus** -> pastikan muncul dialog konfirmasi, klik **Ya, Hapus**, dan pastikan data terhapus dari tabel dan database.
4. **Logout:**
   - Klik tombol **Logout** -> pastikan diarahkan kembali ke `/login` dan tidak bisa mengakses `/dashboard` tanpa login ulang.

---

## 11. Deployment dengan Docker Compose

Proyek ini juga sudah dilengkapi `docker-compose.yml`, `backend/Dockerfile`, dan `frontend/Dockerfile` (Nginx + reverse proxy `/api/`).

### Menjalankan dengan Docker Compose

1. Pastikan **Docker** dan **Docker Compose** sudah terpasang.
2. (Opsional) Atur environment variables (`DB_PASSWORD`, `JWT_SECRET`, `FRONTEND_PORT`) melalui file `.env` di root proyek atau langsung lewat environment shell.
3. Jalankan perintah berikut di root proyek:
   ```bash
   docker compose up -d --build
   ```
4. Docker Compose akan otomatis:
   - Menjalankan container MySQL 8.0 dan mengimpor `database/schema.sql`.
   - Menjalankan seeder akun admin (`admin` / `admin123`) dan menyalakan server backend di port `5000`.
   - Mem-build frontend React dan menyajikannya melalui Nginx di `http://localhost:8080`.
5. Untuk menghentikan container:
   ```bash
   docker compose down
   ```
