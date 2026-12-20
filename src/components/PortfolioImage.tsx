import { useState } from "react";

interface PortfolioImageProps {
  src?: string;
  alt: string;
  className?: string;
}

export function PortfolioImage({
  src,
  alt,
  className = "",
}: PortfolioImageProps) {
  const [unavailable, setUnavailable] = useState(false);

  if (!src || unavailable) {
    return null;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setUnavailable(true)}
    />
  );
}
