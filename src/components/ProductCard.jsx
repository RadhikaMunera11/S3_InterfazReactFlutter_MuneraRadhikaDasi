import { Link } from 'react-router-dom';
import { categoryLabel, formatPrice } from '../utils/catalog.js';
import ProductImage from './ProductImage.jsx';

export default function ProductCard({ product, favorite, onToggle }) {
  return (
    <article className="product-card">
      <div className="product-picture">
        <Link to={`/producto/${product.id}`} aria-label={`Ver ${product.title}`}>
          <ProductImage key={product.thumbnail} src={product.thumbnail} alt={product.title} />
        </Link>
        <button type="button" className={`heart ${favorite ? 'selected' : ''}`}
          aria-label={`${favorite ? 'Quitar de' : 'Agregar a'} favoritos: ${product.title}`}
          aria-pressed={favorite} onClick={() => onToggle(product.id)}>
          <span aria-hidden="true">{favorite ? '♥' : '♡'}</span>
        </button>
      </div>
      <div className="product-content">
        <p className="category">{categoryLabel(product.category)}</p>
        <h2><Link to={`/producto/${product.id}`}>{product.title}</Link></h2>
        <div className="product-meta">
          <strong>{formatPrice(product.price)}</strong>
          <span className={product.stock > 0 ? 'stock' : 'out-of-stock'}>
            {product.stock > 0 ? `${product.stock} disponibles` : 'Agotado'}
          </span>
        </div>
        <Link className="details-link" to={`/producto/${product.id}`}>Ver detalles <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
