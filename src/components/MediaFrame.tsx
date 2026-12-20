import { useState } from 'react';
import type { ReactNode } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fallbackIcon?: ReactNode;
  fallbackTitle?: string;
}

/**
 * Rasm yuklanmaganda ham buzilgan ramka ko‘rsatmaydigan xavfsiz media konteyner.
 */
export function MediaFrame({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fallbackIcon,
  fallbackTitle,
}: MediaFrameProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-slate-200 dark:bg-slate-800 ${aspectClassName} ${className}`}
    >
      {!hasError && (
        <>
          {!loaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 animate-pulse"
            />
          )}
          <img
            src={src}
            alt={alt}
            loading={loading}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-opacity duration-300 ${
              loaded ? 'opacity-100' : 'opacity-0'
            } ${imgClassName}`}
          />
        </>
      )}

      {hasError && (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-6 text-center text-white">
          {fallbackIcon && (
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white/10">
              {fallbackIcon}
            </div>
          )}
          {fallbackTitle && (
            <span className="font-display text-base font-semibold tracking-tight">
              {fallbackTitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
