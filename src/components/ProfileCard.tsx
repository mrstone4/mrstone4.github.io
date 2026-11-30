import {
  ArrowUpRight,
  Github,
  GraduationCap,
  Mail,
  MapPin,
} from 'lucide-react';
import { profile } from '@/data/profile';

const linkCardStyles = [
  {
    code: '01',
    tag: 'SCHOLAR',
    subtitle: 'CITATIONS & PAPERS',
    accentBg: '#e43f6f',
    accentText: '#e43f6f',
  },
  {
    code: '02',
    tag: 'GITHUB',
    subtitle: 'OPEN SOURCE & CODE',
    accentBg: '#1fa39c',
    accentText: '#1fa39c',
  },
  {
    code: '03',
    tag: 'MAIL',
    subtitle: 'DIRECT CONTACT',
    accentBg: '#e87a48',
    accentText: '#e87a48',
  },
];

export default function ProfileCard() {
  return (
    <div className="space-y-3.5">
      {/* Main Contrast Avatar Card */}
      <aside className="profile-card-gradient-dark dark:profile-card-gradient-light text-[#f6f2e8] dark:text-[#17161c] border border-[#17161c] dark:border-[#f6f2e8]/60 shadow-[0_12px_32px_rgba(23,22,28,0.14)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] flex flex-col justify-between overflow-hidden relative">
        {/* Top Sunset Accent Banner */}
        <div className="bg-header-sunset px-4 py-2 flex items-center justify-between text-[#17161c] relative z-20">
          <span className="font-tech-bold text-xs tracking-[0.12em] uppercase">
            // RESEARCHER
          </span>
          <span className="px-2 py-0.5 bg-[#17161c] text-[#f2c94c] font-tech-bold text-[11px] tracking-[0.04em]">
            (｡•̀ᴗ-)✧
          </span>
        </div>

        {/* Circular Halftone Dots restricted to top-right orb region */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 corner-dots-light dark:corner-dots-dark z-0"
        />

        {/* Oversized Subtle Kaomoji Watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-tech-bold text-[52px] leading-none text-white/[0.07] dark:text-[#17161c]/[0.07] absolute right-3 bottom-4 z-0 tracking-tight"
        >
          (=・ω・=)
        </span>

        {/* Main Identity Body */}
        <div className="p-5 space-y-4 relative z-10">
          <div className="flex items-start gap-4">
            {/* Square Framed Avatar */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex-shrink-0 border-2 border-white/35 dark:border-[#17161c]/80 bg-[#12101a] overflow-hidden shadow-md">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute left-0 bottom-0 px-2 py-0.5 bg-[#e43f6f] text-white font-tech-bold text-[10px] tracking-[0.1em] uppercase">
                UNDERGRAD
              </span>
            </div>

            {/* Name & Affiliation */}
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="font-tech-bold text-[11px] tracking-[0.14em] text-[#f2c94c] dark:text-[#c94a1f] uppercase">
                {profile.nameEn}
              </div>
              <h2 className="text-3xl font-black tracking-tight text-white dark:text-[#17161c] mt-0.5">
                {profile.name}
              </h2>

              <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-white/10 dark:bg-[#17161c]/10 border border-white/20 dark:border-[#17161c]/25 font-tech-bold text-xs">
                <span className="w-2 h-2 rounded-full bg-[#2cb5b0]" />
                <span>{profile.role}</span>
              </div>

              <div className="mt-2.5 text-xs font-medium text-white/85 dark:text-[#17161c]/80">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#f2c94c] dark:text-[#e43f6f] flex-shrink-0" />
                  <span className="truncate font-semibold">
                    {profile.affiliation}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Research Interests Tags */}
          <div className="pt-1">
            <div className="flex items-center justify-between mb-2">
              <span className="font-tech-bold text-[11px] tracking-[0.14em] text-white/55 dark:text-[#17161c]/55 uppercase">
                RESEARCH INTERESTS
              </span>
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="w-1.5 h-1.5 bg-[#1fa39c]" />
                <span className="w-1.5 h-1.5 bg-[#f2c94c]" />
                <span className="w-1.5 h-1.5 bg-[#e43f6f]" />
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {profile.interests.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 font-tech-bold text-[11px] tracking-[0.04em] bg-white/[0.08] dark:bg-[#17161c]/[0.08] border border-white/20 dark:border-[#17161c]/25 text-white/95 dark:text-[#17161c]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Spectrum Bar */}
          <div className="pt-1">
            <div className="h-[6px] w-full bg-spectrum" />
          </div>
        </div>
      </aside>

      {/* Fig.4 Bottom-Left Style Individual Single-Column Link Cards */}
      <div className="space-y-3">
        {profile.links.map((item, idx) => {
          const style = linkCardStyles[idx % linkCardStyles.length];
          const Icon =
            item.key === 'scholar'
              ? GraduationCap
              : item.key === 'github'
                ? Github
                : Mail;

          return (
            <a
              key={item.key}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="group flex items-stretch border border-[#17161c] dark:border-white/25 bg-white/80 dark:bg-[#181524]/90 hover:-translate-y-0.5 transition-all duration-200 shadow-[0_4px_14px_rgba(23,22,28,0.06)] overflow-hidden"
            >
              {/* Left Solid Color Block */}
              <div
                className="w-16 flex-shrink-0 flex flex-col items-center justify-center text-white py-3 px-2"
                style={{ backgroundColor: style.accentBg }}
              >
                <span className="font-tech-bold text-[10px] tracking-[0.14em] opacity-90">
                  LINK
                </span>
                <span className="font-tech-bold text-2xl leading-none mt-0.5">
                  {style.code}
                </span>
              </div>

              {/* Right Content */}
              <div className="flex-1 min-w-0 px-4 py-3 flex flex-col justify-between gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div
                      className="font-tech-bold text-[11px] tracking-[0.12em] uppercase"
                      style={{ color: style.accentText }}
                    >
                      {style.tag} // {style.subtitle}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Icon className="w-4 h-4 flex-shrink-0 text-[#17161c] dark:text-[#f6f2e8]" />
                      <span className="font-tech-bold text-sm sm:text-base text-[#17161c] dark:text-white truncate">
                        {item.label}
                      </span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 bg-[#17161c] dark:bg-[#f6f2e8] text-[#f6f2e8] dark:text-[#17161c] font-tech-bold text-[10px] tracking-[0.08em] flex items-center gap-0.5 flex-shrink-0">
                    OPEN
                    <ArrowUpRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Bottom Color Accent Bar */}
                <div
                  className="h-[4px] w-full opacity-90 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: style.accentBg }}
                />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
