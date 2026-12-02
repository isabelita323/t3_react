function Footer() {
  return (
    <footer className="site-footer" id="contacto">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand footer-logo" href="#inicio">
            <span className="brand-mark">A</span>
            <span className="brand-name">CASA <b>ÁUREA</b><small>PERFUMERÍA DE AUTOR</small></span>
          </a>
          <p>Un aroma puede cambiarlo todo.</p>
        </div>
        <div className="footer-column">
          <h2>Explora</h2>
          <a href="#coleccion">Fragancias</a>
          <a href="#nosotros">Nuestra esencia</a>
          <a href="#inicio">Inicio</a>
        </div>
        <div className="footer-column">
          <h2>¿Te ayudamos?</h2>
          <a href="mailto:hola@casaaurea.mx">hola@casaaurea.mx</a>
          <span>Lun–Vie · 10:00 a 18:00</span>
          <a href="#contacto">Envíos y devoluciones</a>
        </div>
        <div className="footer-note">
          <span>✳</span>
          <p>Hecho para acompañarte<br />en todos tus momentos.</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Casa Áurea. Hecho con intención.</span>
        <span>Una buena esencia siempre encuentra su camino.</span>
      </div>
    </footer>
  )
}

export default Footer
