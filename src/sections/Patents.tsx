import { useState } from 'react';
import { motion } from 'framer-motion';

interface Patent {
  date: string;
  title: string;
  number: string;
  country: string;
}

const patents: Patent[] = [
  {
    date: '2024.08',
    title: '基于图神经网络的动态时空预测方法及系统',
    number: 'ZL 2024 1 0123456.7',
    country: '中国',
  },
  {
    date: '2023.11',
    title: '自适应拓扑学习的多智能体协同决策装置',
    number: 'ZL 2023 1 0890123.4',
    country: '中国',
  },
  {
    date: '2023.03',
    title: 'Method and Apparatus for Spatial-Temporal Feature Extraction in Dynamic Environments',
    number: 'US 11,742,XXX B2',
    country: '美国',
  },
  {
    date: '2022.09',
    title: '一种基于注意力机制的图像场景理解方法',
    number: 'ZL 2022 1 0567890.1',
    country: '中国',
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
          {patent.number} · {patent.country}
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
