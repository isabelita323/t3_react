import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

export function signToken(user) {
  return jwt.sign({ role: user.role }, env.jwtSecret, {
    subject: user.id,
    expiresIn: env.jwtExpiresIn,
  })
}

// Exige un token válido: Authorization: Bearer <token>
export function authRequired(req, res, next) {
  const header = req.headers.authorization || ''
  const [scheme, token] = header.split(' ')

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Necesitas iniciar sesión.' })
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret)
    req.auth = { id: payload.sub, role: payload.role }
    next()
  } catch {
    return res.status(401).json({ message: 'Tu sesión expiró. Inicia sesión de nuevo.' })
  }
}

// Uso: router.get('/ruta', authRequired, requireRole('admin'), handler)
export const requireRole =
  (...roles) =>
  (req, res, next) => {
    if (!req.auth || !roles.includes(req.auth.role)) {
      return res.status(403).json({ message: 'No tienes permisos para esta acción.' })
    }
    next()
  }
