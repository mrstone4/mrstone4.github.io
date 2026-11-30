import { ArrowLeft, Award, BookOpen, FileBadge2, Newspaper } from 'lucide-react';
import {
  competitions,
  newsList,
  patents,
  publications,
  type DetailSectionKey,
} from '@/data/profile';
import { HatchAccent } from './Decorations';
import {
  CompetitionRows,
  NewsRows,
  PatentRows,
  PublicationRows,
} from './SectionCards';

interface DetailViewProps {
  section: DetailSectionKey;
  onBack: () => void;
  onSwitchSection: (section: DetailSectionKey) => void;
}

const sectionMeta: Record<
  DetailSectionKey,
  {
    code: string;
    badge: string;
    title: string;
    subtitle: string;
    headerText: string;
    accent: string;
    icon: typeof Newspaper;
  }
> = {
  news: {
    code: 'LOG // ALL',
    badge: 'NEWS',
    title: '全部新闻动态',
    subtitle: 'Full News Timeline',
    headerText: 'NEWS // COMPLETE RECORD',
    accent: '#1fa39c',
    icon: Newspaper,
  },
  competitions: {
    code: 'AWARD // ALL',
    badge: 'COMPETITIONS',
    title: '全部比赛与荣誉',
    subtitle: 'All Competitions & Awards',
    headerText: 'COMPETITIONS // COMPLETE RECORD',
    accent: '#e87a48',
    icon: Award,
  },
  publications: {
    code: 'PAPER // ALL',
    badge: 'PUBLICATIONS',
    title: '全部论文成果',
    subtitle: 'Complete Publications List',
    headerText: 'PUBLICATIONS // GOOGLE SCHOLAR',
    accent: '#e43f6f',
    icon: BookOpen,
  },
  patents: {
    code: 'IP // ALL',
    badge: 'PATENTS',
    title: '全部专利与授权',
    subtitle: 'All Patents & Filings',
    headerText: 'PATENTS // COMPLETE RECORD',
    accent: '#1fa39c',
    icon: FileBadge2,
  },
};

const tabs: { key: DetailSectionKey; label: string }[] = [
  { key: 'news', label: '动态' },
  { key: 'competitions', label: '比赛' },
  { key: 'publications', label: '论文' },
  { key: 'patents', label: '专利' },
];

export default function DetailView({
  section,
  onBack,
  onSwitchSection,
}: DetailViewProps) {
  const meta = sectionMeta[section];
  const Icon = meta.icon;

  return (
    <main className="mt-5 flex-1 space-y-5">
      {/* Top Action Bar: Back to Homepage + Quick Section Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="group px-4 py-2 bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] hover:bg-[#e43f6f] hover:text-white font-tech-bold text-xs tracking-[0.12em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          <span>BACK // 返回主页</span>
        </button>

        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => {
            const active = tab.key === section;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSwitchSection(tab.key)}
                className={`px-3 py-1.5 border font-tech-bold text-xs tracking-[0.1em] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] border-[var(--panel-header-bg)]'
                    : 'border-[var(--frame-line)] text-[var(--ink-muted)] hover:border-[var(--frame-strong)] hover:text-[var(--ink-primary)] bg-[var(--panel-surface)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Full-Width Archive Sheet */}
      <section className="border border-[var(--frame-strong)] bg-[var(--panel-surface)] backdrop-blur-sm flex flex-col">
        <div className="bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] px-4 sm:px-6 py-3 flex items-center justify-between font-tech-bold text-xs tracking-[0.14em] uppercase">
          <span className="flex items-center gap-2">
            <Icon className="w-3.5 h-3.5" style={{ color: meta.accent }} />
            {meta.headerText}
          </span>
          <span className="opacity-70">FULL LIST</span>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-[var(--frame-line)]">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="px-2.5 py-0.5 text-white font-tech-bold text-[11px] tracking-[0.12em]"
                style={{ backgroundColor: meta.accent }}
              >
                {meta.code}
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                {meta.title}
              </h2>
              <span
                className="font-editorial-italic text-xl"
                style={{ color: meta.accent }}
              >
                {meta.subtitle}
              </span>
            </div>
            <HatchAccent className="hidden sm:block text-[var(--ink-primary)]" />
          </div>

          {section === 'news' && <NewsRows items={newsList} />}
          {section === 'competitions' && <CompetitionRows items={competitions} />}
          {section === 'publications' && <PublicationRows items={publications} />}
          {section === 'patents' && <PatentRows items={patents} />}
        </div>
      </section>
    </main>
  );
}
