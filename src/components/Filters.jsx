import { categoryLabel } from '../utils/catalog.js';

export default function Filters({ filters, categories, onChange, onReset }) {
  return (
    <section className="filters" aria-label="Filtros del catálogo">
      <label className="search-field">
        Buscar producto
        <input type="search" value={filters.search} placeholder="Ej. perfume, laptop..."
          onChange={(event) => onChange('search', event.target.value)} />
      </label>
      <label>
        Categoría
        <select value={filters.category} onChange={(event) => onChange('category', event.target.value)}>
          <option value="">Todas las categorías</option>
          {categories.map((category) => <option key={category} value={category}>{categoryLabel(category)}</option>)}
        </select>
      </label>
      <label>
        Ordenar por
        <select value={filters.order} onChange={(event) => onChange('order', event.target.value)}>
          <option value="default">Orden original</option>
          <option value="price-asc">Menor precio</option>
          <option value="price-desc">Mayor precio</option>
          <option value="name">Nombre (A-Z)</option>
        </select>
      </label>
      <button type="button" className="reset-button" onClick={onReset}>Limpiar filtros</button>
    </section>
  );
}
