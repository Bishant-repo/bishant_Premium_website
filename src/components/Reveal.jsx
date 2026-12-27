import { motion, useReducedMotion } from 'framer-motion';

export function Reveal({ children, className = '', delay = 0, y = 22 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ index, eyebrow, title, subtitle, align = 'left', dark = false }) {
  return (
    <Reveal className={`${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-3xl'}`}>
      <div
        className={`flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] mb-4 ${
          align === 'center' ? 'justify-center' : ''
        } ${dark ? 'text-[#A6A59E]' : 'text-[#777B64]'}`}
      >
        {index && <span className="font-medium">{index}</span>}
        {index && <span className={`w-6 h-px ${dark ? 'bg-[#A6A59E]/40' : 'bg-[#777B64]/45'}`} />}
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.12] tracking-[-0.025em] ${
          dark ? 'text-[#F4F3EE]' : 'text-[#222222]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-[1.7] ${
            dark ? 'text-[#A6A59E]' : 'text-[#565650]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
