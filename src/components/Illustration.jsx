import { useState } from 'react';

// Workbook picture. If the PNG is missing, show the expression number instead of a broken image.
// We remember which picture failed, so moving to the next expression shows its own picture again.
export default function Illustration({ item, size, alt = '' }) {
  const [failedSrc, setFailedSrc] = useState(null);
  if (failedSrc === item.illustration) {
    return (
      <span className="illus-fallback" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-label={alt || undefined}>
        {item.id}
      </span>
    );
  }
  return (
    <img src={item.illustration} alt={alt} onError={() => setFailedSrc(item.illustration)}
      style={{ width: size, height: size, objectFit: 'contain', flex: 'none' }} />
  );
}
