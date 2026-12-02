import { query } from '../db.js'

// Ejemplo de ruta protegida solo para administradores
export async function listUsers(_req, res, next) {
  try {
    const { rows } = await query(
      'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC LIMIT 200',
    )
    res.json({ users: rows })
  } catch (err) {
    next(err)
  }
}
