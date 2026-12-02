function Dashboard({ user, onLogout, onBackToStore }) {
  const isAdmin = user.role === 'admin'

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <a className="brand" href="#panel">
          <span className="brand-mark">A</span>
          <span className="brand-name">CASA <b>ÁUREA</b><small>PERFUMERÍA DE AUTOR</small></span>
        </a>
        <button className="text-link" type="button" onClick={onBackToStore}>← Volver a la tienda</button>
      </header>
      <section className="dashboard-content" id="panel">
        <p className="eyebrow">{isAdmin ? 'PANEL DE ADMINISTRACIÓN' : 'TU ESPACIO ÁUREA'}</p>
        <h1>Hola, <em>{user.name}.</em></h1>
        <p className="dashboard-intro">{user.email} · {isAdmin ? 'Administrador' : 'Cliente'}</p>
        {isAdmin ? (
          <div className="dashboard-grid">
            <article className="dashboard-card"><span>VENTAS DEL MES</span><strong>$48,290</strong><small>Resumen de demostración</small></article>
            <article className="dashboard-card"><span>PEDIDOS</span><strong>28</strong><small>Resumen de demostración</small></article>
            <article className="dashboard-card"><span>PRODUCTOS</span><strong>16</strong><small>En tu catálogo</small></article>
          </div>
        ) : (
          <div className="customer-dashboard-card">
            <span className="dashboard-icon">✳</span>
            <div><h2>Tu próxima esencia favorita te espera.</h2><p>Cuando hagas tu primera compra, aquí podrás consultar tus pedidos.</p></div>
            <button className="button button-dark" type="button" onClick={onBackToStore}>Explorar fragancias ↗</button>
          </div>
        )}
        <button className="logout-button" type="button" onClick={onLogout}>Cerrar sesión</button>
        <p className="dashboard-demo-note">Panel de demostración. Las cifras y el acceso no están conectados a una base de datos.</p>
      </section>
    </main>
  )
}

export default Dashboard
