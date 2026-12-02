import { useEffect, useMemo, useState } from 'react'
import Navbar from './features/landing-components/Navbar'
import Footer from './features/landing-components/Footer'
import CartDrawer from './features/landing-components/CartDrawer'
import AuthModal from './features/auth/AuthModal'
import Dashboard from './features/auth/Dashboard'
import { clearToken, fetchCurrentUser } from './api/auth'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Santal 33',
    brand: 'LE LABO',
    notes: 'Sándalo · Cedro · Cuero',
    price: 2850,
    category: 'Unisex',
    badge: 'MÁS VENDIDO',
    image:
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 2,
    name: 'Libre',
    brand: 'YVES SAINT LAURENT',
    notes: 'Lavanda · Azahar · Vainilla',
    price: 2290,
    category: 'Mujer',
    badge: 'FAVORITO',
    image:
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 3,
    name: 'Sauvage Elixir',
    brand: 'DIOR',
    notes: 'Especias · Ámbar · Maderas',
    price: 3190,
    category: 'Hombre',
    badge: '',
    image:
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=85',
  },
  {
    id: 4,
    name: 'Wood Sage & Sea Salt',
    brand: 'JO MALONE LONDON',
    notes: 'Sal marina · Salvia · Madera',
    price: 2480,
    category: 'Unisex',
    badge: 'NUEVO',
    image:
      'https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=800&q=85',
  },
]

const filters = ['Todos', 'Mujer', 'Hombre', 'Unisex']
const formatPrice = (price) =>
  new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(price)

function App() {
  const [filter, setFilter] = useState('Todos')
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [authMode, setAuthMode] = useState(null)
  const [user, setUser] = useState(null)
  const [notice, setNotice] = useState('')

  // Restaura la sesión si hay un token guardado y sigue siendo válido
  useEffect(() => {
    fetchCurrentUser().then((currentUser) => {
      if (currentUser) setUser(currentUser)
    })
  }, [])

  const visibleProducts = useMemo(
    () =>
      filter === 'Todos'
        ? products
        : products.filter((product) => product.category === filter),
    [filter],
  )
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0)

  const handleAuth = (authenticatedUser) => {
    setUser(authenticatedUser)
    setAuthMode(null)
  }

  const handleLogout = () => {
    clearToken()
    setUser(null)
  }

  const addToCart = (productName) => {
    const product = products.find((item) => item.name === productName)
    if (product) {
      setCartItems((items) => {
        const existingItem = items.find((item) => item.product.id === product.id)
        return existingItem
          ? items.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            )
          : [...items, { product, quantity: 1 }]
      })
    }
    setNotice(`${productName} se agregó a tu bolsa`)
    window.setTimeout(() => setNotice(''), 2600)
  }

  const removeFromCart = (productId) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  if (user) {
    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
        onBackToStore={handleLogout}
      />
    )
  }

  return (
    <>
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAuth={() => setAuthMode('login')}
        onOpenRegister={() => setAuthMode('register')}
      />
      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow"><span /> PERFUMERÍA DE AUTOR</p>
            <h1>Tu aroma.<br /><em>Tu historia.</em></h1>
            <p className="hero-description">
              Fragancias que hablan antes que tú. Encuentra esa esencia que se
              siente como si siempre hubiera sido tuya.
            </p>
            <a className="button button-dark" href="#coleccion">
              Explorar colección <span aria-hidden="true">↗</span>
            </a>
            <div className="hero-proof">
              <span className="proof-stars" aria-label="5 de 5 estrellas">★★★★★</span>
              <span>Más de 2,000 aromas encontrados</span>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1200&q=90"
              alt="Frasco de perfume sobre una superficie cálida"
            />
            <div className="hero-stamp">
              <span>EL ARTE</span>
              <span>DE OLER</span>
              <span className="stamp-star">✳</span>
            </div>
            <div className="hero-caption">
              <span>01 / 04</span>
              <span>Esencias que dejan huella</span>
            </div>
          </div>
        </section>

        <section className="benefit-strip" aria-label="Beneficios">
          <span>✳ Perfumes 100% originales</span>
          <span>Envío gratis desde $1,500</span>
          <span>Detalles que se sienten</span>
          <span>✳ Perfumes 100% originales</span>
        </section>

        <section className="collection-section" id="coleccion">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECCIÓN CURADA</p>
              <h2>Encuentra tu <em>esencia</em></h2>
            </div>
            <a className="text-link" href="#coleccion">Ver toda la colección ↗</a>
          </div>

          <div className="collection-toolbar">
            <p>Un buen perfume no se explica, <em>se siente.</em></p>
            <div className="filter-list" aria-label="Filtrar fragancias">
              {filters.map((category) => (
                <button
                  className={filter === category ? 'filter-chip active' : 'filter-chip'}
                  key={category}
                  type="button"
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={`Perfume ${product.name}`} loading="lazy" />
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  <button
                    className="quick-add"
                    type="button"
                    aria-label={`Agregar ${product.name} a la bolsa`}
                    onClick={() => addToCart(product.name)}
                  >
                    +
                  </button>
                </div>
                <div className="product-info">
                  <p className="product-brand">{product.brand}</p>
                  <div className="product-title-row">
                    <h3>{product.name}</h3>
                    <span>{formatPrice(product.price)}</span>
                  </div>
                  <p className="product-notes">{product.notes}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section" id="nosotros">
          <div className="story-image">
            <img
              src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1100&q=85"
              alt="Ingredientes naturales para crear una fragancia"
              loading="lazy"
            />
            <span className="image-note">MENOS RUIDO. MÁS ESENCIA.</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow">UN RITUAL, NO UNA RUTINA</p>
            <h2>La diferencia está en lo que <em>no se ve.</em></h2>
            <p>
              Creemos que una fragancia es mucho más que una nota bonita.
              Es memoria, presencia y una forma muy tuya de estar en el mundo.
            </p>
            <a className="text-link" href="#coleccion">Descubre nuestra selección ↗</a>
            <div className="story-signature">Con cariño, <span>Casa Áurea</span></div>
          </div>
        </section>

        <section className="newsletter-section">
          <p className="eyebrow">UNA NOTA PARA TI</p>
          <h2>Un poco de magia, <em>en tu correo.</em></h2>
          <p>Novedades, favoritos y pequeños rituales para todos los días.</p>
          <form
            className="newsletter-form"
            onSubmit={(event) => {
              event.preventDefault()
              setNotice('¡Gracias! Te avisaremos de las novedades.')
              window.setTimeout(() => setNotice(''), 2600)
              event.currentTarget.reset()
            }}
          >
            <label className="visually-hidden" htmlFor="newsletter-email">Tu correo electrónico</label>
            <input id="newsletter-email" type="email" placeholder="Tu correo electrónico" required />
            <button type="submit" aria-label="Suscribirme">Suscribirme <span>↗</span></button>
          </form>
          <small>Al suscribirte aceptas recibir novedades de Casa Áurea.</small>
        </section>
      </main>
      <Footer />
      {notice && <div className="toast" role="status">{notice}</div>}
      {cartOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onCheckout={() => {
            setCartOpen(false)
            setNotice('El checkout estará disponible próximamente.')
            window.setTimeout(() => setNotice(''), 2600)
          }}
        />
      )}
      {authMode && (
        <AuthModal
          initialMode={authMode}
          onClose={() => setAuthMode(null)}
          onAuthenticated={handleAuth}
        />
      )}
    </>
  )
}

export default App
