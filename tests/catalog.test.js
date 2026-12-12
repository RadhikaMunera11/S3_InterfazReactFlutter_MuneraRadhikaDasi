import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProducts, getCategories, formatPrice } from '../src/utils/catalog.js';
import { getProducts, API_URL } from '../src/services/products.js';

const products = [
  { id: 1, title: 'Perfume floral', category: 'fragrances', price: 30 },
  { id: 2, title: 'Laptop', category: 'laptops', price: 500 },
  { id: 3, title: 'Perfume cítrico', category: 'fragrances', price: 15 },
];

test('busca por nombre sin importar mayúsculas ni espacios exteriores', () => {
  assert.deepEqual(filterProducts(products, { search: ' PERFUME ' }).map((p) => p.id), [1, 3]);
});
test('filtra por categoría y combina búsqueda con orden por precio', () => {
  assert.deepEqual(filterProducts(products, { search: 'perfume', category: 'fragrances', order: 'price-asc' }).map((p) => p.id), [3, 1]);
});
test('ordena de mayor a menor y no modifica el arreglo original', () => {
  assert.deepEqual(filterProducts(products, { order: 'price-desc' }).map((p) => p.id), [2, 1, 3]);
  assert.deepEqual(products.map((p) => p.id), [1, 2, 3]);
});
test('devuelve una lista vacía cuando no hay coincidencias', () => {
  assert.deepEqual(filterProducts(products, { search: 'reloj' }), []);
});
test('obtiene las categorías únicas y formatea los precios en USD', () => {
  assert.deepEqual(getCategories(products), ['fragrances', 'laptops']);
  assert.equal(formatPrice(15), '$15.00');
});
test('el servicio utiliza la URL correcta y devuelve los productos', async () => {
  const signal = new AbortController().signal;
  const result = await getProducts(signal, async (url, options) => {
    assert.equal(url, API_URL);
    assert.equal(options.signal, signal);
    return { ok: true, json: async () => ({ products }) };
  });
  assert.deepEqual(result, products);
});
test('el servicio rechaza respuestas HTTP con error', async () => {
  await assert.rejects(getProducts(undefined, async () => ({ ok: false, status: 503 })), /HTTP 503/);
});
test('el servicio acepta una lista vacía y rechaza un formato incorrecto', async () => {
  assert.deepEqual(await getProducts(undefined, async () => ({ ok: true, json: async () => ({ products: [] }) })), []);
  await assert.rejects(getProducts(undefined, async () => ({ ok: true, json: async () => ({ invalid: true }) })), /formato esperado/);
});
