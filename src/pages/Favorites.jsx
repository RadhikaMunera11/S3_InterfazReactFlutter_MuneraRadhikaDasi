import { Link } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid.jsx';

export default function Favorites({ products, favorites, onToggle }) {
  const saved = products.filter((product) => favorites.includes(product.id));
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">TU SELECCIÓN</p>
        <h1>Mis favoritos</h1>
        <p>Productos que guardaste para volver a consultar después.</p>
      </section>
      {saved.length ? <>
        <p className="results-count" aria-live="polite">{saved.length} productos guardados</p>
        <ProductGrid products={saved} favorites={favorites} onToggle={onToggle} />
      </> : (
        <div className="status">
          <h2>Todavía no tienes favoritos</h2>
          <p>Presiona el corazón de un producto para guardarlo aquí.</p>
          <Link className="primary-button" to="/">Explorar catálogo</Link>
        </div>
      )}
    </>
  );
}
