import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { pool } from '../db.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const sql = readFileSync(join(__dirname, '../../sql/schema.sql'), 'utf8')

try {
  await pool.query(sql)
  console.log('✔ Tablas creadas / verificadas en Neon.')
} catch (err) {
  console.error('✖ Error al migrar:', err.message)
  process.exitCode = 1
} finally {
  await pool.end()
}
