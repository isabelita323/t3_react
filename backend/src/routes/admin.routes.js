import { Router } from 'express'
import { authRequired, requireRole } from '../middleware/auth.js'
import { listUsers } from '../controllers/admin.controller.js'

const router = Router()

router.use(authRequired, requireRole('admin'))
router.get('/users', listUsers)

export default router
