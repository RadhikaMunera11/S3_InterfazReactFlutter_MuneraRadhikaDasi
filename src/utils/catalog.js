export function getCategories(products) {
  return [...new Set(products.map((product) => product.category))].sort();
}

export function filterProducts(products, { search = '', category = '', order = 'default' } = {}) {
  const term = search.trim().toLowerCase();
  const result = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(term);
    return matchesSearch && (!category || product.category === category);
  });
  if (order === 'price-asc') result.sort((a, b) => a.price - b.price);
  if (order === 'price-desc') result.sort((a, b) => b.price - a.price);
  if (order === 'name') result.sort((a, b) => a.title.localeCompare(b.title));
  return result;
}

export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
}

const categoryNames = {
  beauty: 'Belleza', fragrances: 'Fragancias', furniture: 'Muebles', groceries: 'Alimentos',
  'home-decoration': 'Decoración', 'kitchen-accessories': 'Cocina', laptops: 'Computadoras',
  'mens-shirts': 'Camisas de hombre', 'mens-shoes': 'Calzado de hombre', 'mens-watches': 'Relojes de hombre',
  'mobile-accessories': 'Accesorios móviles', motorcycle: 'Motocicletas', 'skin-care': 'Cuidado de la piel',
  smartphones: 'Teléfonos', 'sports-accessories': 'Deportes', sunglasses: 'Gafas de sol',
  tablets: 'Tabletas', tops: 'Blusas', vehicle: 'Vehículos', 'womens-bags': 'Bolsos',
  'womens-dresses': 'Vestidos', 'womens-jewellery': 'Joyería', 'womens-shoes': 'Calzado de mujer',
  'womens-watches': 'Relojes de mujer',
};

export function categoryLabel(category) {
  return categoryNames[category] || category.replaceAll('-', ' ');
}
