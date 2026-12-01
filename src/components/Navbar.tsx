import { useEffect, useRef, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, STORE_INFO } from '../data/storeData';

interface NavbarProps {
  activeSection: string;
  scrolled: boolean;
  scrollProgress: number;
}

const NAV_LINKS = [
  { href: '#collections', label: 'Collections' },
  { href: '#light-studio', label: 'Light & Room' },
  { href: '#festive', label: 'Festive' },
  { href: '#story', label: 'Our Story' },
  { href: '#visit', label: 'Visit' },
];

export function Navbar({ activeSection, scrolled, scrollProgress }: NavbarProps) {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem('saimehr-banner-dismissed') === '1') {
        setBannerDismissed(true);
      }
    } catch {
      // Storage unavailable in restricted sandbox; ignore silently
    }
  }, []);

  const dismissBanner = () => {
    setBannerDismissed(true);
    try {
      window.sessionStorage.setItem('saimehr-banner-dismissed', '1');
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const whatsappHref = buildWhatsAppUrl(
    'Hi Sai Mehr, I would love to enquire about your curated home décor & gifting collections.'
  );

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#f6eedf] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#171410]"
      >
        Skip to content
      </a>

      {/* Slim, non-sticky dismissible announcement strip */}
      {!bannerDismissed && (
        <div className="relative z-40 border-b border-[#b08d57]/30 bg-[#171410] px-4 py-2 text-[#f6eedf]">
          <div className="gutter-container flex items-center justify-center gap-3 text-center">
            <a
              href="#visit"
              className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#f6eedf]/90 transition-colors hover:text-[#d6b98c]"
            >
              Jalandhar · Model Town · Curated home décor &amp; gifting · Open 11 AM – 8 PM
            </a>
            <button
              type="button"
              onClick={dismissBanner}
              aria-label="Dismiss store hours announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#f6eedf]/70 transition-colors hover:text-[#f6eedf]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Strict 3-Zone Sticky Header */}
      <header
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#b08d57]/40 bg-[#f6eedf]/95 text-[#171410] backdrop-blur-md'
            : 'border-b border-transparent bg-[#171410]/45 text-[#f6eedf] backdrop-blur-sm'
        }`}
      >
        <div className="gutter-container flex h-[68px] items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark + calligraphy founder signature */}
          <a
            href="#hero"
            className="group flex shrink-0 flex-col leading-none transition-opacity hover:opacity-85"
          >
            <span className="whitespace-nowrap text-sm font-medium uppercase tracking-[0.28em] sm:text-[15px]">
              SAI MEHR
            </span>
            <span
              className={`font-calligraphy mt-0.5 whitespace-nowrap text-[17px] leading-none tracking-[0.02em] transition-colors sm:text-[19px] ${
                scrolled ? 'text-[#7a5d32]' : 'text-[#d6b98c]'
              }`}
            >
              by Deepika Oberai Sehgal
            </span>
          </a>

          {/* Zone 2: 5 clean text nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-[#171410]'
                        : 'text-[#171410]/70 hover:text-[#171410]'
                      : isActive
                        ? 'text-[#ffcf7a]'
                        : 'text-[#f6eedf]/82 hover:text-[#f6eedf]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-[1px] bg-[#b08d57] transition-all duration-200 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile menu button */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[2px] border px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                scrolled
                  ? 'border-[#171410] bg-[#171410] text-[#f6eedf] hover:bg-[#3f4a2f] hover:border-[#3f4a2f]'
                  : 'border-[#d6b98c]/70 bg-[#f6eedf] text-[#171410] hover:bg-[#d6b98c]'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#b08d57]/45 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Thin brass scroll progress hairline */}
        <div
          aria-hidden="true"
          className="h-[1.5px] w-full bg-transparent"
        >
          <div
            className="h-full bg-[#b08d57] transition-transform duration-100 ease-out origin-left"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
          />
        </div>
      </header>

      {/* Accessible Full-Screen Ink Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#171410] px-6 py-6 text-[#f6eedf]"
        >
          <div className="flex items-center justify-between border-b border-[#b08d57]/35 pb-5">
            <div className="flex flex-col leading-none">
              <span className="text-sm font-medium uppercase tracking-[0.28em]">
                SAI MEHR
              </span>
              <span className="font-calligraphy mt-0.5 text-lg text-[#d6b98c]">
                by Deepika Oberai Sehgal
              </span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#b08d57]/45 text-[#f6eedf]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-5 py-8">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline gap-4 border-b border-[#b08d57]/20 pb-4"
              >
                <span className="tabular-nums text-xs tracking-[0.2em] text-[#b08d57]">
                  0{idx + 1}
                </span>
                <span className="font-serif-display text-4xl font-medium text-[#f6eedf] transition-colors group-hover:text-[#d6b98c]">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="border-t border-[#b08d57]/35 pt-5 text-sm text-[#f6eedf]/80">
            <p className="font-medium text-[#d6b98c]">{STORE_INFO.brandFull}</p>
            <p className="mt-1">
              {STORE_INFO.addressLine1}, {STORE_INFO.addressLine2}
            </p>
            <p className="mt-1">{STORE_INFO.hours}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#f6eedf] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#171410]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp {STORE_INFO.phoneDisplay}</span>
              </a>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-[#b08d57]/60 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#f6eedf]"
              >
                Directions
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
