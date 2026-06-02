import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative w-full flex justify-center"
      style={{
        zIndex: 1,
        borderTop: '1px solid var(--border-divider)',
      }}
    >
      <div className="w-full max-w-5xl px-8 sm:px-12 lg:px-20 py-12 sm:py-16">
        <motion.div
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <p
              className="text-xs sm:text-sm mb-2"
              style={{ color: 'var(--text-muted)', letterSpacing: '0.05em' }}
            >
              CONTACT
            </p>
            <a
              href="mailto:202301150505@csust.edu.cn"
              className="text-base sm:text-lg font-medium transition-colors duration-300"
              style={{ color: 'var(--text-primary)', textDecoration: 'none' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-gold)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
            >
              202301150505@csust.edu.cn
            </a>
          </div>

          <div className="text-left sm:text-right">
            <p
              className="text-xs"
              style={{ color: 'var(--text-muted)', letterSpacing: '0.05em' }}
            >
              &copy; {new Date().getFullYear()} 徐晟壹 · All Rights Reserved
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
