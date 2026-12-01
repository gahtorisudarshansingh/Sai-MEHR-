import { useState } from 'react';
import { Flame, Lightbulb, MessageCircle, Sun } from 'lucide-react';
import {
  ASSETS,
  buildWhatsAppUrl,
  CONSOLE_PIECES,
  SHELF_HOTSPOTS,
} from '../data/storeData';
import { ResilientImage } from './ResilientMedia';

const DIMMER_ROOMS = [
  {
    id: 'aisle',
    label: 'Ginger Jars & Lamps',
    image: ASSETS.photos.heroInterior,
    alt: 'Wide evening view of Sai Mehr interior with olive cabinetry, cobalt ginger jars, ornate gold mirror, and glowing table lamps',
  },
  {
    id: 'autumn',
    label: 'Chandeliers & Florals',
    image: ASSETS.photos.wideAutumnInterior,
    alt: 'Wide view of Sai Mehr boutique featuring autumn maple branches, hanging brass chandeliers, and olive-green display shelves',
  },
];

export function LightStudioSection() {
  // 1. Live Dimmer state (0 = Daylight, 100 = Deep Candlelit Embers)
  const [dimmer, setDimmer] = useState(58);
  const [roomId, setRoomId] = useState(DIMMER_ROOMS[0].id);

  // 2. Shop the Shelf hotspot state
  const [activeHotspotId, setActiveHotspotId] = useState(SHELF_HOTSPOTS[0].id);

  // 3. Console Styler state
  const [consolePieceId, setConsolePieceId] = useState(CONSOLE_PIECES[0].id);
  const [consoleLit, setConsoleLit] = useState(true);

  const activeRoom =
    DIMMER_ROOMS.find((r) => r.id === roomId) ?? DIMMER_ROOMS[0];
  const activeHotspot =
    SHELF_HOTSPOTS.find((h) => h.id === activeHotspotId) ?? SHELF_HOTSPOTS[0];
  const activePiece =
    CONSOLE_PIECES.find((p) => p.id === consolePieceId) ?? CONSOLE_PIECES[0];

  // Smooth lighting curve for room dimmer
  const t = dimmer / 100;
  const brightness = (1.08 - t * 0.48).toFixed(2);
  const sepia = (t * 0.34).toFixed(2);
  const saturate = (1.0 + t * 0.24).toFixed(2);
  const contrast = (0.98 + t * 0.14).toFixed(2);
  const vignetteOpacity = (0.12 + t * 0.62).toFixed(2);

  const moodDescriptor =
    dimmer < 30
      ? 'Morning daylight through the glass front'
      : dimmer < 70
        ? 'Golden hour across brass and olive shelves'
        : 'Candlelit embers after dusk';

  const consoleWhatsAppUrl = buildWhatsAppUrl(
    `Hi Sai Mehr, I tried "${activePiece.title}" on the console styler (${
      consoleLit ? 'with warm evening lighting' : 'in natural daylight'
    }) and would love to know availability and pricing.`
  );

  return (
    <section
      id="light-studio"
      className="relative bg-[var(--surface-dark)] text-[#f6eedf] section-rhythm"
    >
      <div className="paper-grain absolute inset-0" aria-hidden="true" />
      <div className="gutter-container relative space-y-24 lg:space-y-32">
        {/* A. FROM DAYLIGHT TO EMBERS — LIVE ROOM DIMMER */}
        <div className="reveal-item">
          <div className="flex flex-col justify-between gap-6 border-b border-[#b08d57]/35 pb-7 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#d6b98c]">
                Interactive Light · Room Dimmer
              </p>
              <h2
                className="font-serif-display mt-2 font-medium text-[#f6eedf]"
                style={{ fontSize: 'clamp(34px, 4.8vw, 66px)', lineHeight: 0.98 }}
              >
                From daylight to{' '}
                <span className="italic text-[#ffcf7a]">embers.</span>
              </h2>
            </div>

            {/* Room view selector */}
            <div
              role="group"
              aria-label="Choose store interior view"
              className="inline-flex border border-[#b08d57]/40 bg-[#211c16] p-1"
            >
              {DIMMER_ROOMS.map((room) => (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setRoomId(room.id)}
                  className={`whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
                    room.id === roomId
                      ? 'bg-[#f6eedf] text-[#171410]'
                      : 'text-[#f6eedf]/75 hover:text-[#f6eedf]'
                  }`}
                >
                  {room.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 border border-[#b08d57]/40 bg-[#120e0b] p-2 sm:p-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/8.6]">
              <ResilientImage
                src={activeRoom.image}
                alt={activeRoom.alt}
                className="h-full w-full object-cover transition-all duration-150"
                style={{
                  filter: `brightness(${brightness}) sepia(${sepia}) saturate(${saturate}) contrast(${contrast})`,
                }}
              />
              {/* Warm amber glow & candlelit vignette responding live to dimmer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-150"
                style={{
                  opacity: Number(vignetteOpacity),
                  background:
                    'radial-gradient(circle at 52% 48%, rgba(255, 207, 122, 0.22) 0%, rgba(74, 25, 35, 0.24) 48%, rgba(16, 11, 8, 0.92) 100%)',
                }}
              />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4 sm:bottom-6 sm:left-6 sm:right-6">
                <p className="bg-[#171410]/78 px-3.5 py-2 text-xs tracking-[0.12em] text-[#f6eedf]/90 backdrop-blur-sm">
                  {moodDescriptor}
                </p>
                <div className="bg-[#171410]/78 px-4 py-2 text-right backdrop-blur-sm">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#d6b98c]">
                    Candlelight Warmth
                  </span>
                  <span className="font-serif-display tabular-nums text-3xl font-medium text-[#ffcf7a] sm:text-4xl">
                    {dimmer}%
                  </span>
                </div>
              </div>
            </div>

            {/* Keyboard-accessible dimmer slider bar */}
            <div className="mt-5 grid grid-cols-1 items-center gap-4 px-2 pb-3 sm:grid-cols-12 sm:px-4">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#d6b98c] sm:col-span-3">
                <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Daylight</span>
              </div>

              <div className="sm:col-span-6">
                <label htmlFor="room-dimmer-slider" className="sr-only">
                  Adjust room lighting from daylight to candlelit embers
                </label>
                <input
                  id="room-dimmer-slider"
                  type="range"
                  min={0}
                  max={100}
                  value={dimmer}
                  onChange={(e) => setDimmer(Number(e.target.value))}
                  aria-valuetext={`${dimmer}% warmth — ${moodDescriptor}`}
                  className="brass-slider w-full"
                />
              </div>

              <div className="flex items-center justify-end gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#ffcf7a] sm:col-span-3">
                <span>Embers</span>
                <Flame className="h-4 w-4 shrink-0" aria-hidden="true" />
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-xs tracking-[0.12em] text-[#d6b98c]/80">
            Slide it or use arrow keys. Watch how brass, blue glaze, and pleated shades warm the room.
          </p>
        </div>

        {/* B. SHOP THE SHELF — INTERACTIVE HOTSPOTS ON OLIVE CABINETRY CUTOUT */}
        <div className="reveal-item grid grid-cols-1 items-center gap-10 border-t border-[#b08d57]/30 pt-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-[680px] border border-[#b08d57]/35 bg-gradient-to-b from-[#24291d] via-[#1b1914] to-[#14110e] p-4 sm:p-6">
              <div className="relative mx-auto w-full">
                <ResilientImage
                  src={ASSETS.cutouts.greenShelf}
                  alt="Sai Mehr signature olive-green brass-rod display shelf featuring gold glass hurricane, embroidered linen cushions, white porcelain stags, red trunks, and crimson roses"
                  className="mx-auto block h-auto w-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.6)]"
                />

                {/* 5 Accessible Numbered Brass Hotspot Pins */}
                {SHELF_HOTSPOTS.map((spot, idx) => {
                  const isActive = spot.id === activeHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      aria-label={`Inspect ${spot.title}`}
                      aria-pressed={isActive}
                      style={{
                        left: `${spot.xPercent}%`,
                        top: `${spot.yPercent}%`,
                      }}
                      className={`tabular-nums absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border text-[11px] font-semibold transition-all duration-200 ${
                        isActive
                          ? 'scale-110 border-[#ffcf7a] bg-[#ffcf7a] text-[#171410] shadow-[0_0_24px_rgba(255,207,122,0.75)]'
                          : 'border-[#f6eedf]/85 bg-[#171410]/85 text-[#f6eedf] hover:scale-105 hover:border-[#ffcf7a] hover:text-[#ffcf7a]'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#d6b98c]">
                Shop the Shelf
              </p>
              <h2
                className="font-serif-display mt-2 font-medium text-[#f6eedf]"
                style={{ fontSize: 'clamp(32px, 4vw, 54px)', lineHeight: 1.02 }}
              >
                Inspect the <span className="italic text-[#ffcf7a]">olive cabinet.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#f6eedf]/78 sm:text-base">
                Tap any numbered brass pin on our signature shelving to inspect
                each piece and ask Deepika’s team about current stock in Model Town.
              </p>
            </div>

            {/* Active Hotspot Detail Card */}
            <div className="mt-8 border border-[#b08d57]/45 bg-[#211c16] p-6 sm:p-7">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#d6b98c]">
                <span>Selected Object</span>
                <span>{activeHotspot.priceLabel}</span>
              </div>
              <h3 className="font-serif-display mt-3 text-3xl font-medium leading-tight text-[#f6eedf]">
                {activeHotspot.title}
              </h3>
              <p className="mt-2 text-xs tracking-[0.06em] text-[#d6b98c]/90">
                {activeHotspot.material}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#f6eedf]/80">
                {activeHotspot.note}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#b08d57]/30 pt-5">
                <a
                  href={buildWhatsAppUrl(
                    `Hi Sai Mehr, I'm interested in the "${activeHotspot.title}" from the Shop the Shelf display.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#f6eedf] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#171410] transition-colors hover:bg-[#ffcf7a]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>

                <div className="flex items-center gap-1.5" role="group" aria-label="Quick select shelf item">
                  {SHELF_HOTSPOTS.map((spot, idx) => (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.id)}
                      className={`tabular-nums h-8 w-8 border text-[11px] font-medium transition-colors ${
                        spot.id === activeHotspot.id
                          ? 'border-[#ffcf7a] bg-[#ffcf7a] text-[#171410]'
                          : 'border-[#b08d57]/40 text-[#f6eedf]/75 hover:border-[#d6b98c]'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* C. TRY IT ON YOUR CONSOLE — INTERACTIVE TABLETOP STYLER */}
        <div className="reveal-item border-t border-[#b08d57]/30 pt-20">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#d6b98c]">
                Interactive Console Styler
              </p>
              <h2
                className="font-serif-display mt-2 font-medium text-[#f6eedf]"
                style={{ fontSize: 'clamp(32px, 4.2vw, 56px)', lineHeight: 1.02 }}
              >
                Try it on your <span className="italic text-[#ffcf7a]">console.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setConsoleLit((prev) => !prev)}
              aria-pressed={consoleLit}
              className={`inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-[2px] border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors md:self-auto ${
                consoleLit
                  ? 'border-[#ffcf7a] bg-[#ffcf7a]/15 text-[#ffcf7a]'
                  : 'border-[#b08d57]/45 text-[#f6eedf]/80 hover:border-[#d6b98c]'
              }`}
            >
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{consoleLit ? 'Evening Glow: On' : 'Evening Glow: Off'}</span>
            </button>
          </div>

          {/* Object selector segmented controls */}
          <div
            role="tablist"
            aria-label="Choose an object to place on the console"
            className="mt-7 flex flex-wrap gap-2"
          >
            {CONSOLE_PIECES.map((piece) => {
              const active = piece.id === activePiece.id;
              return (
                <button
                  key={piece.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setConsolePieceId(piece.id)}
                  className={`whitespace-nowrap rounded-[2px] border px-4 py-2.5 text-xs font-medium tracking-[0.08em] transition-colors ${
                    active
                      ? 'border-[#ffcf7a] bg-[#f6eedf] text-[#171410]'
                      : 'border-[#b08d57]/40 bg-[#211c16] text-[#f6eedf]/82 hover:border-[#d6b98c] hover:text-[#f6eedf]'
                  }`}
                >
                  {piece.label}
                </button>
              );
            })}
          </div>

          {/* Architectural Console Stage */}
          <div className="mt-6 grid grid-cols-1 items-stretch border border-[#b08d57]/40 bg-[#130f0c] lg:grid-cols-12">
            <div className="relative flex min-h-[380px] flex-col items-center justify-end overflow-hidden px-6 pt-12 pb-8 sm:min-h-[440px] lg:col-span-8">
              {/* Wall glow behind object when lit */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  opacity: consoleLit ? 1 : 0.12,
                  background:
                    'radial-gradient(circle at 50% 44%, rgba(255, 207, 122, 0.30) 0%, rgba(176, 141, 87, 0.12) 34%, rgba(19, 15, 12, 0) 68%)',
                }}
              />

              {/* Subtle wainscoting frame line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-8 bottom-24 border border-[#b08d57]/18"
              />

              {/* Selected Object Display */}
              <div className="relative z-10 mb-[-4px] flex max-h-[280px] max-w-[380px] items-end justify-center sm:max-h-[320px]">
                <ResilientImage
                  key={activePiece.id}
                  src={activePiece.image}
                  alt={activePiece.alt}
                  className={`max-h-[270px] w-auto object-contain transition-all duration-500 sm:max-h-[310px] ${
                    activePiece.isCutout
                      ? 'drop-shadow-[0_18px_32px_rgba(0,0,0,0.65)]'
                      : 'border border-[#b08d57]/45 shadow-[0_18px_36px_rgba(0,0,0,0.6)]'
                  }`}
                  style={{
                    filter: consoleLit
                      ? 'brightness(1.04) saturate(1.06)'
                      : 'brightness(0.84) saturate(0.9)',
                  }}
                />
              </div>

              {/* Architectural Line-Drawn Brass Console Table */}
              <svg
                viewBox="0 0 640 96"
                fill="none"
                aria-hidden="true"
                className="relative z-10 w-full max-w-[560px]"
              >
                <rect
                  x="20"
                  y="4"
                  width="600"
                  height="14"
                  stroke="#b08d57"
                  strokeWidth="1.25"
                  fill="rgba(34, 29, 23, 0.9)"
                />
                <line x1="20" y1="11" x2="620" y2="11" stroke="rgba(214,185,140,0.35)" strokeWidth="0.75" />
                <line x1="68" y1="18" x2="68" y2="94" stroke="#b08d57" strokeWidth="1.25" />
                <line x1="572" y1="18" x2="572" y2="94" stroke="#b08d57" strokeWidth="1.25" />
                <line x1="68" y1="68" x2="572" y2="68" stroke="rgba(176,141,87,0.45)" strokeWidth="1" />
              </svg>
            </div>

            <div className="flex flex-col justify-between border-t border-[#b08d57]/30 bg-[#1c1712] p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:border-l">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#d6b98c]">
                  Currently Styled
                </p>
                <h3 className="font-serif-display mt-3 text-3xl font-medium leading-tight text-[#f6eedf]">
                  {activePiece.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#f6eedf]/78">
                  {activePiece.caption}
                </p>
                <p className="mt-4 text-xs tracking-[0.12em] text-[#d6b98c]/85">
                  Lighting mood: {consoleLit ? 'Warm candlelight' : 'Soft daylight'}
                </p>
              </div>

              <div className="mt-8 border-t border-[#b08d57]/30 pt-6">
                <a
                  href={consoleWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-[#f6eedf] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#171410] transition-colors hover:bg-[#ffcf7a]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send this look to the store</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
