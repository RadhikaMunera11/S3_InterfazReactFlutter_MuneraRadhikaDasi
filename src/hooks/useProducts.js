import { useEffect, useState } from 'react';
import { getProducts } from '../services/products.js';

export default function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setError('');
    getProducts(controller.signal)
      .then((data) => { if (active) setProducts(data); })
      .catch((err) => {
        if (active && err.name !== 'AbortError') {
          setProducts([]);
          setError('No se pudieron cargar los productos. Revisa tu conexión e intenta nuevamente.');
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => {
      active = false;
      controller.abort();
    };
  }, [attempt]);

  return { products, loading, error, retry: () => setAttempt((value) => value + 1) };
}
