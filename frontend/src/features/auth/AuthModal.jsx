import { useState } from 'react'
import { forgotPassword, loginUser, registerUser } from '../../api/auth'

function AuthModal({ initialMode, onClose, onAuthenticated }) {
  const [mode, setMode] = useState(initialMode)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [role, setRole] = useState('customer')

  const isRegister = mode === 'register'
  const isRecover = mode === 'recover'

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email')).trim()
    const password = String(formData.get('password') || '')
    const name = String(formData.get('name') || '').trim()

    if (!email || (!isRecover && password.length < 8)) {
      setError('Revisa tu correo y asegúrate de que tu contraseña tenga al menos 8 caracteres.')
      return
    }

    setLoading(true)
    try {
      if (isRecover) {
        await forgotPassword(email)
        setSent(true)
        return
      }

      // El rol real lo decide el servidor; el registro público siempre crea clientes.
      const user = isRegister
        ? await registerUser({ name, email, password })
        : await loginUser({ email, password, role })

      onAuthenticated(user)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Cerrar">×</button>
        <div className="auth-brand-mark">A</div>
        {sent ? (
          <div className="auth-success">
            <p className="eyebrow">LISTO</p>
            <h2 id="auth-title">Revisa tu <em>correo.</em></h2>
            <p>Si el correo está registrado, recibirás instrucciones para recuperar tu acceso.</p>
            <button className="button button-dark auth-submit" type="button" onClick={onClose}>Entendido</button>
          </div>
        ) : (
          <>
            <p className="eyebrow">{isRegister ? 'UN GUSTO CONOCERTE' : isRecover ? 'RECUPERAR ACCESO' : 'QUÉ BUENO VERTE'}</p>
            <h2 id="auth-title">
              {isRegister ? <>Crea tu <em>cuenta.</em></> : isRecover ? <>Volvamos a <em>conectar.</em></> : <>Hola, de <em>nuevo.</em></>}
            </h2>
            <p className="auth-description">
              {isRegister ? 'Guarda tus favoritos y sigue el rastro de tus pedidos.' : isRecover ? 'Te enviaremos los pasos para recuperar tu acceso.' : 'Entra para descubrir tus favoritos.'}
            </p>
            <form className="auth-form" onSubmit={handleSubmit}>
              {isRegister && (
                <label>
                  Nombre
                  <input name="name" type="text" placeholder="¿Cómo te llamas?" autoComplete="name" required />
                </label>
              )}
              <label>
                Correo electrónico
                <input name="email" type="email" placeholder="hola@correo.com" autoComplete="email" required />
              </label>
              {!isRecover && (
                <label>
                  Contraseña
                  <input
                    name="password"
                    type="password"
                    placeholder="Mínimo 8 caracteres"
                    autoComplete={isRegister ? 'new-password' : 'current-password'}
                    minLength={8}
                    required
                  />
                </label>
              )}
              {mode === 'login' && (
                <fieldset className="role-picker">
                  <legend>Quiero entrar como</legend>
                  <label className={role === 'customer' ? 'role-option selected' : 'role-option'}>
                    <input type="radio" name="role" value="customer" checked={role === 'customer'} onChange={() => setRole('customer')} />
                    Cliente
                  </label>
                  <label className={role === 'admin' ? 'role-option selected' : 'role-option'}>
                    <input type="radio" name="role" value="admin" checked={role === 'admin'} onChange={() => setRole('admin')} />
                    Administrador
                  </label>
                </fieldset>
              )}
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="button button-dark auth-submit" type="submit" disabled={loading}>
                {loading ? 'Un momento…' : isRegister ? 'Crear cuenta' : isRecover ? 'Enviar instrucciones' : 'Iniciar sesión'} <span>↗</span>
              </button>
            </form>
            <div className="auth-links">
              {mode === 'login' && <button type="button" onClick={() => { setMode('recover'); setError('') }}>¿Olvidaste tu contraseña?</button>}
              <p>
                {isRegister ? '¿Ya tienes cuenta?' : isRecover ? '¿Ya la recordaste?' : '¿Primera vez por aquí?'}{' '}
                <button type="button" onClick={() => { setMode(isRegister ? 'login' : 'register'); setSent(false); setError('') }}>
                  {isRegister || isRecover ? 'Inicia sesión' : 'Crea tu cuenta'}
                </button>
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  )
}

export default AuthModal
