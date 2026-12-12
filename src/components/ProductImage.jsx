import { useState } from 'react';

export default function ProductImage({ src, alt, eager = false }) {
  const [failed, setFailed] = useState(false);
  return src && !failed ? (
    <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
  ) : (
    <span className="image-placeholder" role="img" aria-label={`Imagen no disponible: ${alt}`}>
      Imagen no disponible
    </span>
  );
}
