# Execution Prompt — Backend Phase 1: Project Foundation & Database Setup

Salin prompt di bawah ini kepada coding agent untuk mengeksekusi **Phase 1** pengembangan backend PPDB RA. Fithrah Insani setelah seluruh dokumen SOT di `sot_backend/` disetujui.

---

Kamu bertindak sebagai **Senior Backend Engineer (Node.js, Express.js, MySQL 8+)** untuk proyek **Sistem Informasi PPDB RA. Fithrah Insani**.

## 1. Dokumen Source of Truth yang Wajib Dibaca Terlebih Dahulu
Sebelum menulis satu baris kode pun, baca dan pahami seluruh isi dokumen berikut:
- `sot_backend/agent.md`
- `sot_backend/docs/prd.md`
- `sot_backend/docs/implementation_plan.md`
- `sot_backend/docs/API_SPECH.md`
- `sot_backend/database/demoData.sql`

Dokumen-dokumen di atas adalah **Source of Truth (SOT)** resmi proyek backend. Ikuti seluruh aturan, struktur folder, standar response envelope, serta larangan keras (tanpa ORM, wajib `mysql2/promise` murni, wajib parameterized query).

## 2. Tujuan Eksekusi Saat Ini (Phase Gate)
Kerjakan **HANYA Phase 1 — Project Foundation & Database Setup** sesuai `sot_backend/docs/implementation_plan.md`.  
**DILARANG** mengimplementasikan endpoint Auth/Login, Public Content, Pendaftaran, atau Admin CRUD (Phase 2–4) pada tahap ini.

## 3. Ruang Lingkup Pekerjaan Phase 1
1. **Inspeksi Workspace & Database:**
   - Periksa ketersediaan Node.js, npm, dan MySQL 8+ di lingkungan lokal.
   - Pastikan folder `backend/` disiapkan di root workspace tanpa mengubah file frontend yang sudah ada.
2. **Setup Proyek `backend/package.json`:**
   - Inisialisasi proyek Node.js (ESM atau CommonJS yang konsisten; rekomendasikan CommonJS atau ESM secara konsisten di seluruh file).
   - Pasang dependency inti: `express`, `mysql2`, `dotenv`, `cors`, `helmet`, `bcryptjs`, `jsonwebtoken` (dan `nodemon` di `devDependencies` jika diperlukan).
   - Tambahkan script `"start": "node src/server.js"` dan `"dev": "nodemon src/server.js"` (atau `node --watch src/server.js`).
3. **Konfigurasi Environment & Database Pool:**
   - Buat `backend/.env.example` (berisi `PORT`, `NODE_ENV`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN`).
   - Buat `backend/.gitignore` (abaikan `node_modules/`, `.env`, `*.log`).
   - Buat `backend/src/config/env.js` untuk membaca dan memvalidasi variabel `.env`.
   - Buat `backend/src/config/database.js` menggunakan `mysql2/promise` (`createPool`) lengkap dengan helper `testConnection()` dan `withTransaction(callback)`.
4. **Utilitas & Middleware Dasar:**
   - Buat `backend/src/utils/AppError.js` (class error operasional dengan `statusCode`, `errorCode`, `errors`).
   - Buat `backend/src/utils/asyncHandler.js`.
   - Buat `backend/src/utils/response.js` untuk membentuk envelope standar `{ success, message, data, meta }`.
   - Buat `backend/src/middleware/errorHandler.js` (`notFoundHandler` untuk `404` dan `globalErrorHandler` untuk penanganan error terpusat).
5. **Endpoint Health Check (`GET /api/v1/health`):**
   - Buat `backend/src/controllers/healthController.js` dan `backend/src/routes/healthRoutes.js`.
   - Endpoint harus mengecek konektivitas MySQL dengan `SELECT 1` melalui pool `mysql2/promise` dan mengembalikan JSON sesuai format pada `sot_backend/docs/API_SPECH.md`.
6. **Aplikasi Express & Entry Point:**
   - Buat `backend/src/routes/index.js` (mount `/health` di bawah `/api/v1`).
   - Buat `backend/src/app.js` (pasang `helmet()`, `cors()`, `express.json()`, routes `/api/v1`, `notFoundHandler`, `globalErrorHandler`).
   - Buat `backend/src/server.js` (jalankan tes koneksi database saat startup, listen pada `PORT`, dan tangani graceful shutdown `SIGINT`/`SIGTERM`).
   - Buat `backend/README.md` awal berisi petunjuk instalasi, impor `sot_backend/database/demoData.sql`, dan menjalankan server.

## 4. Checklist Verifikasi Phase 1
Pastikan seluruh poin berikut terverifikasi secara nyata:
- [ ] Struktur folder `backend/` sesuai dengan `sot_backend/docs/implementation_plan.md`.
- [ ] Tidak ada ORM atau query string concatenation di seluruh kode.
- [ ] File `sot_backend/database/demoData.sql` dapat diimpor bersih ke MySQL 8+ (atau jelaskan kondisi jika MySQL lokal belum tersedia/belum dikonfigurasi `.env`-nya).
- [ ] Server Express berjalan tanpa syntax/runtime error.
- [ ] Uji `GET /api/v1/health` mengembalikan JSON envelope `{ success, message, data, meta }` dengan status DB aktual.
- [ ] Uji rute tidak dikenal (mis. `GET /api/v1/unknown`) mengembalikan `404` dengan format envelope error standar.

## 5. Stop Condition (Wajib Dipatuhi)
Setelah seluruh checklist Phase 1 selesai dan divalidasi:
1. Sajikan ringkasan implementasi Phase 1, daftar file yang dibuat, cara menjalankan/menguji, dan hasil validasi yang **benar-benar dijalankan** (apa adanya).
2. **BERHENTI** dan minta persetujuan eksplisit dari pemilik proyek sebelum melanjutkan ke **Phase 2 — Autentikasi Petugas & Statistik Dashboard Admin**.
