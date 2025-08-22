interface ImageOptions {
  width?: number;
  quality?: number;
  format?: 'webp' | 'jpeg' | 'png';
}

export function optimizeImageUrl(url: string, options: ImageOptions = {}): string {
  if (!url) return '';

  // Only process Unsplash URLs
  if (!url.includes('unsplash.com')) return url;

  const params = new URLSearchParams();
  
  if (options.width) {
    params.append('w', options.width.toString());
  }
  
  if (options.quality) {
    params.append('q', options.quality.toString());
  }
  
  if (options.format) {
    params.append('fm', options.format);
  }

  // Auto-compress and optimize
  params.append('auto', 'compress,enhance');
  
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}${params.toString()}`;
}