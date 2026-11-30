import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import type {
  CompetitionItem,
  NewsItem,
  PatentItem,
  PublicationItem,
} from '@/data/profile';

export const newsTagColors: Record<string, string> = {
  PAPER: '#e43f6f',
  PATENT: '#1fa39c',
  AWARD: '#d49b12',
  UPDATE: '#e87a48',
};

export const levelBadgeStyles: Record<
  string,
  { bg: string; text: string; label: string }
> = {
  NATIONAL: { bg: '#e43f6f', text: '#ffffff', label: 'NATIONAL' },
  PROVINCIAL: { bg: '#1fa39c', text: '#ffffff', label: 'PROVINCIAL' },
  SCHOOL: { bg: '#f2c94c', text: '#17161c', label: 'CAMPUS' },
};

// Distinct per-paper accent palette (Venue badge + matching author underline)
export const paperAccentPalette = [
  '#1fa39c', // Teal
  '#e43f6f', // Rose
  '#e87a48', // Coral Orange
  '#5b6ee1', // Indigo
  '#d49b12', // Amber Gold
  '#9b59b6', // Violet
];

export function NewsRows({ items }: { items: NewsItem[] }) {
  return (
    <div className="divide-y divide-[var(--frame-line)] border-t border-b border-[var(--frame-line)]">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 hover:bg-[var(--ink-primary)]/[0.03] px-2 -mx-2 transition-colors"
        >
          <div className="flex items-center gap-2 flex-shrink-0 sm:w-36">
            <span className="font-tech-bold text-xs text-[var(--ink-muted)] w-16">
              {item.date}
            </span>
            <span
              className="px-1.5 py-0.5 font-tech-bold text-[10px] tracking-[0.1em] text-white"
              style={{
                backgroundColor: newsTagColors[item.category] || '#e43f6f',
              }}
            >
              {item.category}
            </span>
          </div>
          <p className="text-xs sm:text-sm font-medium text-[var(--ink-primary)]/90 leading-relaxed flex-1">
            {item.highlight && (
              <span
                className="font-tech-bold mr-1.5"
                style={{
                  color: newsTagColors[item.category] || '#e43f6f',
                }}
              >
                [{item.highlight}]
              </span>
            )}
            {item.content}
          </p>
        </div>
      ))}
    </div>
  );
}

export function CompetitionRows({ items }: { items: CompetitionItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((comp, idx) => {
        const badge = levelBadgeStyles[comp.level] || levelBadgeStyles.NATIONAL;
        return (
          <div
            key={idx}
            className="border border-[var(--frame-line)] bg-[var(--paper-bg)]/55 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[var(--frame-strong)] transition-colors"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="font-tech-bold text-lg text-[var(--ink-primary)] leading-none pt-0.5 flex-shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span
                    className="px-2 py-0.5 font-tech-bold text-[10px] tracking-[0.1em]"
                    style={{ backgroundColor: badge.bg, color: badge.text }}
                  >
                    {badge.label}
                  </span>
                  <span className="font-tech-bold text-xs text-[var(--ink-muted)]">
                    {comp.year}
                  </span>
                  {comp.track && (
                    <span className="text-xs font-bold text-[var(--ink-muted)]">
                      · {comp.track}
                    </span>
                  )}
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold text-[var(--ink-primary)] leading-snug">
                  {comp.title}
                </h3>
              </div>
            </div>

            <div className="sm:text-right flex-shrink-0 pl-8 sm:pl-0">
              <span className="inline-block px-2.5 py-1 bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] font-tech-bold text-xs tracking-[0.06em]">
                {comp.award}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function PublicationRows({ items }: { items: PublicationItem[] }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyBib = (id: string, bibtex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(bibtex).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
  };

  return (
    <div className="space-y-4">
      {items.map((pub, idx) => {
        const accent = paperAccentPalette[idx % paperAccentPalette.length];
        return (
          <article
            key={pub.id}
            className="border border-[var(--frame-line)] hover:border-[var(--frame-strong)] bg-[var(--paper-bg)]/60 transition-all overflow-hidden"
          >
            <div className="p-4 sm:p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-tech-bold text-sm text-[var(--ink-muted)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="px-2 py-0.5 font-tech-bold text-[11px] tracking-[0.08em] text-white"
                      style={{ backgroundColor: accent }}
                    >
                      {pub.venueShort}
                    </span>
                    <span className="font-tech-bold text-xs text-[var(--ink-muted)]">
                      {pub.date}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {pub.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 border border-[var(--frame-line)] font-tech-bold text-[10px] text-[var(--ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink-primary)] leading-snug">
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-80 transition-opacity"
                  >
                    {pub.title}
                  </a>
                </h3>

                <p className="mt-2 text-xs text-[var(--ink-muted)] leading-relaxed">
                  {pub.authors.map((author, i) => {
                    const isMe = author === 'Shengyi Xu' || author === 'S Xu';
                    return (
                      <span key={i}>
                        {isMe ? (
                          <strong
                            className="text-[var(--ink-primary)] font-extrabold underline decoration-2 underline-offset-4"
                            style={{ textDecorationColor: accent }}
                          >
                            {author}
                          </strong>
                        ) : (
                          author
                        )}
                        {i < pub.authors.length - 1 ? ', ' : ''}
                      </span>
                    );
                  })}
                </p>

                <p className="mt-1.5 text-xs font-medium text-[var(--ink-muted)]/85">
                  {pub.venueFull}
                </p>
              </div>

              {/* Action Row */}
              <div className="pt-3 border-t border-[var(--frame-line)] flex flex-wrap items-center justify-between gap-2">
                <div
                  className="h-[3px] w-20 hidden sm:block"
                  style={{ backgroundColor: accent }}
                />
                <div className="flex items-center gap-2 ml-auto">
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] hover:opacity-85 font-tech-bold text-[11px] tracking-[0.08em] inline-flex items-center gap-1 transition-opacity"
                  >
                    PAPER
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyBib(pub.id, pub.bibtex)}
                    className="px-3 py-1 border border-[var(--frame-strong)] hover:border-[#e43f6f] font-tech-bold text-[11px] tracking-[0.08em] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedId === pub.id ? (
                      <>
                        <Check className="w-3 h-3 text-[#1fa39c]" />
                        <span className="text-[#1fa39c]">COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>BIBTEX</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function PatentRows({ items }: { items: PatentItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((patent, idx) => (
        <div
          key={patent.number}
          className="border border-[var(--frame-line)] hover:border-[var(--frame-strong)] bg-[var(--paper-bg)]/60 flex items-stretch overflow-hidden transition-colors"
        >
          <div className="w-1.5 bg-[#1fa39c] flex-shrink-0" />
          <div className="p-4 sm:p-5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-2">
                <span className="font-tech-bold text-xs text-[var(--ink-muted)]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="px-2 py-0.5 bg-[#17161c] dark:bg-[#f6f2e8] text-[#f6f2e8] dark:text-[#17161c] font-tech-bold text-[11px] tracking-[0.08em]">
                  {patent.number}
                </span>
              </div>
              <span className="font-tech-bold text-xs text-[var(--ink-muted)]">
                {patent.date}
              </span>
            </div>

            <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink-primary)] leading-snug">
              {patent.title}
            </h3>

            <p className="mt-2 text-xs text-[var(--ink-muted)]">
              发明人：
              {patent.authors.map((author, i) => (
                <span key={i}>
                  {author === '徐晟壹' ? (
                    <strong className="text-[var(--ink-primary)] font-extrabold underline decoration-[#1fa39c] decoration-2 underline-offset-4">
                      {author}
                    </strong>
                  ) : (
                    author
                  )}
                  {i < patent.authors.length - 1 ? '、' : ''}
                </span>
              ))}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
