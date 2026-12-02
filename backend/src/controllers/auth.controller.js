import bcrypt from 'bcryptjs'
import { query } from '../db.js'
import { signToken } from '../middleware/auth.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const BCRYPT_ROUNDS = 12
// Hash falso para comparar siempre y evitar revelar si un correo existe por tiempo de respuesta
const DUMMY_HASH = bcrypt.hashSync('dummy-password', BCRYPT_ROUNDS)

const publicUser = (u) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  role: u.role,
})

export async function register(req, res, next) {
  try {
    const name = String(req.body.name ?? '').trim()
    const email = String(req.body.email ?? '').trim().toLowerCase()
    const password = String(req.body.password ?? '')

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ message: 'Escribe tu nombre (entre 2 y 100 caracteres).' })
    }
    if (!EMAIL_RE.test(email) || email.length > 255) {
      return res.status(400).json({ message: 'El correo electrónico no es válido.' })
    }
    // bcrypt solo usa los primeros 72 bytes
    if (password.length < 8 || Buffer.byteLength(password) > 72) {
      return res
        .status(400)
        .json({ message: 'La contraseña debe tener entre 8 y 72 caracteres.' })
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS)

    // El rol NUNCA viene del cliente: todo registro público es 'customer'.
    const { rows } = await query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, 'customer')
       RETURNING id, name, email, role`,
      [name, email, passwordHash],
    )

    const user = rows[0]
    return res.status(201).json({ token: signToken(user), user: publicUser(user) })
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Ya existe una cuenta con ese correo.' })
    }
    next(err)
  }
}

export async function login(req, res, next) {
  try {
    const email = String(req.body.email ?? '').trim().toLowerCase()
    const password = String(req.body.password ?? '')
    const requestedRole = req.body.role // opcional: lo que eligió en el selector

    if (!email || !password) {
      return res.status(400).json({ message: 'Ingresa tu correo y contraseña.' })
    }

    const { rows } = await query(
      'SELECT id, name, email, role, password_hash FROM users WHERE email = $1',
      [email],
    )
    const user = rows[0]

    const valid = await bcrypt.compare(password, user ? user.password_hash : DUMMY_HASH)
    if (!user || !valid) {
      return res.status(401).json({ message: 'Correo o contraseña incorrectos.' })
    }

    // Si eligió "Administrador" pero su cuenta no lo es, se rechaza.
    if (requestedRole === 'admin' && user.role !== 'admin') {
      return res.status(403).json({ message: 'Esta cuenta no tiene permisos de administrador.' })
    }

    return res.json({ token: signToken(user), user: publicUser(user) })
  } catch (err) {
    next(err)
  }
}

// Devuelve el usuario de la sesión actual (para restaurar sesión al recargar)
export async function me(req, res, next) {
  try {
    const { rows } = await query('SELECT id, name, email, role FROM users WHERE id = $1', [
      req.auth.id,
    ])
    if (!rows[0]) return res.status(401).json({ message: 'La cuenta ya no existe.' })
    return res.json({ user: publicUser(rows[0]) })
  } catch (err) {
    next(err)
  }
}

// Respuesta genérica siempre (no revela si el correo existe).
// TODO: generar token de recuperación y enviarlo con un servicio de correo (Resend, SendGrid, etc.)
export async function forgotPassword(_req, res) {
  return res.json({
    message: 'Si el correo está registrado, recibirás instrucciones para recuperar tu acceso.',
  })
}
