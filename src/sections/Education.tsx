import { useState } from 'react';
import { motion } from 'framer-motion';

interface EduItem {
  period: string;
  institution: string;
  degree: string;
  detail?: string;
}

const education: EduItem[] = [
  {
    period: '2008.09 – 2012.06',
    institution: '清华大学',
    degree: '工学学士',
    detail: '计算机科学与技术系，辅修数学',
  },
  {
    period: '2012.09 – 2015.06',
    institution: '北京大学',
    degree: '工学硕士',
    detail: '智能科学系，导师：李晓明教授',
  },
  {
    period: '2015.09 – 2019.06',
    institution: '麻省理工学院 (MIT)',
    degree: '哲学博士',
    detail: 'Computer Science & Artificial Intelligence Laboratory (CSAIL)',
  },
];

const career: EduItem[] = [
  {
    period: '2019.07 – 2021.06',
    institution: 'Google Research',
    degree: '研究科学家',
    detail: 'Brain Team，负责大规模图神经网络研究',
  },
  {
    period: '2021.07 – 至今',
    institution: '清华大学',
    degree: '长聘副教授 / 博导',
    detail: '交叉信息研究院，人工智能方向',
  },
];

function TimelineItem({ item, index }: { item: EduItem; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="flex items-start py-6 sm:py-8 transition-all duration-400"
      style={{
        borderBottom: '1px solid var(--border-divider)',
        background: isHovered
          ? 'linear-gradient(to right, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)'
          : 'transparent',
      }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Period */}
      <div
        className="w-[28%] sm:w-[22%] flex-shrink-0"
      >
        <span
          className="text-xs sm:text-sm font-medium tabular-nums"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.05em' }}
        >
          {item.period}
        </span>
      </div>

      {/* Content */}
      <div
        className="flex-1 transition-transform duration-300"
        style={{ transform: isHovered ? 'translateX(4px)' : 'translateX(0)' }}
      >
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
          <h3
            className="text-base sm:text-lg font-semibold"
            style={{
              color: 'var(--text-primary)',
              letterSpacing: '-0.01em',
            }}
          >
            {item.institution}
          </h3>
          <span
            className="text-xs sm:text-sm font-medium"
            style={{ color: 'var(--accent-gold)' }}
          >
            {item.degree}
          </span>
        </div>
        {item.detail && (
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
            {item.detail}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative w-full flex justify-center" style={{ zIndex: 1 }}>
      <div className="w-full max-w-5xl px-8 sm:px-12 lg:px-20">
        {/* Section Header */}
        <div
          className="pt-24 pb-8"
          style={{ borderBottom: '1px solid var(--border-divider)' }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl font-black tracking-tight"
            style={{
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              fontFamily: '"Noto Sans SC", "Inter", sans-serif',
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            教育背景
          </motion.h2>
          <motion.p
            className="mt-2 text-xs sm:text-sm"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.1em' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            EDUCATION
          </motion.p>
        </div>

        {/* Education List */}
        {education.map((item, index) => (
          <TimelineItem key={index} item={item} index={index} />
        ))}

        {/* Career Sub-header */}
        <div
          className="pt-16 pb-8"
          style={{ borderBottom: '1px solid var(--border-divider)' }}
        >
          <motion.h3
            className="text-2xl sm:text-3xl font-black tracking-tight"
            style={{
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              fontFamily: '"Noto Sans SC", "Inter", sans-serif',
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            工作经历
          </motion.h3>
          <motion.p
            className="mt-2 text-xs sm:text-sm"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.1em' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            CAREER
          </motion.p>
        </div>

        {/* Career List */}
        {career.map((item, index) => (
          <TimelineItem key={index} item={item} index={index + education.length} />
        ))}
      </div>
    </section>
  );
}
