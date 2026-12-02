const express = require("express");
const jwt = require("jsonwebtoken");
const { pool, dbConfig, initDb, verifyPassword } = require("../config/database");
const { askGeminiOrFallback } = require("../../ai");
const { getAllMateri, getAllSoal, getAllUsers, getStats } = require("../models/dataModel");
const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || process.env.AUTH_SECRET || "mathventure-jwt-secret";
router.get("/health", async (_req, res) => {
  try {
    await initDb();
    res.json({
      ok: true,
      status: "success",
      service: "mathventure-backend",
      database: "mysql",
      dbName: dbConfig.database,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(503).json({
      ok: false,
      status: "error",
      service: "mathventure-backend",
      database: "mysql",
      error: err.message,
    });
  }
});

router.get("/stats", async (_req, res) => {
  res.json(await getStats());
});

router.get("/bootstrap", async (_req, res) => {
  const [materi, soal, users, stats] = await Promise.all([
    getAllMateri(),
    getAllSoal(),
    getAllUsers(),
    getStats(),
  ]);
  res.json({ materi, soal, users, stats });
});

// ==========================================
// 2. AUTHENTICATION (Admin & Student) + JWT
// ==========================================
router.post("/auth/login", async (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const password = String(req.body?.password ?? "");

  if (!email || !password) {
    return res.status(400).json({ ok: false, message: "Email dan password wajib diisi." });
  }

  const [rows] = await pool.execute(
    "SELECT id, email, password_hash, name FROM admins WHERE LOWER(email) = ? LIMIT 1",
    [email]
  );
  const admin = rows[0];

  if (!admin || !verifyPassword(password, admin.password_hash)) {
    return res.status(401).json({ ok: false, message: "Email atau password salah." });
  }

  const token = jwt.sign(
    { id: admin.id, email: admin.email, role: "admin" },
    JWT_SECRET,
    { expiresIn: "8h" }
  );

  return res.json({
    ok: true,
    token,
    admin: {
      id: admin.id,
      email: admin.email,
      name: admin.name,
    },
  });
});

// Endpoint login siswa (terhubung dengan Flutter mathventure-mobile & Kelola User di Admin)
router.post("/auth/student-login", async (req, res) => {
  const nama = String(req.body?.nama ?? "").trim();
  const kelas = String(req.body?.kelas ?? "").trim();
  const sekolah = String(req.body?.sekolah ?? "").trim();

  if (!nama) {
    return res.status(400).json({ ok: false, message: "Nama wajib diisi." });
  }

  const [rows] = await pool.execute(
    "SELECT id, nama, kelas, sekolah FROM users WHERE LOWER(nama) = LOWER(?) LIMIT 1",
    [nama]
  );
  const user = rows[0];

  if (!user) {
    return res.status(404).json({
      ok: false,
      message: "Mohon maaf nama tidak terdaftar segera hubungi admin",
    });
  }

  const token = jwt.sign(
    { id: user.id, nama: user.nama, role: "student" },
    JWT_SECRET,
    { expiresIn: "24h" }
  );

  return res.json({
    ok: true,
    token,
    user: {
      ...user,
      inputKelas: kelas || user.kelas,
      inputSekolah: sekolah || user.sekolah,
    },
  });
});

// ==========================================
// 3. CRUD MATERI
// ==========================================
router.get("/materi", async (_req, res) => {
  res.json(await getAllMateri());
});

router.get("/materi/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [rows] = await pool.execute(
    "SELECT id, judul, deskripsi, created_at AS createdAt, updated_at AS updatedAt FROM materi WHERE id = ? LIMIT 1",
    [id]
  );
  const item = rows[0];

  if (!item) {
    return res.status(404).json({ message: "Materi tidak ditemukan." });
  }
  res.json(item);
});

router.post("/materi", async (req, res) => {
  const judul = String(req.body?.judul ?? "").trim();
  const deskripsi = String(req.body?.deskripsi ?? "").trim();

  if (!judul || !deskripsi) {
    return res.status(400).json({ message: "Judul materi dan deskripsi wajib diisi." });
  }

  const [result] = await pool.execute("INSERT INTO materi (judul, deskripsi) VALUES (?, ?)", [
    judul,
    deskripsi,
  ]);

  const [rows] = await pool.execute(
    "SELECT id, judul, deskripsi, created_at AS createdAt, updated_at AS updatedAt FROM materi WHERE id = ? LIMIT 1",
    [result.insertId]
  );

  res.status(201).json(rows[0]);
});

router.put("/materi/:id", async (req, res) => {
  const id = Number(req.params.id);
  const judul = String(req.body?.judul ?? "").trim();
  const deskripsi = String(req.body?.deskripsi ?? "").trim();

  if (!judul || !deskripsi) {
    return res.status(400).json({ message: "Judul materi dan deskripsi wajib diisi." });
  }

  const [existingRows] = await pool.execute("SELECT id FROM materi WHERE id = ? LIMIT 1", [id]);
  if (existingRows.length === 0) {
    return res.status(404).json({ message: "Materi tidak ditemukan." });
  }

  await pool.execute("UPDATE materi SET judul = ?, deskripsi = ?, updated_at = NOW() WHERE id = ?", [
    judul,
    deskripsi,
    id,
  ]);

  const [rows] = await pool.execute(
    "SELECT id, judul, deskripsi, created_at AS createdAt, updated_at AS updatedAt FROM materi WHERE id = ? LIMIT 1",
    [id]
  );

  res.json(rows[0]);
});

router.delete("/materi/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [existingRows] = await pool.execute("SELECT id FROM materi WHERE id = ? LIMIT 1", [id]);
  if (existingRows.length === 0) {
    return res.status(404).json({ message: "Materi tidak ditemukan." });
  }

  await pool.execute("DELETE FROM materi WHERE id = ?", [id]);
  res.json({ ok: true, id });
});

// ==========================================
// 4. CRUD SOAL
// ==========================================
router.get("/soal", async (req, res) => {
  const rawMateriId = req.query.materiId;
  if (
    rawMateriId !== undefined &&
    rawMateriId !== "" &&
    (!Number.isInteger(Number(rawMateriId)) || Number(rawMateriId) <= 0)
  ) {
    return res.status(400).json({ message: "Parameter materiId tidak valid." });
  }
  const materiId = rawMateriId ? Number(rawMateriId) : null;
  if (materiId) {
    const [filtered] = await pool.execute(
      `SELECT s.id,
              s.materi_id AS materiId,
              s.pertanyaan,
              s.jawaban,
              m.judul AS materiJudul,
              s.created_at AS createdAt,
              s.updated_at AS updatedAt
       FROM soal s
       LEFT JOIN materi m ON m.id = s.materi_id
       WHERE s.materi_id = ?
       ORDER BY s.id DESC`,
      [materiId]
    );
    return res.json(filtered);
  }
  res.json(await getAllSoal());
});

router.get("/soal/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [rows] = await pool.execute(
    `SELECT s.id,
            s.materi_id AS materiId,
            s.pertanyaan,
            s.jawaban,
            m.judul AS materiJudul,
            s.created_at AS createdAt,
            s.updated_at AS updatedAt
     FROM soal s
     LEFT JOIN materi m ON m.id = s.materi_id
     WHERE s.id = ?
     LIMIT 1`,
    [id]
  );

  if (rows.length === 0) {
    return res.status(404).json({ message: "Soal tidak ditemukan." });
  }
  res.json(rows[0]);
});

router.post("/soal", async (req, res) => {
  const materiId = Number(req.body?.materiId);
  const pertanyaan = String(req.body?.pertanyaan ?? "").trim();
  const jawaban = String(req.body?.jawaban ?? "").trim();

  if (!materiId || !pertanyaan || !jawaban) {
    return res.status(400).json({ message: "Materi, pertanyaan, dan jawaban wajib diisi." });
  }

  const [materiRows] = await pool.execute("SELECT id FROM materi WHERE id = ? LIMIT 1", [materiId]);
  if (materiRows.length === 0) {
    return res.status(400).json({ message: "Materi yang dipilih tidak ditemukan." });
  }

  const [result] = await pool.execute(
    "INSERT INTO soal (materi_id, pertanyaan, jawaban) VALUES (?, ?, ?)",
    [materiId, pertanyaan, jawaban]
  );

  const [rows] = await pool.execute(
    `SELECT s.id,
            s.materi_id AS materiId,
            s.pertanyaan,
            s.jawaban,
            m.judul AS materiJudul,
            s.created_at AS createdAt,
            s.updated_at AS updatedAt
     FROM soal s
     LEFT JOIN materi m ON m.id = s.materi_id
     WHERE s.id = ?
     LIMIT 1`,
    [result.insertId]
  );

  res.status(201).json(rows[0]);
});

router.put("/soal/:id", async (req, res) => {
  const id = Number(req.params.id);
  const materiId = Number(req.body?.materiId);
  const pertanyaan = String(req.body?.pertanyaan ?? "").trim();
  const jawaban = String(req.body?.jawaban ?? "").trim();

  if (!materiId || !pertanyaan || !jawaban) {
    return res.status(400).json({ message: "Materi, pertanyaan, dan jawaban wajib diisi." });
  }

  const [existingRows] = await pool.execute("SELECT id FROM soal WHERE id = ? LIMIT 1", [id]);
  if (existingRows.length === 0) {
    return res.status(404).json({ message: "Soal tidak ditemukan." });
  }

  const [materiRows] = await pool.execute("SELECT id FROM materi WHERE id = ? LIMIT 1", [materiId]);
  if (materiRows.length === 0) {
    return res.status(400).json({ message: "Materi yang dipilih tidak ditemukan." });
  }

  await pool.execute(
    "UPDATE soal SET materi_id = ?, pertanyaan = ?, jawaban = ?, updated_at = NOW() WHERE id = ?",
    [materiId, pertanyaan, jawaban, id]
  );

  const [rows] = await pool.execute(
    `SELECT s.id,
            s.materi_id AS materiId,
            s.pertanyaan,
            s.jawaban,
            m.judul AS materiJudul,
            s.created_at AS createdAt,
            s.updated_at AS updatedAt
     FROM soal s
     LEFT JOIN materi m ON m.id = s.materi_id
     WHERE s.id = ?
     LIMIT 1`,
    [id]
  );

  res.json(rows[0]);
});

router.delete("/soal/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [existingRows] = await pool.execute("SELECT id FROM soal WHERE id = ? LIMIT 1", [id]);
  if (existingRows.length === 0) {
    return res.status(404).json({ message: "Soal tidak ditemukan." });
  }

  await pool.execute("DELETE FROM soal WHERE id = ?", [id]);
  res.json({ ok: true, id });
});

// ==========================================
// 5. CRUD USERS (SISWA)
// ==========================================
router.get("/users", async (_req, res) => {
  res.json(await getAllUsers());
});

router.get("/users/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [rows] = await pool.execute(
    "SELECT id, nama, kelas, sekolah, created_at AS createdAt, updated_at AS updatedAt FROM users WHERE id = ? LIMIT 1",
    [id]
  );

  if (rows.length === 0) {
    return res.status(404).json({ message: "User tidak ditemukan." });
  }
  res.json(rows[0]);
});

router.post("/users", async (req, res) => {
  const nama = String(req.body?.nama ?? "").trim();
  const kelas = String(req.body?.kelas ?? "").trim();
  const sekolah = String(req.body?.sekolah ?? "").trim();

  if (!nama || !kelas || !sekolah) {
    return res.status(400).json({ message: "Nama, kelas, dan asal sekolah wajib diisi." });
  }

  const [result] = await pool.execute("INSERT INTO users (nama, kelas, sekolah) VALUES (?, ?, ?)", [
    nama,
    kelas,
    sekolah,
  ]);

  const [rows] = await pool.execute(
    "SELECT id, nama, kelas, sekolah, created_at AS createdAt, updated_at AS updatedAt FROM users WHERE id = ? LIMIT 1",
    [result.insertId]
  );

  res.status(201).json(rows[0]);
});

router.put("/users/:id", async (req, res) => {
  const id = Number(req.params.id);
  const nama = String(req.body?.nama ?? "").trim();
  const kelas = String(req.body?.kelas ?? "").trim();
  const sekolah = String(req.body?.sekolah ?? "").trim();

  if (!nama || !kelas || !sekolah) {
    return res.status(400).json({ message: "Nama, kelas, dan asal sekolah wajib diisi." });
  }

  const [existingRows] = await pool.execute("SELECT id FROM users WHERE id = ? LIMIT 1", [id]);
  if (existingRows.length === 0) {
    return res.status(404).json({ message: "User tidak ditemukan." });
  }

  await pool.execute(
    "UPDATE users SET nama = ?, kelas = ?, sekolah = ?, updated_at = NOW() WHERE id = ?",
    [nama, kelas, sekolah, id]
  );

  const [rows] = await pool.execute(
    "SELECT id, nama, kelas, sekolah, created_at AS createdAt, updated_at AS updatedAt FROM users WHERE id = ? LIMIT 1",
    [id]
  );

  res.json(rows[0]);
});

router.delete("/users/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [existingRows] = await pool.execute("SELECT id FROM users WHERE id = ? LIMIT 1", [id]);
  if (existingRows.length === 0) {
    return res.status(404).json({ message: "User tidak ditemukan." });
  }

  await pool.execute("DELETE FROM users WHERE id = ?", [id]);
  res.json({ ok: true, id });
});

// ==========================================
// 6. CRUD GAMES
// ==========================================

// GET: Mengambil semua data games
router.get("/games", async (_req, res) => {
  const [rows] = await pool.query(`
    SELECT
      id,
      nama,
      deskripsi,
      kategori,
      gambar,
      status,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM games
    ORDER BY id DESC
  `);

  res.json(rows);
});

// GET: Mengambil satu game berdasarkan ID
router.get("/games/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "ID game tidak valid." });
  }

  const [rows] = await pool.execute(
    `SELECT
      id,
      nama,
      deskripsi,
      kategori,
      gambar,
      status,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM games
    WHERE id = ?
    LIMIT 1`,
    [id]
  );

  if (rows.length === 0) {
    return res.status(404).json({ message: "Game tidak ditemukan." });
  }

  res.json(rows[0]);
});

// POST: Menambahkan game baru
router.post("/games", async (req, res) => {
  const nama = String(req.body?.nama ?? "").trim();
  const deskripsi = String(req.body?.deskripsi ?? "").trim();
  const kategori = String(req.body?.kategori ?? "").trim();
  const gambar = String(req.body?.gambar ?? "").trim() || null;
  const status = String(req.body?.status ?? "aktif").trim().toLowerCase();

  if (!nama || !deskripsi || !kategori) {
    return res.status(400).json({
      message: "Nama, deskripsi, dan kategori game wajib diisi."
    });
  }

  if (!["aktif", "nonaktif"].includes(status)) {
    return res.status(400).json({
      message: "Status game harus aktif atau nonaktif."
    });
  }

  const [result] = await pool.execute(
    `INSERT INTO games (nama, deskripsi, kategori, gambar, status)
     VALUES (?, ?, ?, ?, ?)`,
    [nama, deskripsi, kategori, gambar, status]
  );

  const [rows] = await pool.execute(
    `SELECT
      id,
      nama,
      deskripsi,
      kategori,
      gambar,
      status,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM games
    WHERE id = ?
    LIMIT 1`,
    [result.insertId]
  );

  res.status(201).json(rows[0]);
});

// PUT: Mengubah data game
router.put("/games/:id", async (req, res) => {
  const id = Number(req.params.id);
  const nama = String(req.body?.nama ?? "").trim();
  const deskripsi = String(req.body?.deskripsi ?? "").trim();
  const kategori = String(req.body?.kategori ?? "").trim();
  const gambar = String(req.body?.gambar ?? "").trim() || null;
  const status = String(req.body?.status ?? "").trim().toLowerCase();

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "ID game tidak valid." });
  }

  if (!nama || !deskripsi || !kategori) {
    return res.status(400).json({
      message: "Nama, deskripsi, dan kategori game wajib diisi."
    });
  }

  if (!["aktif", "nonaktif"].includes(status)) {
    return res.status(400).json({
      message: "Status game harus aktif atau nonaktif."
    });
  }

  const [existingRows] = await pool.execute(
    "SELECT id FROM games WHERE id = ? LIMIT 1",
    [id]
  );

  if (existingRows.length === 0) {
    return res.status(404).json({ message: "Game tidak ditemukan." });
  }

  await pool.execute(
    `UPDATE games
     SET nama = ?, deskripsi = ?, kategori = ?, gambar = ?, status = ?
     WHERE id = ?`,
    [nama, deskripsi, kategori, gambar, status, id]
  );

  const [rows] = await pool.execute(
    `SELECT
      id,
      nama,
      deskripsi,
      kategori,
      gambar,
      status,
      created_at AS createdAt,
      updated_at AS updatedAt
    FROM games
    WHERE id = ?
    LIMIT 1`,
    [id]
  );

  res.json(rows[0]);
});

// DELETE: Menghapus game
router.delete("/games/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "ID game tidak valid." });
  }

  const [existingRows] = await pool.execute(
    "SELECT id FROM games WHERE id = ? LIMIT 1",
    [id]
  );

  if (existingRows.length === 0) {
    return res.status(404).json({ message: "Game tidak ditemukan." });
  }

  await pool.execute("DELETE FROM games WHERE id = ?", [id]);

  res.json({ ok: true, id });
});

// ==========================================
// 7. TANYA AI (HYBRID GEMINI AI + SMART MATH TUTOR)
// ==========================================
router.post("/ai/chat", async (req, res) => {
  const message = String(req.body?.message ?? "").trim();
  const userName = String(req.body?.userName ?? "Teman").trim() || "Teman";
  const topic = String(req.body?.topic ?? "").trim();
  const mode = String(req.body?.mode ?? "").trim();
  const pendingQuestion = req.body?.pendingQuestion ?? null;
  const history = Array.isArray(req.body?.history) ? req.body.history : [];

  if (!message) {
    return res.status(400).json({ ok: false, message: "Pertanyaan tidak boleh kosong." });
  }

  let materiList = [];
  let soalList = [];
  try {
    await initDb();
    [materiList, soalList] = await Promise.all([getAllMateri(), getAllSoal()]);
  } catch {
    // Jika MySQL sedang offline, tetap lanjutkan dengan Smart Math AI
  }

  const aiResult = await askGeminiOrFallback({
    message,
    userName,
    topic,
    mode,
    pendingQuestion,
    history,
    materiList,
    soalList,
  });

  return res.json({
    ok: true,
    ...aiResult,
  });
});


module.exports = router;
