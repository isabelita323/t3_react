import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env.js'
import { pool } from './db.js'
import authRoutes from './routes/auth.routes.js'
import adminRoutes from './routes/admin.routes.js'

const app = express()

app.set('trust proxy', 1) // necesario detrás de proxies (Render, Railway, etc.) para el rate limit
app.use(helmet())
app.use(
  cors({
    origin(origin, cb) {
      // Permite herramientas sin Origin (curl/Postman) y los orígenes configurados
      if (!origin || env.corsOrigins.includes(origin)) return cb(null, true)
      cb(new Error('Origen no permitido por CORS'))
    },
  }),
)
app.use(express.json({ limit: '10kb' }))

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1')
    res.json({ status: 'ok', db: 'ok' })
  } catch {
    res.status(500).json({ status: 'error', db: 'down' })
  }
})

app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)

app.use((_req, res) => res.status(404).json({ message: 'Ruta no encontrada.' }))

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err)
  if (err.message === 'Origen no permitido por CORS') {
    return res.status(403).json({ message: err.message })
  }
  res.status(500).json({ message: 'Ocurrió un error en el servidor.' })
})

if (!process.env.VERCEL) {
  app.listen(env.port, () => {
    console.log(`API escuchando en http://localhost:${env.port}`)
  })
}

export default app
