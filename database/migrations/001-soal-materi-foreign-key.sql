-- Jalankan hanya setelah backup database.
USE mathventure;

-- 1) Periksa soal yang tidak punya materi induk. Hasil harus kosong.
SELECT s.id, s.materi_id
FROM soal s
LEFT JOIN materi m ON m.id = s.materi_id
WHERE m.id IS NULL;

-- 2) Jika query di atas kosong dan FK belum ada, tambahkan relasi.
-- Periksa dulu di information_schema.REFERENTIAL_CONSTRAINTS agar tidak duplikat.
ALTER TABLE soal
  ADD INDEX idx_soal_materi_id (materi_id),
  ADD CONSTRAINT fk_soal_materi
    FOREIGN KEY (materi_id) REFERENCES materi(id)
    ON UPDATE CASCADE ON DELETE CASCADE;
