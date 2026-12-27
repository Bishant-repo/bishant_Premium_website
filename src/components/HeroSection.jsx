import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 48]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 1.04]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, prefersReduced ? 1 : 0.12]);

  const handleMouseMove = (e) => {
    if (!isDesktop || prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
  };

  const scrollToNext = () => {
    const el = document.getElementById('journey-start');
    if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Introduction"
      className="relative min-h-[100svh] w-full bg-[#101010] text-[#F4F3EE] overflow-hidden flex flex-col justify-between pt-[72px]"
    >
      {/* Art-Directed Dark Limewash Architectural Studio Backdrop */}
      <motion.div
        aria-hidden="true"
        animate={
          isDesktop && !prefersReduced
            ? { x: pointer.x * -18, y: pointer.y * -12 }
            : { x: 0, y: 0 }
        }
        transition={{ type: 'spring', stiffness: 45, damping: 24 }}
        className="absolute inset-[-24px] z-0 pointer-events-none"
      >
        <img
          src={siteConfig.portraits.heroBackdrop}
          alt=""
          className="w-full h-full object-cover opacity-85 select-none"
        />
        {/* Subtle studio volumetric skylight behind portrait */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 58% at 50% 42%, rgba(233, 231, 225, 0.11) 0%, rgba(21, 21, 21, 0.35) 48%, rgba(16, 16, 16, 0.92) 100%)',
          }}
        />
        {/* Bottom charcoal grounding vignette */}
        <div
          className="absolute inset-x-0 bottom-0 h-56"
          style={{
            background:
              'linear-gradient(to top, #101010 0%, rgba(16, 16, 16, 0.72) 55%, transparent 100%)',
          }}
        />
      </motion.div>

      {/* Top Subtle Identity Strip */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-8"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#D8D6CE] font-medium">
            {siteConfig.name}
          </p>
          <p className="text-[11px] sm:text-xs tracking-[0.14em] text-[#9E9D95]">
            {siteConfig.location} <span className="mx-2 text-[#777B64]">|</span>{' '}
            {siteConfig.availability}
          </p>
        </motion.div>
      </motion.div>

      {/* Main Editorial Studio Composition */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex-1 flex items-end">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-4 pt-6 lg:pt-0">
          {/* Left Editorial Headline */}
          <motion.div
            style={{ opacity: contentOpacity }}
            className="lg:col-span-4 order-2 lg:order-1 pb-2 lg:pb-16 z-20"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A9E86] mb-4">
                Personal Digital Portfolio
              </p>
              <h1 className="font-display text-[2.6rem] sm:text-5xl xl:text-[3.75rem] font-light leading-[1.04] tracking-[-0.03em] text-[#F4F3EE]">
                Technology.
                <br />
                Ideas.
                <br />
                <span className="font-editorial italic font-normal text-[#E9E7E1] tracking-[-0.01em] text-[1.12em]">
                  Possibilities.
                </span>
              </h1>
            </motion.div>
          </motion.div>

          {/* Center Authentic Studio Portrait (Primary Visual Focal Point) */}
          <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center items-end relative">
            <motion.div
              style={{ y: portraitY, scale: portraitScale }}
              initial={prefersReduced ? false : { opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.05, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center w-full"
            >
              {/* Soft optical depth halo behind shoulders */}
              <div
                aria-hidden="true"
                className="absolute bottom-12 w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl opacity-35 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(233,231,225,0.28) 0%, rgba(119,123,100,0.12) 55%, transparent 75%)',
                }}
              />
              <motion.img
                src={siteConfig.portraits.heroCutout}
                alt="Portrait of Bishant Prasad Bidari"
                fetchPriority="high"
                animate={
                  isDesktop && !prefersReduced
                    ? { x: pointer.x * 14, y: pointer.y * 8 }
                    : { x: 0, y: 0 }
                }
                transition={{ type: 'spring', stiffness: 55, damping: 24 }}
                className="relative z-10 w-[260px] sm:w-[320px] lg:w-[385px] xl:w-[425px] max-h-[76vh] object-contain object-bottom portrait-shadow select-none"
              />
            </motion.div>
          </div>

          {/* Right Editorial Introduction & Minimal Actions */}
          <motion.div
            style={{ opacity: contentOpacity }}
            className="lg:col-span-4 order-3 pb-10 lg:pb-16 z-20 lg:pl-6"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-7 max-w-md lg:ml-auto"
            >
              <p className="text-[15px] sm:text-base text-[#D3D1C9] leading-[1.75] font-light">
                {siteConfig.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  id="hero-cta-explore"
                  onClick={scrollToNext}
                  className="inline-flex items-center gap-2.5 bg-[#F7F6F2] text-[#151515] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#E9E7E1] transition-colors duration-300 cursor-pointer"
                >
                  <span>Explore My Journey</span>
                  <ArrowDownRight className="w-4 h-4" />
                </button>

                <a
                  href={siteConfig.cvPath}
                  download={siteConfig.cvFilename}
                  id="hero-cta-cv"
                  className="inline-flex items-center gap-2.5 border border-white/25 text-[#F4F3EE] px-5 py-3.5 text-xs uppercase tracking-[0.18em] hover:border-white/60 hover:bg-white/[0.06] transition-all duration-300"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download My CV</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Refined Transition Seam */}
      <div className="relative z-20 w-full border-t border-white/[0.07] bg-[#101010]/85 backdrop-blur-xs">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#8E8D86]">
          <span>Cloud · Infrastructure · Innovation</span>
          <button
            type="button"
            onClick={scrollToNext}
            className="inline-flex items-center gap-3 hover:text-[#F4F3EE] transition-colors cursor-pointer"
          >
            <span>Scroll to Explore</span>
            <span className="relative w-8 h-px bg-white/25 overflow-hidden block">
              {!prefersReduced && (
                <motion.span
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 bg-[#F4F3EE]"
                />
              )}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
