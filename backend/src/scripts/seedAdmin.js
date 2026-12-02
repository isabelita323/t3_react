import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { pool } from '../db.js'

const name = process.env.ADMIN_NAME || 'Administrador'
const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase()
const password = process.env.ADMIN_PASSWORD || ''

if (!email || password.length < 8) {
  console.error('Define ADMIN_EMAIL y ADMIN_PASSWORD (mínimo 8 caracteres) en tu .env')
  process.exit(1)
}

try {
  const hash = await bcrypt.hash(password, 12)
  // Si ya existe ese correo, lo convierte en admin y actualiza la contraseña
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO UPDATE
       SET role = 'admin', password_hash = EXCLUDED.password_hash, updated_at = NOW()
     RETURNING email`,
    [name, email, hash],
  )
  console.log(`✔ Administrador listo: ${rows[0].email}`)
} catch (err) {
  console.error('✖ Error:', err.message)
  process.exitCode = 1
} finally {
  await pool.end()
}
