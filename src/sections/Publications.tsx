import { useState } from 'react';
import { motion } from 'framer-motion';
import LiquidImage from '../components/LiquidImage';

interface Publication {
  date: string;
  image: string;
  title: string;
  authors: string[];
  venue: string;
  highlight?: string;
}

const publications: Publication[] = [
  {
    date: '2024.12',
    image: '/paper1.jpg',
    title: 'Graph-Based Neural Dynamics for Spatiotemporal Forecasting',
    authors: ['Mingyuan Ji', 'Wei Zhang', 'Hao Chen', 'Li Wang'],
    venue: 'NeurIPS 2024 (Thirty-eighth Conference on Neural Information Processing Systems)',
    highlight: 'Best Paper Award',
  },
  {
    date: '2024.06',
    image: '/paper2.jpg',
    title: 'Spatial-Temporal Attention Networks for Dynamic Scene Understanding',
    authors: ['Mingyuan Ji', 'Xiao Liu', 'Jing Yu', 'Kai Zhao'],
    venue: 'CVPR 2024 (IEEE/CVF Conference on Computer Vision and Pattern Recognition)',
  },
  {
    date: '2023.07',
    image: '/paper3.jpg',
    title: 'Adaptive Graph Convolution with Learnable Topology for Multi-Agent Systems',
    authors: ['Mingyuan Ji', 'Rui Li', 'Fan Wu', 'Shuo Chen', 'Yuan Gao'],
    venue: 'ICML 2023 (Fortieth International Conference on Machine Learning)',
    highlight: 'Oral Presentation',
  },
];

function PublicationItem({ pub, index }: { pub: Publication; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="w-full flex items-center py-6 sm:py-8 transition-all duration-500"
      style={{
        borderBottom: '1px solid var(--border-divider)',
        background: isHovered
          ? 'linear-gradient(to right, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)'
          : 'transparent',
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Date */}
      <div className="w-[15%] flex items-center">
        <span
          className="text-xs sm:text-sm font-medium tabular-nums"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.05em' }}
        >
          {pub.date}
        </span>
      </div>

      {/* Image */}
      <div
        className="w-[30%] flex-shrink-0 overflow-hidden transition-transform duration-500"
        style={{
          height: 'clamp(120px, 14vw, 170px)',
          transform: isHovered ? 'scale(1.02)' : 'scale(1)',
        }}
      >
        <LiquidImage imageSrc={pub.image} className="liquid-image-container" />
      </div>

      {/* Info */}
      <div
        className="w-[55%] pl-8 sm:pl-12 transition-transform duration-300"
        style={{ transform: isHovered ? 'translateX(4px)' : 'translateX(0)' }}
      >
        <h3
          className="text-base sm:text-lg font-bold mb-2 leading-snug"
          style={{
            color: 'var(--text-primary)',
            letterSpacing: '-0.01em',
            wordBreak: 'keep-all',
          }}
        >
          {pub.title}
        </h3>

        <p className="text-xs sm:text-sm mb-2" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
          {pub.authors.map((author, i) => (
            <span key={i}>
              {author === 'Mingyuan Ji' ? (
                <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                  {author}
                </strong>
              ) : (
                author
              )}
              {i < pub.authors.length - 1 ? ', ' : ''}
            </span>
          ))}
        </p>

        <p className="text-xs mb-3" style={{ color: 'var(--text-muted)', letterSpacing: '0.02em' }}>
          {pub.venue}
        </p>

        {pub.highlight && (
          <span
            className="inline-block px-3 py-1 text-[10px] sm:text-xs font-semibold rounded-full"
            style={{
              backgroundColor: 'var(--accent-gold)',
              color: '#fff',
              letterSpacing: '0.05em',
            }}
          >
            {pub.highlight}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function Publications() {
  return (
    <section id="publications" className="relative w-full flex justify-center" style={{ zIndex: 1 }}>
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
            研究成果
          </motion.h2>
          <motion.p
            className="mt-2 text-xs sm:text-sm"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.1em' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            SELECTED PUBLICATIONS
          </motion.p>
        </div>

        {/* Publication List */}
        {publications.map((pub, index) => (
          <PublicationItem key={index} pub={pub} index={index} />
        ))}
      </div>
    </section>
  );
}
