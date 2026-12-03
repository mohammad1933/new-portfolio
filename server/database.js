import Database from 'better-sqlite3'
import bcrypt from 'bcryptjs'
import { createHash, randomBytes } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defaultPortfolio } from '../src/data/defaultPortfolio.js'

const here = dirname(fileURLToPath(import.meta.url))
const databasePath = process.env.DATABASE_PATH || (process.env.VERCEL
  ? '/tmp/portfolio.sqlite'
  : resolve(here, '../data/portfolio.sqlite'))
mkdirSync(dirname(databasePath), { recursive: true })

export const db = new Database(databasePath)
db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

db.exec(`
  CREATE TABLE IF NOT EXISTS portfolio (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    content TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS admin (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS sessions_expiry_idx ON sessions(expires_at);
`)

const hasPortfolio = db.prepare('SELECT 1 FROM portfolio WHERE id = 1').get()
if (!hasPortfolio) {
  db.prepare('INSERT INTO portfolio (id, content) VALUES (1, ?)').run(JSON.stringify(defaultPortfolio))
}

const hasAdmin = db.prepare('SELECT 1 FROM admin WHERE id = 1').get()
if (!hasAdmin) {
  db.prepare('INSERT INTO admin (id, username, password_hash) VALUES (1, ?, ?)').run(
    'mohammad',
    bcrypt.hashSync('mohammad', 12),
  )
}

export const sessionStatements = {
  add: db.prepare('INSERT INTO sessions (token_hash, created_at, expires_at) VALUES (?, ?, ?)'),
  find: db.prepare('SELECT token_hash, expires_at FROM sessions WHERE token_hash = ? AND expires_at > ?'),
  remove: db.prepare('DELETE FROM sessions WHERE token_hash = ?'),
  cleanup: db.prepare('DELETE FROM sessions WHERE expires_at <= ?'),
  removeAll: db.prepare('DELETE FROM sessions'),
}

export const portfolioStatements = {
  get: db.prepare('SELECT content, updated_at FROM portfolio WHERE id = 1'),
  save: db.prepare('UPDATE portfolio SET content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = 1'),
}

export const adminStatements = {
  get: db.prepare('SELECT id, username, password_hash FROM admin WHERE id = 1'),
  updateCredentials: db.prepare('UPDATE admin SET username = ?, password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = 1'),
}

export function createSession() {
  const token = randomBytes(32).toString('base64url')
  const tokenHash = hashSessionToken(token)
  const now = Date.now()
  const expiresAt = now + 1000 * 60 * 60 * 24 * 7
  sessionStatements.add.run(tokenHash, now, expiresAt)
  sessionStatements.cleanup.run(now)
  return { token, tokenHash, expiresAt }
}

export function hashSessionToken(token) {
  return createHash('sha256').update(token).digest('hex')
}
