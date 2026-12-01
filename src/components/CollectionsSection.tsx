import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  ASSETS,
  buildWhatsAppUrl,
  COLLECTIONS,
  MARQUEE_ITEMS,
  STORE_INFO,
} from '../data/storeData';
import { ResilientImage } from './ResilientMedia';

export function CollectionsSection() {
  const [selectedId, setSelectedId] = useState<string>(COLLECTIONS[0].id);
  const activeCollection =
    COLLECTIONS.find((c) => c.id === selectedId) ?? COLLECTIONS[0];

  return (
    <>
      {/* 4. Editorial Marquee Strip */}
      <div
        aria-label="Store categories"
        className="marquee-wrap overflow-hidden border-y border-[#b08d57]/40 bg-[var(--surface-editorial)] py-4 text-[#171410]"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dup}-${item}`} className="flex items-center">
                  <span className="px-6 text-[11px] font-medium uppercase tracking-[0.24em] text-[#171410]/85 sm:text-xs">
                    {item}
                  </span>
                  <svg
                    width="8"
                    height="8"
                    viewBox="0 0 8 8"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-[#b08d57]"
                  >
                    <path d="M4 0L8 4L4 8L0 4L4 0Z" fill="currentColor" />
                  </svg>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 5. Brand Statement (Cream Editorial Asymmetric 5/7 Split) */}
      <section className="relative bg-[var(--surface-editorial)] text-[#171410] section-rhythm">
        <div className="paper-grain absolute inset-0" aria-hidden="true" />
        <div className="gutter-container relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 5 columns: label, vertical brass line, tactile detail image */}
          <div className="reveal-item flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7a5d32]">
                The Sai Mehr Edit
              </p>
              <div
                aria-hidden="true"
                className="mt-5 h-16 w-[1px] bg-[#b08d57]/70"
              />
            </div>

            <figure className="max-w-sm border border-[#b08d57]/40 bg-[var(--surface-editorial-alt)] p-2">
              <div className="aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={ASSETS.photos.glassBirdsShelf}
                  alt="Hand-blown amber and cobalt glass birds beside crystal candlesticks and gilt mirrors on Sai Mehr olive-green shelving"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between px-1 pb-1 text-[11px] tracking-[0.12em] text-[#171410]/70">
                <span>Olive shelves · Glass &amp; gilt</span>
                <span className="tabular-nums text-[#7a5d32]">Model Town</span>
              </figcaption>
            </figure>
          </div>

          {/* Right 7 columns: oversized serif statement + supporting prose */}
          <div className="reveal-item flex flex-col justify-center lg:col-span-7 lg:border-l lg:border-[#b08d57]/35 lg:pl-12">
            <h2
              className="font-serif-display font-medium text-[#171410]"
              style={{
                fontSize: 'clamp(34px, 4.6vw, 62px)',
                lineHeight: 1.03,
              }}
            >
              A home is assembled, not decorated —{' '}
              <span className="italic text-[#5b1f2a]">
                one found object at a time.
              </span>
            </h2>

            <p className="mt-7 max-w-[60ch] text-base leading-[1.75] text-[#171410]/80 sm:text-[17px]">
              {STORE_INFO.brandName} is a curated home décor and gifting store in
              Model Town, Jalandhar. Across olive-green cabinetry and warm brass
              lighting, we bring together artificial florals, candlelight, table
              lamps, brass statues, blue pottery, cushions, and gifts with meaning
              — pieces chosen for warmth, craft, and character.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-8 border-t border-[#b08d57]/35 pt-6">
              <a
                href="#story"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#171410] transition-colors hover:text-[#5b1f2a]"
              >
                <span>Read our 24-year story</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <span className="text-xs text-[#171410]/65">
                Curated personally by {STORE_INFO.founder}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Collections Section ("Find your next heirloom") */}
      <section
        id="collections"
        className="relative border-t border-[#b08d57]/35 bg-[var(--surface-editorial-alt)] text-[#171410] section-rhythm"
      >
        <div className="paper-grain absolute inset-0" aria-hidden="true" />
        <div className="gutter-container relative">
          {/* Header row */}
          <div className="reveal-item flex flex-col justify-between gap-6 border-b border-[#b08d57]/35 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7a5d32]">
                Collections
              </p>
              <h2
                className="font-serif-display mt-2 font-medium text-[#171410]"
                style={{
                  fontSize: 'clamp(36px, 5vw, 68px)',
                  lineHeight: 0.98,
                }}
              >
                Find your next <span className="italic text-[#5b1f2a]">heirloom.</span>
              </h2>
            </div>

            <a
              href="#new-arrivals"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.18em] text-[#171410] transition-colors hover:text-[#5b1f2a]"
            >
              <span>View new arrivals</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Interactive Collection Spotlight Bar */}
          <div className="reveal-item mt-10 grid grid-cols-1 items-stretch border border-[#b08d57]/45 bg-[#171410] text-[#f6eedf] lg:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden lg:col-span-5 lg:aspect-auto">
              <ResilientImage
                src={activeCollection.image}
                alt={activeCollection.alt}
                className="h-full w-full object-cover transition-transform duration-700"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171410]/70 via-transparent to-transparent"
              />
              <span className="tabular-nums absolute bottom-4 left-4 text-xs tracking-[0.22em] text-[#d6b98c]">
                {activeCollection.index} · SPOTLIGHT
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#d6b98c]/85">
                  <span>{activeCollection.materials}</span>
                </div>
                <h3
                  className="font-serif-display mt-3 font-medium text-[#f6eedf]"
                  style={{ fontSize: 'clamp(30px, 3.2vw, 46px)', lineHeight: 1.04 }}
                >
                  {activeCollection.name}
                </h3>
                <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[#f6eedf]/82 sm:text-base">
                  {activeCollection.editorialNote}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#b08d57]/30 pt-6">
                <span className="text-xs tracking-[0.14em] text-[#d6b98c]">
                  Curated in-store · Price on request
                </span>
                <a
                  href={buildWhatsAppUrl(
                    `Hi Sai Mehr, I'm interested in your ${activeCollection.name} collection. Could you share available pieces?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-[#f6eedf] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#171410] transition-colors hover:bg-[#ffcf7a]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* 6-Card Uniform Editorial Grid (3 col desktop, 2 col tablet, 1 col mobile) */}
          <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.map((col, idx) => {
              const isSelected = col.id === activeCollection.id;
              return (
                <article
                  key={col.id}
                  style={{ transitionDelay: `${idx * 60}ms` }}
                  className="reveal-item group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(col.id)}
                    aria-pressed={isSelected}
                    className={`relative block w-full overflow-hidden rounded-[2px] border text-left transition-colors ${
                      isSelected
                        ? 'border-[#5b1f2a]'
                        : 'border-[#b08d57]/40 group-hover:border-[#b08d57]'
                    }`}
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#221d17]">
                      <ResilientImage
                        src={col.image}
                        alt={col.alt}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>

                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] tracking-[0.2em] text-[#7a5d32]">
                        <span className="tabular-nums">{col.index}</span>
                        {isSelected && (
                          <span className="font-semibold uppercase text-[#5b1f2a]">
                            Viewing in spotlight
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif-display mt-1.5 text-[28px] font-medium leading-[1.1] text-[#171410] sm:text-[31px]">
                        <button
                          type="button"
                          onClick={() => setSelectedId(col.id)}
                          className="text-left transition-colors hover:text-[#5b1f2a]"
                        >
                          {col.name}
                        </button>
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#171410]/75">
                        {col.descriptor}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#b08d57]/30 pt-3">
                      <button
                        type="button"
                        onClick={() => setSelectedId(col.id)}
                        className="group/btn inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171410] transition-colors hover:text-[#5b1f2a]"
                      >
                        <span>Explore</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>

                      <a
                        href={buildWhatsAppUrl(
                          `Hi Sai Mehr, I'd like to enquire about ${col.name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#7a5d32] underline-offset-4 hover:text-[#171410] hover:underline"
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
