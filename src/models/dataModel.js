const { pool } = require("../config/database");
async function getAllMateri() {
 const [rows] = await pool.query("SELECT id, judul, deskripsi, created_at AS createdAt, updated_at AS updatedAt FROM materi ORDER BY id DESC"); return rows;
}
async function getAllSoal() {
 const [rows] = await pool.query(`SELECT s.id, s.materi_id AS materiId, s.pertanyaan, s.jawaban, m.judul AS materiJudul, s.created_at AS createdAt, s.updated_at AS updatedAt FROM soal s INNER JOIN materi m ON m.id = s.materi_id ORDER BY s.id DESC`); return rows;
}
async function getAllUsers() {
 const [rows] = await pool.query("SELECT id, nama, kelas, sekolah, created_at AS createdAt, updated_at AS updatedAt FROM users ORDER BY id DESC"); return rows;
}
async function getStats() {
 const [[m]] = await pool.query("SELECT COUNT(*) AS count FROM materi"); const [[s]] = await pool.query("SELECT COUNT(*) AS count FROM soal"); const [[u]] = await pool.query("SELECT COUNT(*) AS count FROM users");
 return { totalMateri:Number(m.count), totalSoal:Number(s.count), totalUsers:Number(u.count) };
}
module.exports = { getAllMateri, getAllSoal, getAllUsers, getStats };
