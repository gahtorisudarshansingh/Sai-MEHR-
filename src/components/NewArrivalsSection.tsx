import { useState } from 'react';
import { MessageCircle, Play, Square } from 'lucide-react';
import { buildWhatsAppUrl, NEW_ARRIVALS } from '../data/storeData';
import { AutoPlayVideo, ResilientImage } from './ResilientMedia';

export function NewArrivalsSection() {
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  return (
    <section
      id="new-arrivals"
      className="relative border-t border-[#b08d57]/35 bg-[var(--surface-olive)] text-[#f6eedf] section-rhythm"
    >
      <div className="paper-grain absolute inset-0" aria-hidden="true" />
      <div className="gutter-container relative">
        <div className="reveal-item flex flex-col justify-between gap-5 border-b border-[#b08d57]/35 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#d6b98c]">
              Just In
            </p>
            <h2
              className="font-serif-display mt-2 font-medium text-[#f6eedf]"
              style={{ fontSize: 'clamp(34px, 4.8vw, 64px)', lineHeight: 0.98 }}
            >
              New in the <span className="italic text-[#ffcf7a]">store.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#f6eedf]/82 sm:text-base">
            A rotating edit of what’s catching the light this week on our Model
            Town shelves. Many pieces are one of very few.
          </p>
        </div>

        {/* 4 columns desktop, 2 columns mobile, uniform 3:4 aspect */}
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
          {NEW_ARRIVALS.map((item, idx) => {
            const isVideoActive = Boolean(item.video && playingVideoId === item.id);
            return (
              <article
                key={item.id}
                style={{ transitionDelay: `${idx * 50}ms` }}
                className="reveal-item group flex flex-col"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-[#b08d57]/40 bg-[#1a1813]">
                  {isVideoActive && item.video ? (
                    <AutoPlayVideo
                      src={item.video}
                      poster={item.image}
                      ariaLabel={`${item.name} in candlelight`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  )}

                  {item.video && (
                    <button
                      type="button"
                      onClick={() =>
                        setPlayingVideoId(isVideoActive ? null : item.id)
                      }
                      aria-label={
                        isVideoActive
                          ? `Show still photo for ${item.name}`
                          : `Play candlelight motion preview for ${item.name}`
                      }
                      className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 border border-[#b08d57]/70 bg-[#171410]/82 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#f6eedf] backdrop-blur-sm transition-colors hover:border-[#ffcf7a] hover:text-[#ffcf7a]"
                    >
                      {isVideoActive ? (
                        <>
                          <Square className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                          <span>Still</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                          <span>Candlelight</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="mt-3.5 flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-[11px] tracking-[0.12em] text-[#d6b98c]/88">
                      {item.category}
                    </p>
                    <h3 className="font-serif-display mt-1 text-xl font-medium leading-snug text-[#f6eedf] sm:text-2xl">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#f6eedf]/74 sm:text-[13px]">
                      {item.material}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#b08d57]/30 pt-3">
                    <span className="text-[11px] tracking-[0.08em] text-[#d6b98c]">
                      {item.priceLabel}
                    </span>
                    <a
                      href={buildWhatsAppUrl(
                        `Hi Sai Mehr, I'm interested in ${item.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#f6eedf] transition-colors hover:text-[#ffcf7a]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
