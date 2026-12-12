import { useState } from 'react';
import Filters from '../components/Filters.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import Status from '../components/Status.jsx';
import { filterProducts, getCategories } from '../utils/catalog.js';

const initialFilters = { search: '', category: '', order: 'default' };
const PAGE_SIZE = 12;

export default function Catalog({ products, favorites, onToggle }) {
  const [filters, setFilters] = useState(initialFilters);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const filtered = filterProducts(products, filters);
  const visible = filtered.slice(0, visibleCount);

  function changeFilter(name, value) {
    setFilters((previous) => ({ ...previous, [name]: value }));
    setVisibleCount(PAGE_SIZE);
  }

  function resetFilters() {
    setFilters(initialFilters);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">EXPLORA A TU RITMO</p>
          <h1>Encuentra algo que te guste.</h1>
          <p>Explora el catálogo, compara precios y guarda tus productos favoritos.</p>
        </div>
        <div className="hero-art" aria-hidden="true"><span>V</span><span>♡</span></div>
      </section>
      <Filters filters={filters} categories={getCategories(products)} onChange={changeFilter} onReset={resetFilters} />
      <div className="results-bar">
        <h2>Productos</h2>
        <p aria-live="polite">{visible.length} de {filtered.length} productos</p>
      </div>
      {filtered.length === 0 ? (
        <Status title="No hay resultados" message="Prueba otro nombre o cambia la categoría."
          action={resetFilters} actionText="Limpiar filtros" />
      ) : (
        <>
          <ProductGrid products={visible} favorites={favorites} onToggle={onToggle} />
          {visibleCount < filtered.length && <div className="more-wrap">
            <button className="primary-button" type="button" onClick={() => setVisibleCount((value) => value + PAGE_SIZE)}>Ver más productos</button>
          </div>}
        </>
      )}
    </>
  );
}
