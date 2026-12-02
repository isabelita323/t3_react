import pg from 'pg'
import { env } from './config/env.js'

// Neon exige SSL; la cadena ya trae sslmode=require.
export const pool = new pg.Pool({
  connectionString: env.databaseUrl,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 10_000,
})

pool.on('error', (err) => {
  console.error('Error inesperado en el pool de Postgres:', err.message)
})

export const query = (text, params) => pool.query(text, params)
