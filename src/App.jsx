import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Status from './components/Status.jsx';
import Catalog from './pages/Catalog.jsx';
import Favorites from './pages/Favorites.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import useProducts from './hooks/useProducts.js';

const FAVORITES_KEY = 'vitrina-favorites';

function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    return Array.isArray(saved) ? [...new Set(saved.filter(Number.isInteger))] : [];
  } catch {
    return [];
  }
}

export default function App() {
  const { products, loading, error, retry } = useProducts();
  const [favorites, setFavorites] = useState(readFavorites);
  const { pathname } = useLocation();

  useEffect(() => {
    try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)); } catch { /* Los favoritos siguen disponibles en memoria. */ }
  }, [favorites]);

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  function toggleFavorite(id) {
    setFavorites((previous) => previous.includes(id) ? previous.filter((value) => value !== id) : [...previous, id]);
  }

  const pageProps = { products, favorites, onToggle: toggleFavorite };
  return (
    <>
      <a className="skip-link" href="#contenido" onClick={(event) => { event.preventDefault(); document.getElementById('contenido')?.focus(); }}>Saltar al contenido</a>
      <Navbar favoritesCount={favorites.length} />
      <main id="contenido" className="main-container" tabIndex={-1}>
        {loading ? <Status title="Cargando productos..." message="Consultando el catálogo." /> :
          error ? <Status error title="No se pudo cargar el catálogo" message={error} action={retry} actionText="Reintentar" /> :
          products.length === 0 ? <Status title="Catálogo vacío" message="La API no devolvió productos." action={retry} actionText="Volver a consultar" /> : (
            <Routes>
              <Route path="/" element={<Catalog {...pageProps} />} />
              <Route path="/favoritos" element={<Favorites {...pageProps} />} />
              <Route path="/producto/:id" element={<ProductDetail {...pageProps} />} />
              <Route path="*" element={<div className="status"><h1>Página no encontrada</h1><Link className="primary-button" to="/">Ir al catálogo</Link></div>} />
            </Routes>
          )}
      </main>
      <footer className="site-footer"><span>Vitrina · Catálogo de práctica</span><span>Datos de DummyJSON · Precios en USD</span></footer>
    </>
  );
}
