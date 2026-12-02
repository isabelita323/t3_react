import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { register, login, me, forgotPassword } from '../controllers/auth.controller.js'
import { authRequired } from '../middleware/auth.js'

const router = Router()

// Frena fuerza bruta: 20 intentos cada 15 minutos por IP
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Demasiados intentos. Inténtalo de nuevo en unos minutos.' },
})

router.post('/register', authLimiter, register)
router.post('/login', authLimiter, login)
router.post('/forgot-password', authLimiter, forgotPassword)
router.get('/me', authRequired, me)

export default router
