import { useState } from 'react';
import { motion } from 'framer-motion';

interface Patent {
  date: string;
  title: string;
  number: string;
  authors: string;
}

const patents: Patent[] = [
  {
    date: '2026.02.24',
    title: '一种基于直方图交互注意力的路面裂缝精确分割方法',
    number: 'CN121564336A',
    authors: '熊兵; 徐晟壹; 王好; 王建新; 罗元盛; 赵锦元',
  },
];

function PatentItem({ patent, index }: { patent: Patent; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="flex items-start sm:items-center py-6 sm:py-8 transition-all duration-500"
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
      {/* Date */}
      <div className="w-[28%] sm:w-[18%] flex-shrink-0">
        <span
          className="text-xs sm:text-sm font-medium tabular-nums"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.05em' }}
        >
          {patent.date}
        </span>
      </div>

      {/* Icon - hidden on very small screens */}
      <div className="hidden sm:flex w-[8%] items-center justify-center">
        <div
          className="w-3 h-3 transition-all duration-300"
          style={{
            backgroundColor: isHovered ? 'var(--text-primary)' : '#c0c0c0',
          }}
        />
      </div>

      {/* Info */}
      <div
        className="flex-1 sm:pl-8 transition-transform duration-300"
        style={{ transform: isHovered ? 'translateX(4px)' : 'translateX(0)' }}
      >
        <h3
          className="text-base sm:text-lg font-semibold mb-1 leading-snug"
          style={{
            color: 'var(--text-primary)',
            letterSpacing: '-0.005em',
            wordBreak: 'keep-all',
          }}
        >
          {patent.title}
        </h3>
        <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)', letterSpacing: '0.02em' }}>
          {patent.number} ·{' '}
          {patent.authors.split('; ').map((author, i) => (
            <span key={i}>
              {author === '徐晟壹' ? (
                <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                  {author}
                </strong>
              ) : (
                author
              )}
              {i < patent.authors.split('; ').length - 1 ? '; ' : ''}
            </span>
          ))}
        </p>
      </div>
    </motion.div>
  );
}

export default function Patents() {
  return (
    <section id="patents" className="relative w-full flex justify-center pb-24" style={{ zIndex: 1 }}>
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
            专利与授权
          </motion.h2>
          <motion.p
            className="mt-2 text-xs sm:text-sm"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.1em' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            PATENTS & LICENSES
          </motion.p>
        </div>

        {/* Patent List */}
        {patents.map((patent, index) => (
          <PatentItem key={index} patent={patent} index={index} />
        ))}
      </div>
    </section>
  );
}
