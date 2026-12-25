import { useEffect, useRef, useState } from 'react';

interface ResilientFigureProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  figureClassName: string;
  mode: 'hero' | 'stock';
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientFigure({
  src,
  alt,
  width,
  height,
  figureClassName,
  mode,
  loading,
  fetchPriority,
}: ResilientFigureProps) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, []);

  const className =
    mode === 'hero' && failed
      ? `${figureClassName} image-fallback`
      : figureClassName;

  return (
    <figure className={className}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        loading={loading}
        fetchPriority={fetchPriority}
        data-unavailable={mode === 'stock' && failed ? '' : undefined}
        onError={() => setFailed(true)}
      />
    </figure>
  );
}
