import {
  Award,
  BookOpen,
  FileBadge2,
  GraduationCap,
  Newspaper,
  Plus,
  Sparkles,
} from 'lucide-react';
import {
  competitions,
  education,
  newsList,
  patents,
  profile,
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

interface RightPanelsProps {
  onOpenDetail: (section: DetailSectionKey) => void;
}

function MoreButton({ onClick }: { onClick: () => void }) {
  return (
    <div className="mt-4 flex justify-end">
      <button
        type="button"
        onClick={onClick}
        className="group px-3.5 py-1.5 border border-[var(--frame-strong)] bg-[var(--paper-bg)] hover:bg-[var(--panel-header-bg)] hover:text-[var(--panel-header-fg)] font-tech-bold text-xs tracking-[0.14em] uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer"
      >
        <span>MORE</span>
        <Plus className="w-3.5 h-3.5 transition-transform group-hover:rotate-90" />
      </button>
    </div>
  );
}

export default function RightPanels({ onOpenDetail }: RightPanelsProps) {
  return (
    <div className="space-y-5">
      {/* ============================================================
          SECTION 01: 个人简介 (ABOUT / BIO)
         ============================================================ */}
      <section
        id="about-section"
        className="border border-[var(--frame-strong)] bg-[var(--panel-surface)] backdrop-blur-sm flex flex-col scroll-mt-16"
      >
        <div className="bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] px-4 sm:px-5 py-2.5 flex items-center justify-between font-tech-bold text-xs tracking-[0.14em] uppercase">
          <span className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#f2c94c] dark:text-[#e43f6f]" />
            ABOUT // PROFILE BRIEF
          </span>
          <span className="opacity-70">SECTION 01</span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2 py-0.5 bg-[#f2c94c] text-[#17161c] font-tech-bold text-[11px] tracking-[0.12em]">
                BIO // 01
              </span>
              <h2 className="text-lg sm:text-xl font-black tracking-tight">
                个人简介
              </h2>
              <span className="font-editorial-italic text-lg text-[#d49b12] dark:text-[#f2c94c]">
                Research Statement
              </span>
            </div>
            <HatchAccent className="hidden sm:block text-[var(--ink-primary)]" />
          </div>

          <div className="border-l-[3px] border-[#f2c94c] pl-4 py-1">
            <p className="text-sm sm:text-[15px] leading-relaxed font-medium text-[var(--ink-primary)]/90">
              {profile.bio}
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 02: 学历与经历 (EDUCATION & BACKGROUND)
         ============================================================ */}
      <section
        id="education-section"
        className="border border-[var(--frame-strong)] bg-[var(--panel-surface)] backdrop-blur-sm flex flex-col scroll-mt-16"
      >
        <div className="bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] px-4 sm:px-5 py-2.5 flex items-center justify-between font-tech-bold text-xs tracking-[0.14em] uppercase">
          <span className="flex items-center gap-2">
            <GraduationCap className="w-3.5 h-3.5 text-[#5b6ee1]" />
            BACKGROUND // EDUCATION
          </span>
          <span className="opacity-70">SECTION 02</span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2 py-0.5 bg-[#5b6ee1] text-white font-tech-bold text-[11px] tracking-[0.12em]">
                EDU // 02
              </span>
              <h2 className="text-lg sm:text-xl font-black tracking-tight">
                学历与经历
              </h2>
              <span className="font-editorial-italic text-lg text-[#5b6ee1]">
                Education &amp; Path
              </span>
            </div>
            <HatchAccent className="hidden sm:block text-[var(--ink-primary)]" />
          </div>

          <div className="space-y-3">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="border border-[var(--frame-line)] hover:border-[var(--frame-strong)] bg-[var(--paper-bg)]/60 flex items-stretch overflow-hidden transition-colors"
              >
                <div
                  className="w-1.5 flex-shrink-0"
                  style={{ backgroundColor: edu.accent }}
                />
                <div className="p-4 flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className="px-2 py-0.5 font-tech-bold text-[10px] tracking-[0.1em] text-white"
                        style={{ backgroundColor: edu.accent }}
                      >
                        {edu.tag}
                      </span>
                      <span className="font-tech-bold text-xs text-[var(--ink-muted)]">
                        {edu.period}
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink-primary)]">
                      {edu.institution} · {edu.department}
                    </h3>
                  </div>

                  <span className="self-start sm:self-center px-2.5 py-1 bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] font-tech-bold text-xs tracking-[0.06em]">
                    {edu.degree}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 03: 新闻动态 (NEWS — Max 5 + MORE+)
         ============================================================ */}
      <section
        id="news-section"
        className="border border-[var(--frame-strong)] bg-[var(--panel-surface)] backdrop-blur-sm flex flex-col scroll-mt-16"
      >
        <div className="bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] px-4 sm:px-5 py-2.5 flex items-center justify-between font-tech-bold text-xs tracking-[0.14em] uppercase">
          <span className="flex items-center gap-2">
            <Newspaper className="w-3.5 h-3.5 text-[#1fa39c]" />
            NEWS // RECENT UPDATES
          </span>
          <span className="opacity-70">SECTION 03</span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2 py-0.5 bg-[#1fa39c] text-white font-tech-bold text-[11px] tracking-[0.12em]">
                LOG // 03
              </span>
              <h2 className="text-lg sm:text-xl font-black tracking-tight">
                新闻动态
              </h2>
              <span className="font-editorial-italic text-lg text-[#1fa39c]">
                Latest News
              </span>
            </div>
            <HatchAccent className="hidden sm:block text-[var(--ink-primary)]" />
          </div>

          <NewsRows items={newsList.slice(0, 5)} />
          <MoreButton onClick={() => onOpenDetail('news')} />
        </div>
      </section>

      {/* ============================================================
          SECTION 04: 比赛与荣誉 (COMPETITIONS — Max 5 + MORE+)
         ============================================================ */}
      <section
        id="competitions-section"
        className="border border-[var(--frame-strong)] bg-[var(--panel-surface)] backdrop-blur-sm flex flex-col scroll-mt-16"
      >
        <div className="bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] px-4 sm:px-5 py-2.5 flex items-center justify-between font-tech-bold text-xs tracking-[0.14em] uppercase">
          <span className="flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-[#f2c94c]" />
            COMPETITIONS // HONORS &amp; AWARDS
          </span>
          <span className="opacity-70">SECTION 04</span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2 py-0.5 bg-[#e87a48] text-white font-tech-bold text-[11px] tracking-[0.12em]">
                AWARD // 04
              </span>
              <h2 className="text-lg sm:text-xl font-black tracking-tight">
                比赛与荣誉
              </h2>
              <span className="font-editorial-italic text-lg text-[#e87a48]">
                Competitions
              </span>
            </div>
            <HatchAccent className="hidden sm:block text-[var(--ink-primary)]" />
          </div>

          <CompetitionRows items={competitions.slice(0, 5)} />
          <MoreButton onClick={() => onOpenDetail('competitions')} />
        </div>
      </section>

      {/* ============================================================
          SECTION 05: 论文成果 (PUBLICATIONS — Max 10 + MORE+)
         ============================================================ */}
      <section
        id="publications-section"
        className="border border-[var(--frame-strong)] bg-[var(--panel-surface)] backdrop-blur-sm flex flex-col scroll-mt-16"
      >
        <div className="bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] px-4 sm:px-5 py-2.5 flex items-center justify-between font-tech-bold text-xs tracking-[0.14em] uppercase">
          <span className="flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-[#e43f6f]" />
            PUBLICATIONS // GOOGLE SCHOLAR
          </span>
          <span className="opacity-70">SECTION 05</span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2 py-0.5 bg-[#e43f6f] text-white font-tech-bold text-[11px] tracking-[0.12em]">
                PAPER // 05
              </span>
              <h2 className="text-lg sm:text-xl font-black tracking-tight">
                论文成果
              </h2>
              <span className="font-editorial-italic text-lg text-[#e43f6f]">
                Selected Publications
              </span>
            </div>
            <HatchAccent className="hidden sm:block text-[var(--ink-primary)]" />
          </div>

          <PublicationRows items={publications.slice(0, 10)} />
          <MoreButton onClick={() => onOpenDetail('publications')} />
        </div>
      </section>

      {/* ============================================================
          SECTION 06: 专利与授权 (PATENTS — Max 5 + MORE+)
         ============================================================ */}
      <section
        id="patents-section"
        className="border border-[var(--frame-strong)] bg-[var(--panel-surface)] backdrop-blur-sm flex flex-col scroll-mt-16"
      >
        <div className="bg-[var(--panel-header-bg)] text-[var(--panel-header-fg)] px-4 sm:px-5 py-2.5 flex items-center justify-between font-tech-bold text-xs tracking-[0.14em] uppercase">
          <span className="flex items-center gap-2">
            <FileBadge2 className="w-3.5 h-3.5 text-[#1fa39c]" />
            PATENTS // INTELLECTUAL PROPERTY
          </span>
          <span className="opacity-70">SECTION 06</span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-2 py-0.5 bg-[#1fa39c] text-white font-tech-bold text-[11px] tracking-[0.12em]">
                IP // 06
              </span>
              <h2 className="text-lg sm:text-xl font-black tracking-tight">
                专利与授权
              </h2>
              <span className="font-editorial-italic text-lg text-[#1fa39c]">
                Patents
              </span>
            </div>
            <HatchAccent className="hidden sm:block text-[var(--ink-primary)]" />
          </div>

          <PatentRows items={patents.slice(0, 5)} />
          <MoreButton onClick={() => onOpenDetail('patents')} />
        </div>
      </section>
    </div>
  );
}
