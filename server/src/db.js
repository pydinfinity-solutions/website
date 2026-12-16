import mysql from 'mysql2/promise';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');

const cfg = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'pyd_website'
};

let pool = null;
export const getPool = () => pool;
export const dbMode = () => (pool ? 'mysql' : 'json-file');

const TABLES = [
  `CREATE TABLE IF NOT EXISTS contact_messages (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL, company VARCHAR(160) NULL, phone VARCHAR(30) NOT NULL,
    email VARCHAR(160) NOT NULL, subject VARCHAR(200) NOT NULL, message TEXT NOT NULL,
    ip VARCHAR(64) NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created (created_at)) ENGINE=InnoDB`,
  `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY, email VARCHAR(160) NOT NULL UNIQUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB`,
  `CREATE TABLE IF NOT EXISTS users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL, email VARCHAR(160) NOT NULL UNIQUE, phone VARCHAR(15) NULL,
    password_hash VARCHAR(100) NULL, google_id VARCHAR(64) NULL UNIQUE, avatar VARCHAR(400) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP) ENGINE=InnoDB`,
  `CREATE TABLE IF NOT EXISTS job_applications (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL, job_slug VARCHAR(80) NOT NULL, job_title VARCHAR(160) NOT NULL,
    full_name VARCHAR(120) NOT NULL, email VARCHAR(160) NOT NULL, phone VARCHAR(15) NOT NULL,
    location VARCHAR(120) NOT NULL, experience_years DECIMAL(4,1) NOT NULL,
    current_company VARCHAR(160) NULL, notice_period VARCHAR(40) NULL, expected_salary VARCHAR(60) NULL,
    linkedin_url VARCHAR(300) NULL, cover_note TEXT NULL,
    resume_file VARCHAR(120) NOT NULL, resume_original VARCHAR(200) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'Received',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_user_job (user_id, job_slug),
    CONSTRAINT fk_app_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE) ENGINE=InnoDB`
];

/** Connects to MySQL, creates the database and tables if missing. Contact form falls back to JSON files if MySQL is unavailable. */
export async function initDb() {
  try {
    const boot = await mysql.createConnection({ host: cfg.host, port: cfg.port, user: cfg.user, password: cfg.password });
    await boot.query(`CREATE DATABASE IF NOT EXISTS \`${cfg.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    await boot.end();
    pool = mysql.createPool({ ...cfg, waitForConnections: true, connectionLimit: 10, charset: 'utf8mb4' });
    for (const sql of TABLES) await pool.query(sql);
    console.log(`[db] MySQL connected: ${cfg.user}@${cfg.host}:${cfg.port}/${cfg.database}`);
  } catch (err) {
    pool = null;
    console.warn(`[db] MySQL not available (${err.code || err.message}). Contact form uses JSON files; sign in and job applications are disabled.`);
  }
}

async function appendJson(file, row) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const p = path.join(DATA_DIR, file);
  let rows = [];
  try { rows = JSON.parse(await fs.readFile(p, 'utf8')); } catch { /* new file */ }
  rows.push({ id: rows.length + 1, ...row, created_at: new Date().toISOString() });
  await fs.writeFile(p, JSON.stringify(rows, null, 2));
  return rows.length;
}

export async function saveContact(m) {
  if (pool) {
    const [r] = await pool.execute(
      'INSERT INTO contact_messages (name, company, phone, email, subject, message, ip) VALUES (?,?,?,?,?,?,?)',
      [m.name, m.company || null, m.phone, m.email, m.subject, m.message, m.ip || null]
    );
    return r.insertId;
  }
  return appendJson('contact_messages.json', m);
}

export async function saveSubscriber(email) {
  if (pool) { await pool.execute('INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)', [email]); return; }
  await appendJson('newsletter_subscribers.json', { email });
}
