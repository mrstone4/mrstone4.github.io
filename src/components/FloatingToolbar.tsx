import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

interface FloatingToolbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateHome: (anchor?: string) => void;
}

const navLinks = [
  { code: '01', label: '简介', anchor: 'about-section' },
  { code: '02', label: '学历', anchor: 'education-section' },
  { code: '03', label: '动态', anchor: 'news-section' },
  { code: '04', label: '比赛', anchor: 'competitions-section' },
  { code: '05', label: '论文', anchor: 'publications-section' },
  { code: '06', label: '专利', anchor: 'patents-section' },
];

export default function FloatingToolbar({
  isDark,
  onToggleTheme,
  onNavigateHome,
}: FloatingToolbarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-[#110f19]/95 dark:bg-[#f6f2e8]/95 text-[#f6f2e8] dark:text-[#17161c] backdrop-blur-md border-b-2 border-[#f2c94c] shadow-[0_8px_28px_rgba(0,0,0,0.28)]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
          {/* Left Identity */}
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <span className="px-2 py-0.5 bg-[#f2c94c] text-[#110f19] font-tech-bold text-[11px] tracking-[0.08em]">
              Welcome
            </span>
            <span className="font-tech-bold text-sm tracking-tight">
              Homepage
            </span>
          </button>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => onNavigateHome(item.anchor)}
                className="px-2.5 py-1.5 font-tech-bold text-xs tracking-[0.08em] hover:bg-white/10 dark:hover:bg-black/10 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span className="text-[#e43f6f]">{item.code}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Right Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="px-3 py-1.5 border border-white/25 dark:border-[#17161c]/30 bg-white/10 dark:bg-black/5 hover:border-[#f2c94c] font-tech-bold text-xs tracking-[0.1em] uppercase flex items-center gap-2 transition-colors cursor-pointer"
            aria-label="切换亮暗主题"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#e87a48]" />
                <span>LIGHT // 亮色</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#f2c94c]" />
                <span>DARK // 暗色</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
