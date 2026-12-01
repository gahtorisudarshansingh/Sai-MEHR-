import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Film,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  X,
} from 'lucide-react';
import {
  ASSETS,
  buildWhatsAppUrl,
  FAQS,
  GALLERY_ITEMS,
  GalleryItem,
  STORE_INFO,
} from '../data/storeData';
import { AutoPlayVideo, ResilientImage } from './ResilientMedia';

type GalleryFilter = 'all' | 'image' | 'video';

export function GalleryAndVisitSection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.type === filter);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  return (
    <>
      {/* GALLERY — "IN THE STORE" */}
      <section
        id="gallery"
        className="relative bg-[var(--surface-editorial)] text-[#171410] section-rhythm"
      >
        <div className="paper-grain absolute inset-0" aria-hidden="true" />
        <div className="gutter-container relative">
          <div className="reveal-item flex flex-col justify-between gap-6 border-b border-[#b08d57]/35 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7a5d32]">
                In the Store
              </p>
              <h2
                className="font-serif-display mt-2 font-medium text-[#171410]"
                style={{ fontSize: 'clamp(34px, 4.8vw, 64px)', lineHeight: 0.98 }}
              >
                How they live{' '}
                <span className="italic text-[#5b1f2a]">on our shelves.</span>
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter store gallery"
              className="inline-flex self-start border border-[#b08d57]/45 bg-[var(--surface-editorial-alt)] p-1 md:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All Moments' },
                  { id: 'image', label: 'Photographs' },
                  { id: 'video', label: 'Store Films' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`whitespace-nowrap px-3.5 py-2 text-xs font-medium transition-colors ${
                    filter === tab.id
                      ? 'bg-[#171410] text-[#f6eedf]'
                      : 'text-[#171410]/75 hover:text-[#171410]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Staggered Editorial Masonry Columns */}
          <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {visibleItems.map((item, idx) => (
              <figure
                key={item.id}
                className="group break-inside-avoid overflow-hidden rounded-[2px] border border-[#b08d57]/40 bg-[#171410]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.caption} in lightbox`}
                  className="relative block w-full overflow-hidden text-left"
                >
                  <div
                    className={`w-full overflow-hidden ${
                      item.aspect === 'tall'
                        ? 'aspect-[9/14]'
                        : item.aspect === 'landscape'
                          ? 'aspect-[4/3]'
                          : 'aspect-[4/5]'
                    }`}
                  >
                    {item.type === 'video' ? (
                      <AutoPlayVideo
                        src={item.src}
                        poster={item.poster}
                        ariaLabel={item.alt}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <ResilientImage
                        src={item.src}
                        alt={item.alt}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  {/* Measured gradient caption scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#171410]/90 via-[#171410]/45 to-transparent"
                  />

                  <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#d6b98c]">
                        {item.sublabel}
                      </p>
                      <p className="font-serif-display mt-0.5 text-2xl font-medium leading-tight text-[#f6eedf]">
                        {item.caption}
                      </p>
                    </div>
                    {item.type === 'video' && (
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#b08d57]/60 bg-[#171410]/70 text-[#ffcf7a]">
                        <Film className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </button>
              </figure>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#b08d57]/35 pt-6 text-xs text-[#171410]/75">
            <span>Click any photograph or store film to view full screen.</span>
            <a
              href={buildWhatsAppUrl(
                'Hi Sai Mehr, I saw a piece in your store gallery and would love to ask about it.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em] text-[#171410] transition-colors hover:text-[#5b1f2a]"
            >
              <span>Ask about a piece you spotted</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* KEYBOARD-ACCESSIBLE LIGHTBOX MODAL */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#120e0b]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col border border-[#b08d57]/45 bg-[#171410] text-[#f6eedf]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#b08d57]/30 px-5 py-3.5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#d6b98c]">
                  {activeItem.sublabel} ·{' '}
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {visibleItems.length}
                  </span>
                </p>
                <p className="font-serif-display text-2xl font-medium text-[#f6eedf]">
                  {activeItem.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#b08d57]/45 text-[#f6eedf] hover:border-[#ffcf7a] hover:text-[#ffcf7a]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#0e0b09] p-4">
              {activeItem.type === 'video' ? (
                <video
                  key={activeItem.src}
                  src={activeItem.src}
                  poster={activeItem.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              ) : (
                <ResilientImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              )}

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                  )
                }
                aria-label="Previous gallery item"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#b08d57]/55 bg-[#171410]/85 text-[#f6eedf] hover:border-[#ffcf7a] hover:text-[#ffcf7a]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                }
                aria-label="Next gallery item"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-[#b08d57]/55 bg-[#171410]/85 text-[#f6eedf] hover:border-[#ffcf7a] hover:text-[#ffcf7a]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#b08d57]/30 px-5 py-3.5 text-xs">
              <p className="max-w-xl text-[#f6eedf]/78">{activeItem.alt}</p>
              <a
                href={buildWhatsAppUrl(
                  `Hi Sai Mehr, I saw "${activeItem.caption}" in your gallery and would like to enquire about it.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#f6eedf] px-4 py-2 font-semibold uppercase tracking-[0.14em] text-[#171410] hover:bg-[#ffcf7a]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Enquire about this</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* VISIT THE STORE — DARK INK SPLIT WITH REAL STOREFRONT PHOTO */}
      <section
        id="visit"
        className="relative border-t border-[#b08d57]/35 bg-[var(--surface-dark)] text-[#f6eedf] section-rhythm"
      >
        <div className="paper-grain absolute inset-0" aria-hidden="true" />
        <div className="gutter-container relative grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="reveal-item flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#d6b98c]">
                Visit the Store
              </p>
              <h2
                className="font-serif-display mt-3 font-medium text-[#f6eedf]"
                style={{ fontSize: 'clamp(38px, 5.2vw, 72px)', lineHeight: 0.96 }}
              >
                Come <span className="italic text-[#ffcf7a]">wander.</span>
              </h2>
              <p className="mt-5 max-w-[52ch] text-base leading-[1.75] text-[#f6eedf]/80">
                The next time you drive down Model Town Road, slow down and step
                up our granite stairs. Take your time with the lamps, florals,
                porcelain, and textiles in person.
              </p>

              <dl className="mt-9 space-y-6 border-t border-[#b08d57]/35 pt-7 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#d6b98c]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#d6b98c]">
                      Address
                    </dt>
                    <dd className="mt-1 text-base text-[#f6eedf]">
                      {STORE_INFO.brandFull}
                      <br />
                      {STORE_INFO.addressLine1}
                      <br />
                      {STORE_INFO.addressLine2}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#d6b98c]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#d6b98c]">
                      Hours
                    </dt>
                    <dd className="mt-1 text-base text-[#f6eedf]">
                      {STORE_INFO.hours}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#d6b98c]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#d6b98c]">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:+${STORE_INFO.phoneDigits}`}
                        className="tabular-nums text-base text-[#f6eedf] underline-offset-4 hover:text-[#ffcf7a] hover:underline"
                      >
                        {STORE_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#b08d57]/35 pt-7">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] bg-[#f6eedf] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171410] transition-colors hover:bg-[#ffcf7a]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hi Sai Mehr, I am planning to visit your Model Town, Jalandhar store.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#b08d57]/65 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f6eedf] transition-colors hover:border-[#ffcf7a] hover:text-[#ffcf7a]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Store</span>
              </a>

              <a
                href={`tel:+${STORE_INFO.phoneDigits}`}
                className="inline-flex items-center gap-2 border-b border-[#b08d57]/55 pb-1 text-xs font-medium uppercase tracking-[0.16em] text-[#d6b98c] hover:text-[#ffcf7a]"
              >
                <span>Call us</span>
              </a>
            </div>
          </div>

          {/* Right 6 columns: Framed real storefront exterior */}
          <div className="reveal-item flex flex-col lg:col-span-6">
            <figure className="flex flex-1 flex-col border border-[#b08d57]/50 bg-[#211c16] p-3">
              <div className="relative flex-1 overflow-hidden">
                <ResilientImage
                  src={ASSETS.photos.storefrontExterior}
                  alt="Exterior storefront of Sai Mehr by Deepika Oberai Sehgal Home Decor and Lifestyle in Model Town, Jalandhar with brass script signage and granite entrance steps"
                  className="h-full min-h-[360px] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pb-1 text-xs text-[#d6b98c]">
                <span>Opp. Bread Basket · Near Mata Rani Chowk</span>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 uppercase tracking-[0.16em] text-[#f6eedf] hover:text-[#ffcf7a]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* FAQ — 5 ACCESSIBLE DETAILS/SUMMARY ITEMS ON CREAM */}
      <section
        id="faq"
        className="relative border-t border-[#b08d57]/35 bg-[var(--surface-editorial-alt)] text-[#171410] section-rhythm"
      >
        <div className="paper-grain absolute inset-0" aria-hidden="true" />
        <div className="gutter-container relative grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="reveal-item lg:col-span-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#7a5d32]">
              Questions
            </p>
            <h2
              className="font-serif-display mt-2 font-medium text-[#171410]"
              style={{ fontSize: 'clamp(34px, 4.2vw, 54px)', lineHeight: 1.02 }}
            >
              Good to know <span className="italic text-[#5b1f2a]">before you visit.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#171410]/75">
              Have a specific room corner, vase dimension, or gifting timeline in
              mind? Send us a quick message on WhatsApp.
            </p>
          </div>

          <div className="reveal-item divide-y divide-[#b08d57]/40 border-y border-[#b08d57]/40 lg:col-span-8">
            {FAQS.map((item) => (
              <details key={item.question} className="editorial-faq group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 py-1 text-left">
                  <span className="font-serif-display text-2xl font-medium text-[#171410] transition-colors group-hover:text-[#5b1f2a] sm:text-[26px]">
                    {item.question}
                  </span>
                  <Plus
                    className="h-5 w-5 shrink-0 text-[#7a5d32] transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 max-w-[66ch] pb-1 text-sm leading-[1.75] text-[#171410]/80 sm:text-[15px]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL FOOTER */}
      <footer className="border-t border-[#b08d57]/50 bg-[#171410] pt-16 pb-24 text-[#f6eedf] lg:pb-14">
        <div className="gutter-container">
          <div className="grid grid-cols-1 gap-12 border-b border-[#b08d57]/30 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-lg font-medium uppercase tracking-[0.3em] text-[#f6eedf]">
                SAI MEHR
              </p>
              <p className="font-calligraphy mt-1 text-2xl leading-none text-[#d6b98c]">
                by {STORE_INFO.founder}
              </p>
              <p className="font-serif-display mt-5 text-2xl italic text-[#ffcf7a]">
                {STORE_INFO.tagline}
              </p>
              <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#f6eedf]/70">
                Curated home décor, artificial florals, table lamps, brass
                heritage, blue pottery, quilts, and thoughtful gifting in Model
                Town, Jalandhar for 24 years.
              </p>
            </div>

            <div className="lg:col-span-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#d6b98c]">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#f6eedf]/82">
                <li>
                  <a href="#collections" className="hover:text-[#ffcf7a]">
                    Collections
                  </a>
                </li>
                <li>
                  <a href="#light-studio" className="hover:text-[#ffcf7a]">
                    Light &amp; Room Studio
                  </a>
                </li>
                <li>
                  <a href="#new-arrivals" className="hover:text-[#ffcf7a]">
                    New in the Store
                  </a>
                </li>
                <li>
                  <a href="#festive" className="hover:text-[#ffcf7a]">
                    The Festive Edit
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-[#ffcf7a]">
                    Our 24-Year Story
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#ffcf7a]">
                    In the Store Gallery
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#d6b98c]">
                Model Town Store
              </p>
              <address className="mt-4 space-y-2 text-sm not-italic text-[#f6eedf]/82">
                <p>{STORE_INFO.addressLine1}</p>
                <p>{STORE_INFO.addressLine2}</p>
                <p className="text-[#d6b98c]">{STORE_INFO.hours}</p>
                <p className="pt-1">
                  <a
                    href={`tel:+${STORE_INFO.phoneDigits}`}
                    className="tabular-nums hover:text-[#ffcf7a]"
                  >
                    {STORE_INFO.phoneDisplay}
                  </a>
                </p>
              </address>

              <div className="mt-5 flex flex-wrap gap-4 text-xs uppercase tracking-[0.16em]">
                <a
                  href={buildWhatsAppUrl('Hi Sai Mehr, I have an enquiry.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ffcf7a] hover:underline"
                >
                  WhatsApp
                </a>
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d6b98c] hover:text-[#ffcf7a]"
                >
                  Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col items-start justify-between gap-4 text-xs text-[#f6eedf]/65 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {STORE_INFO.brandFull} · Home Décor &amp; Lifestyle, Jalandhar.
            </p>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 uppercase tracking-[0.18em] text-[#d6b98c] hover:text-[#ffcf7a]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
