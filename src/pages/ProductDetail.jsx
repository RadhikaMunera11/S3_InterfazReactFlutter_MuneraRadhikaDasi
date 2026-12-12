import { Link, useParams } from 'react-router-dom';
import ProductImage from '../components/ProductImage.jsx';
import { categoryLabel, formatPrice } from '../utils/catalog.js';

export default function ProductDetail({ products, favorites, onToggle }) {
  const { id } = useParams();
  const product = products.find((item) => String(item.id) === id);
  if (!product) {
    return <div className="status"><h1>Producto no encontrado</h1><p>El producto no está disponible en el catálogo.</p><Link className="primary-button" to="/">Volver al catálogo</Link></div>;
  }
  const favorite = favorites.includes(product.id);
  const image = product.images?.[0] || product.thumbnail;
  return (
    <>
      <Link className="back-link" to="/">← Volver al catálogo</Link>
      <article className="detail">
        <div className="detail-image"><ProductImage key={image} src={image} alt={product.title} eager /></div>
        <div className="detail-content">
          <p className="eyebrow">{categoryLabel(product.category)}</p>
          <h1>{product.title}</h1>
          <p className="detail-price">{formatPrice(product.price)} <span>USD</span></p>
          <p className="detail-description" lang="en">{product.description}</p>
          <dl className="facts">
            <div><dt>Disponibilidad</dt><dd>{product.stock > 0 ? `${product.stock} unidades` : 'Agotado'}</dd></div>
            <div><dt>Marca</dt><dd>{product.brand || 'No especificada'}</dd></div>
            <div><dt>Valoración</dt><dd>{typeof product.rating === 'number' ? `${product.rating.toFixed(1)} / 5` : 'No disponible'}</dd></div>
          </dl>
          <button type="button" className="primary-button" aria-pressed={favorite} onClick={() => onToggle(product.id)}>
            {favorite ? '♥ Quitar de favoritos' : '♡ Guardar en favoritos'}
          </button>
        </div>
      </article>
    </>
  );
}
