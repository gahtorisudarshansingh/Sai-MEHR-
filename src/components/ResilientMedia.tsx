import { useEffect, useRef, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
  style?: React.CSSProperties;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
  style,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#2b231b] via-[#3f3224] to-[#171410] p-6 text-center text-[#d6b98c] ${className}`}
        style={style}
      >
        <div className="border border-[#b08d57]/35 px-4 py-3">
          <span className="font-serif-display block text-lg italic text-[#f6eedf]">
            {fallbackLabel || 'Sai Mehr'}
          </span>
          <span className="mt-1 block text-[11px] uppercase tracking-[0.2em] text-[#d6b98c]/80">
            Model Town, Jalandhar
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}

interface AutoPlayVideoProps {
  src: string;
  poster?: string;
  className?: string;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export function AutoPlayVideo({
  src,
  poster,
  className = '',
  ariaLabel,
  style,
}: AutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible) {
          video.play().catch(() => {
            // Autoplay blocked; poster remains cleanly visible
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [videoFailed]);

  if (videoFailed && poster) {
    return (
      <ResilientImage
        src={poster}
        alt={ariaLabel || 'Sai Mehr store interior'}
        className={className}
        style={style}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={ariaLabel}
      onError={() => setVideoFailed(true)}
      className={className}
      style={style}
    />
  );
}
