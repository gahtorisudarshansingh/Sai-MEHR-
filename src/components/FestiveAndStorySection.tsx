import { useRef, useState } from 'react';
import { ArrowRight, MessageCircle, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  ASSETS,
  buildWhatsAppUrl,
  SERVICES,
  STORE_INFO,
} from '../data/storeData';
import { ParticleCanvas } from './ParticleCanvas';
import { ResilientImage } from './ResilientMedia';

const MILESTONES = [
  { value: '24', unit: 'Years', label: 'Curating homes across Jalandhar' },
  { value: 'Model Town', unit: 'Flagship', label: 'Near Mata Rani Chowk, Opp. Bread Basket' },
  { value: '6', unit: 'Curated Worlds', label: 'Florals, light, brass, porcelain, textiles & gifts' },
  { value: '1-on-1', unit: 'Styling', label: 'Personally guided by Deepika Oberai Sehgal' },
];

export function FestiveAndStorySection() {
  const [festiveTilt, setFestiveTilt] = useState({ x: 0, y: 0 });
  const storyVideoRef = useRef<HTMLVideoElement | null>(null);
  const [storyPlaying, setStoryPlaying] = useState(false);
  const [storyMuted, setStoryMuted] = useState(false);

  const handleFestiveMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setFestiveTilt({ x: nx * -16, y: ny * -12 });
  };

  const toggleStoryVideo = () => {
    const video = storyVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = storyMuted;
      video
        .play()
        .then(() => setStoryPlaying(true))
        .catch(() => {
          video.muted = true;
          setStoryMuted(true);
          video.play().then(() => setStoryPlaying(true)).catch(() => {});
        });
    } else {
      video.pause();
      setStoryPlaying(false);
    }
  };

  const toggleStoryMute = () => {
    const video = storyVideoRef.current;
    const nextMuted = !storyMuted;
    setStoryMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
    }
  };

  return (
    <>
      {/* THE FESTIVE EDIT — Full-Bleed Burgundy-to-Marigold Block with Rising Diya Embers */}
      <section
        id="festive"
        onMouseMove={handleFestiveMove}
        onMouseLeave={() => setFestiveTilt({ x: 0, y: 0 })}
        className="relative overflow-hidden border-t border-[#b08d57]/40 text-[#f6eedf] section-rhythm"
        style={{
          background:
            'linear-gradient(135deg, #2b0f15 0%, #5b1f2a 48%, #7d3618 100%)',
        }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <ParticleCanvas mode="embers" intensity={1.1} />
        </div>

        <div className="gutter-container relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="reveal-item lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#ffcf7a]">
              The Festive Edit
            </p>
            <h2
              className="font-serif-display mt-3 font-medium text-[#f6eedf]"
              style={{ fontSize: 'clamp(40px, 5.4vw, 76px)', lineHeight: 0.96 }}
            >
              Diwali,{' '}
              <span className="italic text-[#ffcf7a]">all year round.</span>
            </h2>

            <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-[#f6eedf]/85">
              Rangoli mats · Marigold garlands · Brass lanterns · Diyas
            </p>

            <p className="mt-6 max-w-[54ch] text-base leading-[1.75] text-[#f6eedf]/86">
              Perforated brass lanterns, hand-painted lotus rangoli pieces, tall
              taper stands, and amber glass hurricanes styled to welcome guests
              from Diwali through wedding season and every warm evening in between.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a
                href={buildWhatsAppUrl(
                  'Hi Sai Mehr, I would like to explore your Festive Edit — lanterns, diyas, rangoli & gifting hampers.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#f6eedf] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171410] transition-colors hover:bg-[#ffcf7a]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire for Festive Gifting</span>
              </a>
              <a
                href="#services"
                className="group inline-flex items-center gap-2 border-b border-[#ffcf7a]/65 pb-1 text-xs font-medium uppercase tracking-[0.16em] text-[#f6eedf] hover:text-[#ffcf7a]"
              >
                <span>Festive home styling</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Parallax Festive Centerpiece */}
          <div className="reveal-item lg:col-span-6">
            <div
              className="relative mx-auto max-w-[580px] border border-[#ffcf7a]/35 bg-[#f6eedf]/95 p-3 shadow-[0_28px_60px_rgba(18,7,10,0.5)] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${festiveTilt.x}px, ${festiveTilt.y}px, 0)`,
              }}
            >
              <ResilientImage
                src={ASSETS.cutouts.festiveLarge}
                alt="Festive display of antique brass lanterns draped with marigold garlands, lit pillar candles, tall brass candlesticks, and hand-painted lotus rangoli mats"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY — 24 YEARS IN JALANDHAR (Cream 5/7 Split with Authentic Founder Video) */}
      <section
        id="story"
        className="relative bg-[var(--surface-editorial)] text-[#171410] section-rhythm"
      >
        <div className="paper-grain absolute inset-0" aria-hidden="true" />
        <div className="gutter-container relative">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left 5 columns: Founder film with explicit user-initiated playback */}
            <div className="reveal-item flex flex-col lg:col-span-5">
              <div className="relative flex-1 overflow-hidden rounded-[2px] border border-[#b08d57]/45 bg-[#171410]">
                <video
                  ref={storyVideoRef}
                  src={ASSETS.videos.founderStory}
                  poster={ASSETS.photos.founderDesk}
                  playsInline
                  preload="metadata"
                  onEnded={() => setStoryPlaying(false)}
                  onPause={() => setStoryPlaying(false)}
                  onPlay={() => setStoryPlaying(true)}
                  aria-label="Founder Deepika Oberai Sehgal sharing the 24-year story of Sai Mehr in Jalandhar"
                  className="h-full min-h-[380px] w-full object-cover"
                />

                {/* Video scrim when paused */}
                {!storyPlaying && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171410]/75 via-[#171410]/20 to-transparent"
                  />
                )}

                {/* Playback & Audio Controls */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={toggleStoryVideo}
                    aria-label={
                      storyPlaying
                        ? 'Pause Deepika Oberai Sehgal founder film'
                        : 'Play Deepika Oberai Sehgal founder film'
                    }
                    className="inline-flex items-center gap-2 rounded-[2px] bg-[#f6eedf] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#171410] transition-colors hover:bg-[#ffcf7a]"
                  >
                    {storyPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pause Film</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        <span>Hear Deepika’s Story</span>
                      </>
                    )}
                  </button>

                  {storyPlaying && (
                    <button
                      type="button"
                      onClick={toggleStoryMute}
                      aria-label={storyMuted ? 'Unmute founder film' : 'Mute founder film'}
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#b08d57]/65 bg-[#171410]/80 text-[#f6eedf] backdrop-blur-sm hover:text-[#ffcf7a]"
                    >
                      {storyMuted ? (
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-3 text-xs tracking-[0.1em] text-[#171410]/68">
                Filmed inside the Model Town store · {STORE_INFO.founder}
              </p>
            </div>

            {/* Right 7 columns: Authentic 24-year story copy */}
            <div className="reveal-item flex flex-col justify-center lg:col-span-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7a5d32]">
                Our Story · 24 Years in Jalandhar
              </p>
              <h2
                className="font-serif-display mt-3 font-medium text-[#171410]"
                style={{ fontSize: 'clamp(34px, 4.6vw, 60px)', lineHeight: 1.02 }}
              >
                From a single room of bed linen to{' '}
                <span className="italic text-[#5b1f2a]">
                  a treasure trove in Model Town.
                </span>
              </h2>

              <div className="mt-6 space-y-4 max-w-[62ch] text-base leading-[1.78] text-[#171410]/82">
                <p>
                  Twenty-four years ago, encouraged by her mother,{' '}
                  <strong className="font-semibold text-[#171410]">
                    {STORE_INFO.founder}
                  </strong>{' '}
                  began curating bed linen from a single room at home in Jalandhar.
                  Word travelled quickly through families who loved her instinct for
                  warmth, colour, and craft.
                </p>
                <p>
                  What grew next into a home outhouse filled with lamps, florals,
                  porcelain, and brass eventually opened its doors as our flagship
                  boutique on Model Town Market — a warm, wandering space where
                  every object is chosen with intention and rarely repeated once it
                  finds its home.
                </p>
              </div>

              <blockquote className="mt-7 border-y border-[#b08d57]/40 py-5">
                <p className="font-serif-display text-2xl italic leading-snug text-[#5b1f2a] sm:text-[28px]">
                  “A home isn’t just where you live — it’s who you are. Every piece
                  here is chosen to belong to a real corner and a real family.”
                </p>
              </blockquote>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-serif-display block text-2xl italic text-[#171410]">
                    {STORE_INFO.founder}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#7a5d32]">
                    Founder &amp; Curator · Sai Mehr
                  </span>
                </div>

                <a
                  href="#visit"
                  className="group inline-flex items-center gap-2 border-b border-[#171410] pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#171410] transition-colors hover:border-[#5b1f2a] hover:text-[#5b1f2a]"
                >
                  <span>Visit the store</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Grounded 4-Column Milestone Strip */}
          <div className="reveal-item mt-16 grid grid-cols-1 border border-[#b08d57]/40 bg-[#171410] text-[#f6eedf] sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((stat, idx) => (
              <div
                key={stat.unit}
                className={`p-6 sm:p-7 ${
                  idx > 0 ? 'border-t border-[#b08d57]/25 sm:border-t-0 sm:border-l' : ''
                }`}
              >
                <div className="flex items-baseline gap-2">
                  <span className="font-serif-display tabular-nums text-3xl font-medium text-[#ffcf7a] sm:text-4xl">
                    {stat.value}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#d6b98c]">
                    {stat.unit}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#f6eedf]/75">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES — "STYLED BY SAI MEHR" */}
      <section
        id="services"
        className="relative border-t border-[#b08d57]/35 bg-[var(--surface-burgundy)] text-[#f6eedf] section-rhythm"
      >
        <div className="paper-grain absolute inset-0" aria-hidden="true" />
        <div className="gutter-container relative">
          <div className="reveal-item flex flex-col justify-between gap-5 border-b border-[#b08d57]/35 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#d6b98c]">
                Services
              </p>
              <h2
                className="font-serif-display mt-2 font-medium text-[#f6eedf]"
                style={{ fontSize: 'clamp(34px, 4.8vw, 64px)', lineHeight: 0.98 }}
              >
                Styled by <span className="italic text-[#ffcf7a]">Sai Mehr.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#f6eedf]/82">
              Whether dressing a single foyer console or curating festive gifts
              for fifty households, every brief begins with a quiet conversation.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, idx) => (
              <div
                key={service.number}
                style={{ transitionDelay: `${idx * 60}ms` }}
                className="reveal-item flex flex-col justify-between border border-[#b08d57]/38 bg-[#171410]/38 p-6 transition-colors hover:border-[#ffcf7a]/70 sm:p-7"
              >
                <div>
                  <span className="tabular-nums text-xs tracking-[0.22em] text-[#d6b98c]">
                    {service.number}
                  </span>
                  <h3 className="font-serif-display mt-3 text-[28px] font-medium leading-tight text-[#f6eedf]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#ffcf7a]">
                    {service.outcome}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#f6eedf]/78">
                    {service.detail}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#b08d57]/28 pt-4">
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Sai Mehr, I'd like to enquire about your ${service.title} service.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#f6eedf] transition-colors hover:text-[#ffcf7a]"
                  >
                    <span>Enquire</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
