interface MidnightSunProps {
  isDark: boolean;
}

/**
 * Synthwave / Midnight electronic sliced sunset sun in the top-right corner
 * Slices begin cleanly at the lower 2/3 of the solar disc.
 */
export function MidnightSun({ isDark }: MidnightSunProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed -top-24 -right-20 w-[430px] h-[430px] sm:w-[490px] sm:h-[490px] z-0 select-none"
    >
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="midnightSunGradLight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f5c65c" stopOpacity="0.74" />
            <stop offset="52%" stopColor="#ee864b" stopOpacity="0.64" />
            <stop offset="100%" stopColor="#e43f6f" stopOpacity="0.56" />
          </linearGradient>
          <linearGradient id="midnightSunGradDark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f7cc5c" stopOpacity="0.54" />
            <stop offset="50%" stopColor="#ec7446" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#d92b6b" stopOpacity="0.38" />
          </linearGradient>

          {/* Disc spans y=24..376 (height=352); 2/3 starts at y≈260 */}
          <mask id="sunSliceMask">
            <rect width="400" height="400" fill="white" />
            <rect x="0" y="262" width="400" height="5" fill="black" />
            <rect x="0" y="284" width="400" height="9" fill="black" />
            <rect x="0" y="311" width="400" height="13" fill="black" />
            <rect x="0" y="342" width="400" height="18" fill="black" />
          </mask>
        </defs>

        {/* Subtle Outer Electronic Ring */}
        <circle
          cx="200"
          cy="200"
          r="192"
          stroke={isDark ? 'rgba(242, 201, 76, 0.22)' : 'rgba(228, 63, 111, 0.18)'}
          strokeWidth="1"
          strokeDasharray="6 6"
        />

        {/* Sliced Sunset Disc */}
        <circle
          cx="200"
          cy="200"
          r="176"
          fill={isDark ? 'url(#midnightSunGradDark)' : 'url(#midnightSunGradLight)'}
          mask="url(#sunSliceMask)"
        />
      </svg>
    </div>
  );
}

/**
 * Stylized Industrial Archive Barcode + Blessing for the Footer
 */
export function StylizedBarcode() {
  const widths = [3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 3, 1, 2, 4, 1, 2];

  return (
    <div className="inline-flex items-center gap-3.5">
      <div
        className="inline-flex items-stretch gap-[2px] h-5 text-[var(--ink-primary)]"
        aria-hidden="true"
      >
        {widths.map((w, i) => (
          <span
            key={i}
            style={{ width: `${w}px` }}
            className="block bg-current opacity-85"
          />
        ))}
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-tech-bold text-xs tracking-[0.06em] text-[var(--ink-primary)]">
          愿你所行皆坦途，万事顺遂 ✦
        </span>
        <span className="font-mono-heavy text-[10px] tracking-[0.16em] text-[var(--ink-muted)] mt-1 uppercase">
          WISH YOU A WONDERFUL DAY
        </span>
      </div>
    </div>
  );
}

/**
 * Small diagonal tactical hatch bar decoration
 */
export function HatchAccent({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-2.5 w-16 opacity-35 ${className}`}
      style={{
        backgroundImage:
          'repeating-linear-gradient(-45deg, currentColor 0px, currentColor 2px, transparent 2px, transparent 6px)',
      }}
    />
  );
}
