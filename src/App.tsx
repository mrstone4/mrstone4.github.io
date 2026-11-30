import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { MidnightSun, StylizedBarcode } from './components/Decorations';
import DetailView from './components/DetailView';
import FloatingToolbar from './components/FloatingToolbar';
import ProfileCard from './components/ProfileCard';
import RightPanels from './components/RightPanels';
import type { DetailSectionKey } from './data/profile';

const validDetails: DetailSectionKey[] = [
  'news',
  'competitions',
  'publications',
  'patents',
];

function parseDetailFromHash(): DetailSectionKey | null {
  const match = window.location.hash.match(/^#\/detail\/(news|competitions|publications|patents)$/);
  if (match && validDetails.includes(match[1] as DetailSectionKey)) {
    return match[1] as DetailSectionKey;
  }
  return null;
}

function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeDetail, setActiveDetail] = useState<DetailSectionKey | null>(
    parseDetailFromHash
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveDetail(parseDetailFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const openDetail = (section: DetailSectionKey) => {
    setActiveDetail(section);
    window.location.hash = `#/detail/${section}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (anchor?: string) => {
    const wasDetail = activeDetail !== null;
    setActiveDetail(null);
    if (window.location.hash.startsWith('#/detail/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    if (anchor) {
      setTimeout(
        () => {
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        },
        wasDetail ? 60 : 0
      );
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div
      id="profile-top"
      className="min-h-screen w-full bg-paper-texture text-[var(--ink-primary)] relative overflow-x-clip px-3 py-3 sm:px-5 sm:py-4 lg:px-7 lg:py-5 flex flex-col"
    >
      {/* Scroll-triggered Floating Top Toolbar */}
      <FloatingToolbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onNavigateHome={navigateHome}
      />

      {/* Midnight / Synthwave Sliced Electronic Sunset Sun + Corner Halftone Dots */}
      <MidnightSun isDark={isDark} />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 w-[520px] h-[420px] page-corner-dots z-0"
      />

      {/* Main Container with Intersecting Crosshair Architectural Borders */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto flex-1 flex flex-col px-3.5 py-4 sm:px-6 sm:py-5">
        {/* Horizontal Extended Frame Lines (extending past vertical lines to form '+' intersections) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 -left-3 -right-3 h-[1.5px] bg-[var(--frame-line)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-3 -right-3 h-[1.5px] bg-[var(--frame-line)]"
        />
        {/* Vertical Extended Frame Lines */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 -top-3 -bottom-3 w-[1.5px] bg-[var(--frame-line)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 -top-3 -bottom-3 w-[1.5px] bg-[var(--frame-line)]"
        />

        {/* Stylized Corner Coordinates */}
        <span
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute -top-2.5 left-2 px-1 bg-[var(--paper-bg)] font-mono-heavy text-[9px] tracking-[0.2em] text-[var(--ink-muted)]"
        >
          28.11°N / 113.00°E
        </span>

        {/* Top Editorial Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b-2 border-[var(--frame-strong)]">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span className="px-2.5 py-0.5 bg-[#e43f6f] text-white font-tech-bold text-[11px] tracking-[0.14em] uppercase">
                PROFILE
              </span>
              <span className="font-tech-bold text-xs tracking-[0.16em] text-[var(--ink-muted)] uppercase">
                PERSONAL HOMEPAGE
              </span>
            </div>
            <div className="flex flex-wrap items-baseline gap-3.5">
              <button
                type="button"
                onClick={() => navigateHome()}
                className="text-3xl sm:text-4xl font-black tracking-tight text-left cursor-pointer hover:opacity-85 transition-opacity"
              >
                个人主页
              </button>
              <span className="font-editorial-italic text-2xl sm:text-3xl text-[#e43f6f] dark:text-[#f2c94c]">
                Academic Portfolio
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={toggleTheme}
              className="px-3 py-1.5 border border-[var(--frame-strong)] bg-[var(--panel-surface)] hover:border-[#e43f6f] font-tech-bold text-[11px] tracking-[0.1em] uppercase flex items-center gap-1.5 transition-colors cursor-pointer"
              title="切换亮色 / 暗色主题"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#f2c94c]" />
                  <span>LIGHT</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#17161c]" />
                  <span>DARK</span>
                </>
              )}
            </button>
            <span className="px-2.5 py-1.5 bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] font-tech-bold text-[11px] tracking-[0.1em]">
              EDITION 01
            </span>
          </div>
        </header>

        {/* Main Content: Either Full-List Detail Page or Standard 2-Column Homepage */}
        {activeDetail ? (
          <DetailView
            section={activeDetail}
            onBack={() => navigateHome()}
            onSwitchSection={openDetail}
          />
        ) : (
          <main className="mt-5 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Sticky Contrast Avatar Card + 3 Individual Link Cards */}
            <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-16">
              <ProfileCard />
            </div>

            {/* Right Column: 6 Independent Stacked Sections */}
            <div className="lg:col-span-7 xl:col-span-8">
              <RightPanels onOpenDetail={openDetail} />
            </div>
          </main>
        )}

        {/* Bottom Editorial Footer with Stylized Barcode */}
        <footer className="mt-8 pt-4 border-t-2 border-[var(--frame-strong)] flex flex-wrap items-center justify-between gap-4 font-tech-bold text-xs">
          <StylizedBarcode />

          <div className="flex items-center gap-3">
            <span
              className="hidden sm:inline-flex items-center gap-1"
              aria-hidden="true"
            >
              <span className="w-2 h-2 bg-[#1fa39c]" />
              <span className="w-2 h-2 bg-[#f2c94c]" />
              <span className="w-2 h-2 bg-[#e87a48]" />
              <span className="w-2 h-2 bg-[#e43f6f]" />
            </span>
            <span className="text-[var(--ink-muted)]">
              © {new Date().getFullYear()}
            </span>
            <span className="px-2.5 py-0.5 bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] tracking-[0.1em]">
              {activeDetail ? 'DETAIL VIEW' : 'PAGE 01 / 01'}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
