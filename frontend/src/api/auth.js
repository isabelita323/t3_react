const API_URL = (
  import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:4000' : '')
).replace(/\/+$/, '')
const TOKEN_KEY = 'aurea_token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`

  let res
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('No pudimos conectar con el servidor. Inténtalo de nuevo.')
  }

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const error = new Error(data.message || 'Ocurrió un error inesperado.')
    error.status = res.status
    throw error
  }
  return data
}

export async function registerUser({ name, email, password }) {
  const data = await request('/auth/register', { method: 'POST', body: { name, email, password } })
  saveToken(data.token)
  return data.user
}

export async function loginUser({ email, password, role }) {
  const data = await request('/auth/login', { method: 'POST', body: { email, password, role } })
  saveToken(data.token)
  return data.user
}

export const forgotPassword = (email) =>
  request('/auth/forgot-password', { method: 'POST', body: { email } })

// Restaura la sesión al recargar la página. Devuelve null si no hay sesión válida.
export async function fetchCurrentUser() {
  if (!getToken()) return null
  try {
    const data = await request('/auth/me', { auth: true })
    return data.user
  } catch (err) {
    if (err.status === 401) clearToken()
    return null
  }
}
