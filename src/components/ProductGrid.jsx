import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products, favorites, onToggle }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product}
          favorite={favorites.includes(product.id)} onToggle={onToggle} />
      ))}
    </div>
  );
}
