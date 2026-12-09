const path = require('path');
const { createRequire } = require('module');

// Resolve dependencies from backend/node_modules so seed.js can run from root or backend/
const backendRequire = createRequire(path.join(__dirname, '../backend/package.json'));
const dotenv = backendRequire('dotenv');
const mysql = backendRequire('mysql2/promise');
const bcrypt = backendRequire('bcryptjs');

dotenv.config({ path: path.join(__dirname, '../backend/.env') });

async function seed() {
  let connection;
  try {
    const dbName = process.env.DB_NAME || 'db_manajemen_mahasiswa';

    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      port: Number(process.env.DB_PORT) || 3306,
      allowPublicKeyRetrieval: true,
    });

    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbName.replace(/`/g, '')}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await connection.changeUser({ database: dbName });

    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS mahasiswa (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nim VARCHAR(20) NOT NULL UNIQUE,
        nama VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        program_studi VARCHAR(100) NOT NULL,
        angkatan INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    const username = 'admin';
    const plainPassword = 'admin123';
    const name = 'Administrator';

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(plainPassword, salt);

    const [existing] = await connection.execute(
      'SELECT id FROM users WHERE username = ?',
      [username]
    );

    if (existing.length > 0) {
      await connection.execute(
        'UPDATE users SET password = ?, name = ? WHERE username = ?',
        [hashedPassword, name, username]
      );
      console.log('Akun administrator sudah ada, password dan nama diperbarui.');
    } else {
      await connection.execute(
        'INSERT INTO users (username, password, name) VALUES (?, ?, ?)',
        [username, hashedPassword, name]
      );
      console.log('Akun administrator berhasil dibuat (username: admin).');
    }
  } catch (error) {
    console.error('Gagal menjalankan database seeder:', error.message);
    process.exitCode = 1;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seed();
