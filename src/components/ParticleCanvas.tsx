import { useEffect, useRef } from 'react';

interface ParticleCanvasProps {
  mode: 'dust' | 'embers';
  intensity?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  warmth: number;
}

export function ParticleCanvas({
  mode,
  intensity = 1,
  className = '',
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const count = mode === 'embers' ? 38 : 34;
    const particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * (width || 1200),
          y: Math.random() * (height || 800),
          vx: (Math.random() - 0.5) * (mode === 'embers' ? 0.35 : 0.24),
          vy:
            mode === 'embers'
              ? -(0.35 + Math.random() * 0.65)
              : 0.14 + Math.random() * 0.28,
          size:
            mode === 'embers'
              ? 1.2 + Math.random() * 2.4
              : 1.0 + Math.random() * 2.2,
          alpha: 0.2 + Math.random() * 0.55,
          phase: Math.random() * Math.PI * 2,
          speed: 0.012 + Math.random() * 0.02,
          warmth: Math.random(),
        });
      }
    };

    resize();
    seedParticles();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(render);
      }
    };

    const render = () => {
      if (isVisible && !document.hidden) {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.phase += p.speed;
          p.x += p.vx + Math.sin(p.phase) * 0.22;
          p.y += p.vy;

          if (mode === 'embers') {
            if (p.y < -12) {
              p.y = height + 12;
              p.x = Math.random() * width;
            }
          } else {
            if (p.y > height + 12) {
              p.y = -12;
              p.x = Math.random() * width;
            }
          }

          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;

          const flicker = 0.65 + 0.35 * Math.sin(p.phase * 1.7);
          const finalAlpha = Math.min(0.85, p.alpha * flicker * intensity);

          if (mode === 'embers') {
            const color =
              p.warmth > 0.45
                ? `rgba(255, 207, 122, ${finalAlpha})`
                : `rgba(240, 138, 28, ${finalAlpha})`;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const color =
              p.warmth > 0.5
                ? `rgba(214, 185, 140, ${finalAlpha})`
                : `rgba(255, 207, 122, ${finalAlpha})`;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.ellipse(
              p.x,
              p.y,
              p.size * 1.15,
              p.size * 0.72,
              p.phase * 0.5,
              0,
              Math.PI * 2
            );
            ctx.fill();
          }
        }
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [mode, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
