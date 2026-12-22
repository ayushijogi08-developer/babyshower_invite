import { useState, type CSSProperties, type ReactNode } from 'react';

interface ArtProps {
  src: string;
  className?: string;
  imgClassName?: string;
  style?: CSSProperties;
  fallback?: ReactNode;
  eager?: boolean;
}

/**
 * Decorative artwork. Renders `fallback` until the image loads and renders
 * nothing if the file is missing, so the page still looks good without images.
 */
export function Art({ src, className = '', imgClassName = 'h-full w-full object-contain', style, fallback, eager = false }: ArtProps) {
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading');
  return (
    <div className={className} style={style} aria-hidden="true">
      {status !== 'ok' && fallback}
      {status !== 'error' && (
        <img
          src={src}
          alt=""
          draggable={false}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('ok')}
          onError={() => setStatus('error')}
          className={`${imgClassName} ${status === 'ok' ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}

export const BG_CLASS = 'absolute inset-0 -z-0';
export const BG_IMG = 'h-full w-full object-cover';
