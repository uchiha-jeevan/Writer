export interface ResponsiveImageSource {
  fallback: string;
  webp520?: string;
  webp864?: string;
}

interface ResponsivePictureProps {
  image: string | ResponsiveImageSource;
  alt: string;
  className?: string;
  sizes: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
}

export function ResponsivePicture({
  image,
  alt,
  className,
  sizes,
  loading = 'lazy',
  fetchPriority,
  width = 864,
  height = 1152,
}: ResponsivePictureProps) {
  if (typeof image === 'string') {
    return (
      <img
        src={image}
        alt={alt}
        className={className}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        width={width}
        height={height}
      />
    );
  }

  const webpSrcSet = [
    image.webp520 ? `${image.webp520} 520w` : null,
    image.webp864 ? `${image.webp864} 864w` : null,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <picture style={{ display: 'block', inlineSize: '100%', blockSize: '100%' }}>
      {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />}
      <img
        src={image.fallback}
        alt={alt}
        className={className}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        width={width}
        height={height}
      />
    </picture>
  );
}
