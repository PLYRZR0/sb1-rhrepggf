import { useState, useEffect } from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import { optimizeImageUrl } from '../../utils/image';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholderClassName?: string;
  width?: number;
  quality?: number;
}

export function LazyImage({ 
  src, 
  alt, 
  className = '', 
  placeholderClassName = '',
  width,
  quality = 80
}: LazyImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentSrc, setCurrentSrc] = useState<string>('');

  useEffect(() => {
    const img = new Image();
    img.src = optimizeImageUrl(src, { width, quality, format: 'webp' });
    
    img.onload = () => {
      setCurrentSrc(img.src);
      setIsLoading(false);
    };
    
    img.onerror = () => {
      setError(true);
      setIsLoading(false);
    };
  }, [src]);

  if (error) {
    return (
      <div className={`bg-dark-800/50 flex items-center justify-center ${placeholderClassName}`}>
        <span className="text-gray-400">Failed to load image</span>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={`bg-dark-800/50 flex items-center justify-center ${placeholderClassName}`}>
        <LoadingSpinner size="sm" />
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={`transition-opacity duration-300 ${className}`}
      loading="lazy"
    />
  );
}