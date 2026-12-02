# MathVenture Backend (refactor aman)

## Perubahan
- Struktur backend dipindah ke `src/config`, `src/controllers`, `src/middlewares`, `src/models`, `src/routes`.
- Runtime tetap JavaScript CommonJS (tidak dipaksa migrasi TypeScript) agar dependency dan integrasi frontend yang ada tidak rusak.
- Endpoint `/api/...`, nama field JSON (`materiId`, `materiJudul`, `createdAt`, dll.), metode HTTP, dan bentuk respons dipertahankan.
- Query daftar soal memakai `INNER JOIN` ke materi karena soal wajib mempunyai materi.
- Saat startup, backend memeriksa soal yatim dan memastikan foreign key `soal.materi_id -> materi.id` dengan `ON DELETE CASCADE`. Data yatim tidak dihapus otomatis; startup memberi pesan error yang menunjukkan record yang harus diperiksa.

## Struktur
```text
backend-mathventure/
├── src/
│   ├── config/database.js
│   ├── controllers/
│   ├── middlewares/errorHandler.js
│   ├── middlewares/validateId.js
│   ├── models/dataModel.js
│   ├── routes/api.js
│   ├── app.js
│   └── server.js
├── database/migrations/
├── ai.js
├── database.sql
├── db.js                 # wrapper kompatibilitas
├── index.js              # wrapper kompatibilitas
└── package.json
```

## Cara menjalankan
1. Backup database `mathventure` terlebih dahulu melalui phpMyAdmin > Export.
2. Ekstrak folder ini sebagai pengganti backend lama (simpan folder lama sebagai backup).
3. Salin `.env.example` menjadi `.env`, lalu sesuaikan kredensial MySQL dan API key AI.
4. Pastikan MySQL XAMPP aktif.
5. Jalankan `npm install`, lalu `npm run dev`.
6. Buka `http://localhost:4000/api/health`. Respons `ok: true` menandakan database siap.
7. Cek `http://localhost:4000/api/bootstrap`, lalu verifikasi `soal[].materiId` dan `soal[].materiJudul`.

## Relasi data saat ini
- `materi` 1 — N `soal`: satu materi dapat memiliki banyak soal; satu soal wajib punya satu materi.
- `users` berdiri sendiri (tidak ada tabel kelas/sekolah terpisah dalam skema saat ini).
- `games` berdiri sendiri (tidak ada tabel relasi permainan ke materi atau user dalam skema saat ini).
Tidak ditambahkan relasi baru antara user, game, dan materi karena belum ada aturan bisnis atau kontrak frontend yang membuktikan relasi tersebut.

## Penting
- Jangan jalankan `DROP DATABASE`, `TRUNCATE`, atau import ulang `database.sql` ke database yang sudah berisi data.
- Jika startup melaporkan soal yatim, periksa dan koreksi `materi_id` record tersebut secara manual setelah backup.
- Folder `node_modules` tidak disertakan; install ulang dependency dengan `npm install`.