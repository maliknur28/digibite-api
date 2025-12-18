# REST API Digibite

## Installation

Prerequisites:

- Node.js (v18+ direkomendasikan) dan `npm`
- MySQL server yang berjalan

1. Clone repository

```bash
git clone <REPO_URL>
cd digibite-api
```

2. Install dependency

```bash
npm install
```

3. Buat file environment

Buat file `.env` di root project dan tambahkan variabel berikut (ganti nilainya sesuai lingkungan Anda):

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_db_password
DB_NAME=db_digibite
JWT_SECRET=your_jwt_secret
```

4. Siapkan database

Jalankan MySQL dan buat database yang sesuai `DB_NAME` di atas.

5. Menjalankan aplikasi

- Mode development (dengan `nodemon`):

```bash
npm run dev
```

API akan tersedia di `http://localhost:PORT` (default `3000`). Endpoint auth berada di `/api/auth`.

Catatan singkat:

- Pastikan variabel `JWT_SECRET` diisi agar fitur otentikasi bekerja.
- File koneksi database ada di `src/config/database.js` dan aplikasi membaca variabel dari `.env`.
- Jika menemukan error koneksi, periksa kredensial database dan bahwa MySQL menerima koneksi dari host Anda.
