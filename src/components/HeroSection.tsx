import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { ASSETS, STORE_INFO } from '../data/storeData';
import { ParticleCanvas } from './ParticleCanvas';
import { AutoPlayVideo, ResilientImage } from './ResilientMedia';

interface HeroSectionProps {
  heroLit: boolean;
  onToggleLit: () => void;
}

function playWarmBrassChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const freqs = [392, 587.33, 783.99];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.04);
      gain.gain.setValueAtTime(0.0001, now + i * 0.04);
      gain.gain.exponentialRampToValueAtTime(0.035 / (i + 1), now + i * 0.04 + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.04);
      osc.stop(now + 1.45);
    });
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}

export function HeroSection({ heroLit, onToggleLit }: HeroSectionProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [pullOffset, setPullOffset] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const dragStartY = useRef<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onScroll = () => {
      setScrollY(Math.min(window.scrollY, 700));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const triggerLamp = () => {
    setHasInteracted(true);
    onToggleLit();
    if (soundEnabled) {
      playWarmBrassChime();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    dragStartY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartY.current === null) return;
    const dy = Math.max(0, Math.min(34, e.clientY - dragStartY.current));
    setPullOffset(dy);
  };

  const handlePointerUp = () => {
    if (dragStartY.current === null) return;
    dragStartY.current = null;
    setPullOffset(0);
    triggerLamp();
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#171410] text-[#f6eedf]"
    >
      {/* Background real store video with gentle scroll parallax */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{
          transform: `translate3d(0, ${scrollY * 0.14}px, 0) scale(${heroLit ? 1.01 : 1.05})`,
          transition: 'transform 1100ms cubic-bezier(0.2, 0.7, 0.2, 1)',
        }}
      >
        <AutoPlayVideo
          src={ASSETS.videos.storeTour}
          poster={ASSETS.photos.heroInterior}
          ariaLabel="Walkthrough of Sai Mehr home décor store in Model Town, Jalandhar"
          className="h-full w-full object-cover transition-all duration-1000"
          style={{
            filter: heroLit
              ? 'brightness(0.68) saturate(1.12) sepia(0.14)'
              : 'brightness(0.36) saturate(0.82) contrast(1.06)',
          }}
        />
      </div>

      {/* Measured warm gradient scrim for WCAG AA contrast across all frames */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
        style={{
          background: heroLit
            ? 'linear-gradient(180deg, rgba(23,20,16,0.56) 0%, rgba(74,25,35,0.28) 46%, rgba(23,20,16,0.82) 100%)'
            : 'linear-gradient(180deg, rgba(18,12,10,0.72) 0%, rgba(23,20,16,0.48) 50%, rgba(18,12,10,0.88) 100%)',
        }}
      />

      {/* Expanding radial candlelight glow when pulled ON */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-1000"
        style={{
          opacity: heroLit ? 0.85 : 0.12,
          background:
            'radial-gradient(circle at 50% 42%, rgba(255, 207, 122, 0.28) 0%, rgba(176, 141, 87, 0.14) 36%, rgba(23, 20, 16, 0) 70%)',
        }}
      />

      {/* Subtle golden dust canvas layer */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: heroLit ? 0.55 : 0.28 }}
      >
        <ParticleCanvas mode="dust" intensity={heroLit ? 1.15 : 0.65} />
      </div>

      {/* Layered authentic store floral cutouts softly blooming at bottom flanks on large screens when lit */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-2 z-10 hidden w-56 transition-all duration-1000 xl:block xl:w-64 ${
          heroLit ? 'translate-y-2 opacity-90 scale-100' : 'translate-y-12 opacity-0 scale-95'
        }`}
      >
        <ResilientImage
          src={ASSETS.cutouts.botanicalVaseSet}
          alt=""
          loading="eager"
          className="h-auto w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]"
        />
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-2 bottom-0 z-10 hidden w-56 transition-all duration-1000 xl:block xl:w-64 ${
          heroLit ? 'translate-y-2 opacity-90 scale-100' : 'translate-y-12 opacity-0 scale-95'
        }`}
      >
        <ResilientImage
          src={ASSETS.cutouts.flowersCrochet}
          alt=""
          loading="eager"
          className="h-auto w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]"
        />
      </div>

      {/* Inset 1px brass editorial frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-20 border border-[#b08d57]/35 sm:inset-5"
      />

      {/* Interactive Pull-to-Light Brass Lamp Cord (top-right inside frame) */}
      <div className="absolute right-6 top-3 z-30 flex flex-col items-center sm:right-10 sm:top-5">
        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              triggerLamp();
            }
          }}
          aria-pressed={heroLit}
          aria-label={
            heroLit
              ? 'Pull brass lamp chain to dim the room'
              : 'Pull brass lamp chain to light the room'
          }
          className="group flex flex-col items-center focus-visible:outline-[#ffcf7a] cursor-grab active:cursor-grabbing"
          style={{
            transform: `translate3d(0, ${pullOffset}px, 0)`,
            transition: pullOffset === 0 ? 'transform 380ms cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none',
          }}
        >
          {/* Minimal SVG brass chain & finial */}
          <svg
            width="28"
            height="108"
            viewBox="0 0 28 108"
            fill="none"
            className="overflow-visible"
            aria-hidden="true"
          >
            <line
              x1="14"
              y1="0"
              x2="14"
              y2="78"
              stroke={heroLit ? '#ffcf7a' : '#b08d57'}
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <circle
              cx="14"
              cy="82"
              r="3.5"
              fill={heroLit ? '#ffcf7a' : '#b08d57'}
            />
            <path
              d="M14 86 C18.5 92 18.5 100 14 105 C9.5 100 9.5 92 14 86 Z"
              fill={heroLit ? '#ffcf7a' : '#d6b98c'}
              stroke="#171410"
              strokeWidth="0.75"
            />
          </svg>
          <span className="mt-1.5 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.22em] text-[#d6b98c] transition-colors group-hover:text-[#ffcf7a]">
            {!hasInteracted
              ? 'Pull to light'
              : heroLit
                ? 'Candlelit · Dim'
                : 'Dusk · Light'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSoundEnabled((prev) => !prev)}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute lamp chime sound' : 'Enable soft lamp chime sound'}
          className="mt-2 inline-flex h-8 w-8 items-center justify-center border border-[#b08d57]/35 bg-[#171410]/60 text-[#d6b98c] transition-colors hover:border-[#ffcf7a] hover:text-[#ffcf7a]"
          title={soundEnabled ? 'Chime enabled' : 'Chime muted'}
        >
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Centered Editorial Hero Content */}
      <div className="gutter-container relative z-20 mx-auto flex max-w-[1080px] flex-col items-center py-24 text-center">
        <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#d6b98c]">
          <span aria-hidden="true" className="h-[1px] w-7 bg-[#b08d57]" />
          <span>Model Town, Jalandhar · Home Décor &amp; Gifting</span>
          <span aria-hidden="true" className="h-[1px] w-7 bg-[#b08d57]" />
        </div>

        <h1
          className="font-serif-display font-semibold tracking-[-0.015em] text-[#f6eedf]"
          style={{
            fontSize: 'clamp(46px, 8.2vw, 132px)',
            lineHeight: 0.94,
          }}
        >
          Objects with a soul.
        </h1>

        <p
          className={`font-serif-display mt-3 italic transition-colors duration-700 ${
            heroLit ? 'text-[#ffcf7a]' : 'text-[#d6b98c]'
          }`}
          style={{
            fontSize: 'clamp(24px, 3.6vw, 44px)',
            lineHeight: 1.08,
          }}
        >
          {heroLit ? 'Every corner, lit with love.' : 'Homes with a story.'}
        </p>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#f6eedf]/88 sm:text-[18px]">
          Curated florals, candlelight, table lamps, brass and blue pottery —
          personally chosen by {STORE_INFO.founder} for the way you live.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
          <a
            href="#collections"
            className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#f6eedf] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171410] transition-colors hover:bg-[#ffcf7a]"
          >
            <span>Explore the edit</span>
          </a>

          <a
            href="#visit"
            className="group inline-flex items-center gap-2 border-b border-[#d6b98c]/65 pb-1 text-xs font-medium uppercase tracking-[0.16em] text-[#f6eedf] transition-colors hover:border-[#ffcf7a] hover:text-[#ffcf7a]"
          >
            <span>Visit the store</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Bottom editorial coordinates */}
      <div className="pointer-events-none absolute inset-x-6 bottom-6 z-20 flex items-end justify-between text-[11px] uppercase tracking-[0.2em] text-[#d6b98c]/85 sm:inset-x-10 sm:bottom-8">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="block h-7 w-[1px] bg-[#b08d57]/75" />
          <span>Scroll to explore</span>
        </div>
        <div className="text-right tabular-nums">
          <span>Jalandhar, Punjab</span>
          <span className="mx-2 text-[#b08d57]" aria-hidden="true">
            ·
          </span>
          <span>{STORE_INFO.yearsActive} Years</span>
        </div>
      </div>
    </section>
  );
}
