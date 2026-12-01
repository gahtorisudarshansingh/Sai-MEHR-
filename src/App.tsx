import { useEffect, useState } from 'react';
import { MapPin, MessageCircle, Moon, Sun } from 'lucide-react';
import { CollectionsSection } from './components/CollectionsSection';
import { FestiveAndStorySection } from './components/FestiveAndStorySection';
import { GalleryAndVisitSection } from './components/GalleryAndVisitSection';
import { HeroSection } from './components/HeroSection';
import { LightStudioSection } from './components/LightStudioSection';
import { Navbar } from './components/Navbar';
import { NewArrivalsSection } from './components/NewArrivalsSection';
import { buildWhatsAppUrl, STORE_INFO } from './data/storeData';

const TRACKED_SECTIONS = [
  'hero',
  'collections',
  'light-studio',
  'new-arrivals',
  'festive',
  'story',
  'services',
  'gallery',
  'visit',
];

export default function App() {
  const [themeMode, setThemeMode] = useState<'night' | 'day'>('night');
  const [heroLit, setHeroLit] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  // Sync data-theme attribute on <html> (in-memory state only)
  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
  }, [themeMode]);

  // Scroll listener for header transition, mobile sticky bar, and brass scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setPastHero(y > window.innerHeight * 0.72);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? y / maxScroll : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section in nav
  useEffect(() => {
    const elements = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Scroll reveal observer for .reveal-item elements
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal-item'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const mobileWhatsAppUrl = buildWhatsAppUrl(
    'Hi Sai Mehr, I would like to enquire about your home décor & gifting pieces.'
  );

  return (
    <div className="min-h-screen bg-[var(--surface-page)]">
      <Navbar
        activeSection={activeSection}
        scrolled={scrolled}
        scrollProgress={scrollProgress}
      />

      <main id="main-content">
        <HeroSection
          heroLit={heroLit}
          onToggleLit={() => setHeroLit((prev) => !prev)}
        />
        <CollectionsSection />
        <LightStudioSection />
        <NewArrivalsSection />
        <FestiveAndStorySection />
        <GalleryAndVisitSection />
      </main>

      {/* Global Bottom-Left Day/Night Atmosphere Switch (Desktop & Tablet) */}
      <button
        type="button"
        onClick={() =>
          setThemeMode((prev) => (prev === 'night' ? 'day' : 'night'))
        }
        aria-label={
          themeMode === 'night'
            ? 'Switch page atmosphere to sunlit day mood'
            : 'Switch page atmosphere to candlelit night mood'
        }
        className="fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-[2px] border border-[#b08d57]/60 bg-[#171410]/90 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#f6eedf] shadow-lg backdrop-blur-md transition-colors hover:border-[#ffcf7a] hover:text-[#ffcf7a] lg:inline-flex"
      >
        {themeMode === 'night' ? (
          <>
            <Sun className="h-3.5 w-3.5 text-[#ffcf7a]" aria-hidden="true" />
            <span>Daylight</span>
          </>
        ) : (
          <>
            <Moon className="h-3.5 w-3.5 text-[#d6b98c]" aria-hidden="true" />
            <span>Candlelit</span>
          </>
        )}
      </button>

      {/* Mobile-Only Sticky Action Bar (appears only after Hero, <= 52px tall) */}
      <div
        aria-label="Quick mobile actions"
        className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#b08d57]/45 bg-[#171410]/95 backdrop-blur-md transition-transform duration-300 lg:hidden ${
          pastHero ? 'translate-y-0' : 'translate-y-full pointer-events-none'
        }`}
      >
        <a
          href={mobileWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[50px] items-center justify-center gap-2 bg-[#f6eedf] text-xs font-semibold uppercase tracking-[0.14em] text-[#171410]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp Us</span>
        </a>
        <a
          href={STORE_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[50px] items-center justify-center gap-2 border-l border-[#b08d57]/40 text-xs font-semibold uppercase tracking-[0.14em] text-[#f6eedf]"
        >
          <MapPin className="h-4 w-4 text-[#ffcf7a]" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
