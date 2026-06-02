import { motion } from 'framer-motion';

const links = [
  { icon: '◆', label: '个人主页', href: '#' },
  { icon: '◇', label: 'Google Scholar', href: 'https://scholar.google.com.hk/citations?user=iN4_mT8AAAAJ&hl=zh-CN' },
  { icon: '○', label: 'GitHub', href: 'https://github.com/mrstone4' },
  { icon: '□', label: '202301150505@csust.edu.cn', href: 'mailto:202301150505@csust.edu.cn' },
];

const navItems = [
  { label: '关于', target: 'about' },
  { label: '经历', target: 'education' },
  { label: '成果', target: 'publications' },
  { label: '联系', target: 'contact' },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex justify-center"
      style={{ zIndex: 1 }}
    >
      <div className="w-full max-w-7xl flex flex-col md:flex-row px-8 sm:px-12 lg:px-20">
        {/* Left Column - Profile Info */}
        <div className="w-full md:w-1/2 min-h-screen flex flex-col justify-center py-20 md:py-0">
          {/* Navigation */}
          <motion.nav
            className="absolute top-8 left-8 sm:left-12 lg:left-20 flex gap-6 sm:gap-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.target)}
                className="text-xs sm:text-sm tracking-widest transition-colors duration-300 hover:text-[#111111]"
                style={{ color: '#9c9c9c' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#111111')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#9c9c9c')}
              >
                {item.label}
              </button>
            ))}
          </motion.nav>

          {/* Name & Title */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-3"
              style={{
                color: 'var(--text-primary)',
                fontFamily: '"Noto Sans SC", "Inter", sans-serif',
                letterSpacing: '-0.04em',
              }}
            >
              徐晟壹
            </h1>
            <p
              className="text-base sm:text-lg font-medium tracking-wide mb-8 sm:mb-10"
              style={{ color: 'var(--text-muted)', letterSpacing: '0.15em' }}
            >
              本科在读
            </p>
          </motion.div>

          {/* Bio */}
          <motion.div
            className="max-w-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <p
              className="leading-relaxed"
              style={{
                color: 'var(--text-primary)',
                lineHeight: 1.8,
                fontSize: 'clamp(14px, 1.1vw, 16px)',
              }}
            >
              目前从事机器学习、计算机视觉与图神经网络方向的研究，同时对 AI for 生物交叉领域充满兴趣。致力于将前沿算法理论与实际应用结合，探索人工智能在科学计算与生命科学中的潜在价值。
            </p>
          </motion.div>
        </div>

        {/* Right Column - Avatar & Links */}
        <div className="w-full md:w-1/2 min-h-[50vh] md:min-h-screen flex flex-col items-center justify-center pb-20 md:pb-0">
          {/* Avatar */}
          <motion.div
            className="mb-8 sm:mb-12"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <div
              className="overflow-hidden"
              style={{
                width: 'clamp(180px, 22vw, 280px)',
                height: 'clamp(180px, 22vw, 280px)',
                borderRadius: '8px',
              }}
            >
              <img
                src="/avatar2.jpg"
                alt="徐晟壹"
                className="w-full h-full object-cover"
                style={{ filter: 'grayscale(10%) contrast(1.05)' }}
              />
            </div>
          </motion.div>

          {/* Links */}
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-3 group transition-all duration-300"
                style={{ textDecoration: 'none' }}
              >
                <span
                  className="text-xs transition-colors duration-300"
                  style={{ color: '#9c9c9c' }}
                >
                  {link.icon}
                </span>
                <span
                  className="text-sm tracking-wide transition-colors duration-300 group-hover:text-[#111111]"
                  style={{ color: '#9c9c9c', letterSpacing: '0.05em' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#111111';
                    const icon = e.currentTarget.previousElementSibling;
                    if (icon) (icon as HTMLElement).style.color = '#111111';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#9c9c9c';
                    const icon = e.currentTarget.previousElementSibling;
                    if (icon) (icon as HTMLElement).style.color = '#9c9c9c';
                  }}
                >
                  {link.label}
                </span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
