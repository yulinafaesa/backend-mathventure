const path = require("node:path");
const crypto = require("node:crypto");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const mysql = require("mysql2/promise");

dotenv.config({ path: path.join(__dirname, "../../.env") });

const dbConfig = {
  host: process.env.DB_HOST || "127.0.0.1",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "mathventure",
};

const pool = mysql.createPool({
  host: dbConfig.host,
  port: dbConfig.port,
  user: dbConfig.user,
  password: dbConfig.password,
  database: dbConfig.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true,
});

function hashPassword(password) {
  return bcrypt.hashSync(password, 10);
}

function verifyPassword(password, storedHash) {
  if (!storedHash) return false;
  if (storedHash.startsWith("$2a$") || storedHash.startsWith("$2b$") || storedHash.startsWith("$2y$")) {
    return bcrypt.compareSync(password, storedHash);
  }
  const sha256Hex = crypto.createHash("sha256").update(password).digest("hex");
  return storedHash === sha256Hex;
}

let isInitialized = false;
let initPromise = null;

async function initDb() {
  if (isInitialized) return;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {
      // 1. Pastikan database sudah dibuat di MySQL
      const rootConn = await mysql.createConnection({
        host: dbConfig.host,
        port: dbConfig.port,
        user: dbConfig.user,
        password: dbConfig.password,
      });

      await rootConn.query(
        `CREATE DATABASE IF NOT EXISTS \`${dbConfig.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
      );
      await rootConn.end();

      // 2. Buat tabel-tabel jika belum ada
      await pool.query(`
        CREATE TABLE IF NOT EXISTS admins (
          id INT AUTO_INCREMENT PRIMARY KEY,
          email VARCHAR(255) NOT NULL UNIQUE,
          password_hash VARCHAR(255) NOT NULL,
          name VARCHAR(255) NOT NULL DEFAULT 'Admin',
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS materi (
          id INT AUTO_INCREMENT PRIMARY KEY,
          judul VARCHAR(255) NOT NULL,
          deskripsi TEXT NOT NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS soal (
          id INT AUTO_INCREMENT PRIMARY KEY,
          materi_id INT NOT NULL,
          pertanyaan TEXT NOT NULL,
          jawaban TEXT NOT NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          CONSTRAINT fk_soal_materi
            FOREIGN KEY (materi_id) REFERENCES materi(id)
            ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          nama VARCHAR(255) NOT NULL,
          kelas VARCHAR(100) NOT NULL,
          sekolah VARCHAR(255) NOT NULL,
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);


      // 3. Buat tabel games
      await pool.query(`
        CREATE TABLE IF NOT EXISTS games (
          id INT AUTO_INCREMENT PRIMARY KEY,
          nama VARCHAR(255) NOT NULL,
          deskripsi TEXT NOT NULL,
          kategori VARCHAR(100) NOT NULL,
          gambar VARCHAR(500) DEFAULT NULL,
          status ENUM('aktif', 'nonaktif') NOT NULL DEFAULT 'aktif',
          created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
      `);


      // 2b. Relasi data: setiap soal wajib terhubung ke satu materi.
      // Migrasi aman: tidak menghapus/mengubah baris yatim; hentikan dengan pesan jelas.
      const [orphanRows] = await pool.query(`
        SELECT s.id, s.materi_id
        FROM soal s
        LEFT JOIN materi m ON m.id = s.materi_id
        WHERE m.id IS NULL
        LIMIT 10
      `);
      if (orphanRows.length > 0) {
        const sample = orphanRows.map((row) => `soal#${row.id} (materi_id=${row.materi_id})`).join(", ");
        throw new Error(
          `Ditemukan soal tanpa materi yang valid: ${sample}. Perbaiki relasi data tersebut terlebih dahulu; data tidak dihapus otomatis.`
        );
      }

      const [fkRows] = await pool.query(`
        SELECT CONSTRAINT_NAME, DELETE_RULE
        FROM information_schema.REFERENTIAL_CONSTRAINTS
        WHERE CONSTRAINT_SCHEMA = ? AND TABLE_NAME = 'soal'
          AND REFERENCED_TABLE_NAME = 'materi'
      `, [dbConfig.database]);

      const cascadeFk = fkRows.find((row) => String(row.DELETE_RULE).toUpperCase() === "CASCADE");
      if (!cascadeFk) {
        // Lepas FK lama yang tidak memakai CASCADE agar aturan relasi konsisten.
        for (const fk of fkRows) {
          await pool.query(`ALTER TABLE soal DROP FOREIGN KEY \`${String(fk.CONSTRAINT_NAME).replace(/`/g, "")}\``);
        }
        const [indexes] = await pool.query(`
          SELECT INDEX_NAME FROM information_schema.STATISTICS
          WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'soal' AND COLUMN_NAME = 'materi_id'
        `, [dbConfig.database]);
        if (indexes.length === 0) {
          await pool.query("ALTER TABLE soal ADD INDEX idx_soal_materi_id (materi_id)");
        }
        await pool.query(`
          ALTER TABLE soal
          ADD CONSTRAINT fk_soal_materi
          FOREIGN KEY (materi_id) REFERENCES materi(id)
          ON UPDATE CASCADE ON DELETE CASCADE
        `);
      }

      // 3. Seed default admin jika belum ada
      const [[adminRow]] = await pool.query("SELECT COUNT(*) AS count FROM admins");
      if (Number(adminRow.count) === 0) {
        const defaultEmail = (process.env.ADMIN_EMAIL || "adminmathventure@gmail.com").toLowerCase();
        const defaultPassword = process.env.ADMIN_PASSWORD || "Admin@123456";
        await pool.execute("INSERT INTO admins (email, password_hash, name) VALUES (?, ?, ?)", [
          defaultEmail,
          hashPassword(defaultPassword),
          "Admin MathVenture",
        ]);
      }

      // 4. Seed data awal materi & soal jika tabel materi masih kosong
      const [[materiRow]] = await pool.query("SELECT COUNT(*) AS count FROM materi");
      if (Number(materiRow.count) === 0) {
        const initialMateri = [
          {
            id: 1,
            judul: "Mengenal Bilangan",
            deskripsi:
              "Bilangan dapat diurutkan dari yang terkecil hingga terbesar dengan membandingkan nilai tempatnya. Bilangan dengan ratusan yang lebih kecil diletakkan lebih dahulu. Jadi, urutan bilangan dari yang terkecil adalah 125, 238, 341, kemudian 456.",
          },
          { id: 2, judul: "Nilai Tempat", deskripsi: "Mengenal satuan, puluhan, dan ratusan" },
          { id: 3, judul: "Penjumlahan", deskripsi: "Penjumlahan bersusun hingga ratusan" },
          { id: 4, judul: "Pengurangan", deskripsi: "Pengurangan bersusun dengan meminjam" },
        ];
        for (const m of initialMateri) {
          await pool.execute("INSERT INTO materi (id, judul, deskripsi) VALUES (?, ?, ?)", [
            m.id,
            m.judul,
            m.deskripsi,
          ]);
        }

        const initialSoal = [
          { id: 1, materiId: 1, pertanyaan: "456", jawaban: "Empat Ratus Lima Puluh Enam" },
          { id: 2, materiId: 1, pertanyaan: "809", jawaban: "Delapan Ratus Sembilan" },
          { id: 3, materiId: 2, pertanyaan: "Angka 7 pada 372 bernilai ...", jawaban: "Puluhan" },
          { id: 4, materiId: 3, pertanyaan: "235 + 148 = ...", jawaban: "383" },
          { id: 5, materiId: 4, pertanyaan: "502 - 267 = ...", jawaban: "235" },
        ];
        for (const s of initialSoal) {
          await pool.execute("INSERT INTO soal (id, materi_id, pertanyaan, jawaban) VALUES (?, ?, ?, ?)", [
            s.id,
            s.materiId,
            s.pertanyaan,
            s.jawaban,
          ]);
        }
      }

      // 5. Seed data awal users jika tabel users masih kosong (Khusus Kelas 3 SD)
      const [[userRow]] = await pool.query("SELECT COUNT(*) AS count FROM users");
      if (Number(userRow.count) === 0) {
        const initialUsers = [
          { id: 1, nama: "Eca", kelas: "3 SD", sekolah: "SD Brawijaya" },
          { id: 2, nama: "Rafi Akbar", kelas: "3 SD", sekolah: "SD Brawijaya" },
          { id: 3, nama: "Naura Azzahra", kelas: "3 SD", sekolah: "SDN Sumbersari 1" },
          { id: 4, nama: "Daffa Pratama", kelas: "3 SD", sekolah: "SD Islam Malang" },
          { id: 5, nama: "Kirana Larasati", kelas: "3 SD", sekolah: "SDN Lowokwaru 3" },
        ];
        for (const u of initialUsers) {
          await pool.execute("INSERT INTO users (id, nama, kelas, sekolah) VALUES (?, ?, ?, ?)", [
            u.id,
            u.nama,
            u.kelas,
            u.sekolah,
          ]);
        }
      } else {
        // Seragamkan data seed lama ke kelas 3 SD agar sinkron antara Dashboard & Kelola User Admin
        await pool.query("UPDATE users SET kelas = '3 SD' WHERE kelas IN ('2 SD', '4 SD')");
      }

      // 6. Seed data awal games jika tabel games masih kosong
      const [[gamesRow]] = await pool.query("SELECT COUNT(*) AS count FROM games");
      if (Number(gamesRow.count) === 0) {
        const initialGames = [
          {
            id: 1,
            nama: "Spin Game",
            deskripsi: "Putar roda keberuntungan matematika dan jawab soal yang terpilih dengan tepat!",
            kategori: "Campuran",
            gambar: null,
            status: "aktif",
          },
          {
            id: 2,
            nama: "Flash Card",
            deskripsi: "Kartu kilat interaktif untuk melatih kecepatan berhitung dan daya ingat matematika.",
            kategori: "Campuran",
            gambar: null,
            status: "aktif",
          },
          {
            id: 3,
            nama: "Menjodohkan",
            deskripsi: "Hubungkan kartu soal matematika di sebelah kiri dengan pasangan jawaban yang tepat di sebelah kanan.",
            kategori: "Logika",
            gambar: null,
            status: "aktif",
          },
        ];
        for (const g of initialGames) {
          await pool.execute(
            "INSERT INTO games (id, nama, deskripsi, kategori, gambar, status) VALUES (?, ?, ?, ?, ?, ?)",
            [g.id, g.nama, g.deskripsi, g.kategori, g.gambar, g.status]
          );
        }
      }

      isInitialized = true;
    } finally {
      initPromise = null;
    }
  })();

  return initPromise;
}

module.exports = {
  pool,
  dbConfig,
  initDb,
  hashPassword,
  verifyPassword,
};
