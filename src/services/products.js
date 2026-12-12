export const API_URL = 'https://dummyjson.com/products?limit=0';

export async function getProducts(signal, fetcher = fetch) {
  const response = await fetcher(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`No se pudo consultar el catálogo (HTTP ${response.status}).`);
  }
  const data = await response.json();
  if (!Array.isArray(data?.products)) {
    throw new Error('La respuesta del catálogo no tiene el formato esperado.');
  }
  return data.products;
}
