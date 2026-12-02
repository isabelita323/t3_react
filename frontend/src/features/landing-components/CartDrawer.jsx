function CartDrawer({ items, onClose, onRemove, onCheckout }) {
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )

  return (
    <div
      className="modal-backdrop cart-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <section className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="cart-heading">
          <div>
            <p className="eyebrow">CASA ÁUREA</p>
            <h2 id="cart-title">Tu bolsa <span>({items.reduce((count, item) => count + item.quantity, 0)})</span></h2>
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Cerrar bolsa">×</button>
        </div>
        {items.length ? (
          <>
            <div className="cart-items">
              {items.map(({ product, quantity }) => (
                <article className="cart-item" key={product.id}>
                  <img src={product.image} alt="" />
                  <div className="cart-item-info">
                    <span>{product.brand}</span>
                    <h3>{product.name}</h3>
                    <p>Cantidad: {quantity}</p>
                    <button type="button" onClick={() => onRemove(product.id)}>Quitar uno</button>
                  </div>
                  <strong>${(product.price * quantity).toLocaleString('es-MX')}</strong>
                </article>
              ))}
            </div>
            <div className="cart-summary">
              <p><span>Envío</span><span>Gratis</span></p>
              <p className="cart-total"><span>Total</span><strong>${total.toLocaleString('es-MX')} MXN</strong></p>
              <button className="button button-dark" type="button" onClick={onCheckout}>Continuar <span>↗</span></button>
              <small>Prototipo: el pago aún no está conectado.</small>
            </div>
          </>
        ) : (
          <div className="cart-empty">
            <span>✳</span>
            <h3>Tu próxima esencia favorita te espera.</h3>
            <p>Agrega una fragancia y aparecerá aquí.</p>
            <button className="button button-dark" type="button" onClick={onClose}>Seguir explorando</button>
          </div>
        )}
      </section>
    </div>
  )
}

export default CartDrawer
