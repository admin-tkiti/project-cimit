const pool = require('../config/db');

async function getAllMahasiswa(search = '') {
  const keyword = search.trim();
  if (keyword) {
    const pattern = `%${keyword}%`;
    const [rows] = await pool.execute(
      `SELECT id, nim, nama, email, program_studi, angkatan, created_at, updated_at
       FROM mahasiswa
       WHERE nim LIKE ? OR nama LIKE ?
       ORDER BY created_at DESC`,
      [pattern, pattern]
    );
    return rows;
  }

  const [rows] = await pool.execute(
    `SELECT id, nim, nama, email, program_studi, angkatan, created_at, updated_at
     FROM mahasiswa
     ORDER BY created_at DESC`
  );
  return rows;
}

async function getMahasiswaById(id) {
  const [rows] = await pool.execute(
    `SELECT id, nim, nama, email, program_studi, angkatan, created_at, updated_at
     FROM mahasiswa
     WHERE id = ?
     LIMIT 1`,
    [id]
  );
  return rows[0] || null;
}

async function findDuplicateNimOrEmail(nim, email, excludeId = null) {
  if (excludeId !== null) {
    const [rows] = await pool.execute(
      'SELECT id, nim, email FROM mahasiswa WHERE (nim = ? OR email = ?) AND id != ? LIMIT 1',
      [nim, email, excludeId]
    );
    return rows[0] || null;
  }

  const [rows] = await pool.execute(
    'SELECT id, nim, email FROM mahasiswa WHERE nim = ? OR email = ? LIMIT 1',
    [nim, email]
  );
  return rows[0] || null;
}

async function createMahasiswa({ nim, nama, email, program_studi, angkatan }) {
  const [result] = await pool.execute(
    `INSERT INTO mahasiswa (nim, nama, email, program_studi, angkatan)
     VALUES (?, ?, ?, ?, ?)`,
    [nim, nama, email, program_studi, angkatan]
  );
  return getMahasiswaById(result.insertId);
}

async function updateMahasiswa(id, { nim, nama, email, program_studi, angkatan }) {
  await pool.execute(
    `UPDATE mahasiswa
     SET nim = ?, nama = ?, email = ?, program_studi = ?, angkatan = ?
     WHERE id = ?`,
    [nim, nama, email, program_studi, angkatan, id]
  );
  return getMahasiswaById(id);
}

async function deleteMahasiswa(id) {
  const [result] = await pool.execute('DELETE FROM mahasiswa WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = {
  getAllMahasiswa,
  getMahasiswaById,
  findDuplicateNimOrEmail,
  createMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
};
