import { useState } from 'react'

function Navbar({ cartCount, onOpenCart, onOpenAuth, onOpenRegister }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Casa Áurea, inicio" onClick={closeMenu}>
        <span className="brand-mark">A</span>
        <span className="brand-name">CASA <b>ÁUREA</b><small>PERFUMERÍA DE AUTOR</small></span>
      </a>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span />
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
        <a href="#coleccion" onClick={closeMenu}>Fragancias</a>
        <a href="#nosotros" onClick={closeMenu}>Nuestra esencia</a>
        <a href="#contacto" onClick={closeMenu}>Contacto</a>
      </nav>
      <div className="header-actions">
        <button className="login-link" type="button" onClick={onOpenAuth}>Iniciar sesión</button>
        <button className="bag-button" type="button" onClick={onOpenCart}>
          <span>Bolsa</span><span className="bag-count">{cartCount}</span>
        </button>
        <button className="header-register" type="button" onClick={onOpenRegister}>Crear cuenta</button>
      </div>
    </header>
  )
}

export default Navbar
