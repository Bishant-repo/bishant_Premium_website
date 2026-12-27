import { Component, lazy, Suspense, useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDownRight, Download, Wind } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const Hero3DBackground = lazy(() => import('./Hero3DBackground'));

class Hero3DErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function detectHeroWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function HeroSection() {
  const sectionRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const pulseRef = useRef(0);
  const prefersReduced = useReducedMotion();
  const [hasWebGL] = useState(detectHeroWebGL);
  const [isDragging, setIsDragging] = useState(false);

  // Smooth spring-driven pointer & drag gesture motion values (-0.5 to 0.5)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 68, damping: 22, mass: 0.85 });
  const springY = useSpring(rawY, { stiffness: 68, damping: 22, mass: 0.85 });

  // Multi-plane optical depth transforms
  const bgX = useTransform(springX, [-0.5, 0.5], [20, -20]);
  const bgY = useTransform(springY, [-0.5, 0.5], [12, -12]);
  const portraitX = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const portraitTiltY = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const portraitTiltX = useTransform(springY, [-0.5, 0.5], [3.5, -3.5]);
  const haloX = useTransform(springX, [-0.5, 0.5], [-40, 40]);
  const haloY = useTransform(springY, [-0.5, 0.5], [-24, 24]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const scrollPortraitY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 54]);
  const scrollPortraitScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 1.05]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, prefersReduced ? 1 : 0.12]);

  useEffect(() => {
    const unsubX = springX.on('change', (v) => {
      pointerRef.current.x = v * 2;
    });
    const unsubY = springY.on('change', (v) => {
      pointerRef.current.y = v * 2;
    });
    return () => {
      unsubX();
      unsubY();
    };
  }, [springX, springY]);

  const updateGesture = (clientX, clientY, target) => {
    if (prefersReduced) return;
    const rect = target.getBoundingClientRect();
    const nx = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5));
    rawX.set(nx);
    rawY.set(ny);
  };

  const handlePointerMove = (e) => {
    updateGesture(e.clientX, e.clientY, e.currentTarget);
  };

  const handlePointerDown = (e) => {
    setIsDragging(true);
    pulseRef.current = 1.0; // Send a calm atmospheric wind pulse across Everest's clouds
    updateGesture(e.clientX, e.clientY, e.currentTarget);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handlePointerLeave = () => {
    setIsDragging(false);
    rawX.set(0);
    rawY.set(0);
  };

  const scrollToNext = () => {
    const el = document.getElementById('journey-start');
    if (el) el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      aria-label="Introduction"
      className={`relative min-h-[100svh] w-full bg-[#101010] text-[#F4F3EE] overflow-hidden flex flex-col justify-between pt-[72px] select-none ${
        isDragging ? 'cursor-grabbing' : ''
      }`}
    >
      {/* Plane 1: Subtle Dark Architectural Plaster Sky Atmosphere */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: bgX, y: bgY }}
        className="absolute inset-[-28px] z-0 pointer-events-none"
      >
        <img
          src={siteConfig.portraits.heroBackdrop}
          alt=""
          className="w-full h-full object-cover opacity-55 select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 56% 52% at 50% 38%, rgba(233, 231, 225, 0.08) 0%, rgba(18, 18, 17, 0.5) 52%, rgba(16, 16, 16, 0.96) 100%)',
          }}
        />
      </motion.div>

      {/* Plane 2: Interactive 3D Mt. Everest (Sagarmatha) & Flowing Himalayan Cloud Sea */}
      {hasWebGL && !prefersReduced && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[2] pointer-events-none"
        >
          <Hero3DErrorBoundary>
            <Suspense fallback={null}>
              <Hero3DBackground pointerRef={pointerRef} pulseRef={pulseRef} />
            </Suspense>
          </Hero3DErrorBoundary>
        </div>
      )}

      {/* Plane 3: Dynamic Gesture-Tracked Alpine Summit Backlight */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: haloX, y: haloY }}
        className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full blur-3xl z-[3] pointer-events-none opacity-38"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(233,231,225,0.26) 0%, rgba(119,123,100,0.14) 48%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Top Navbar Contrast Scrim & Grounding Bottom Charcoal Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-32 z-[4] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(16, 16, 16, 0.85) 0%, rgba(16, 16, 16, 0.38) 55%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-56 z-[4] pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, #101010 0%, rgba(16, 16, 16, 0.72) 55%, transparent 100%)',
        }}
      />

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
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#E3E1D9] font-medium">
            {siteConfig.name}
          </p>
          <p className="text-[11px] sm:text-xs tracking-[0.14em] text-[#B0AFA7]">
            {siteConfig.location} <span className="mx-2 text-[#8E9378]">|</span>{' '}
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
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#A2A78C] mb-4">
                Sagarmatha · Cloud &amp; Architecture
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

          {/* Center Authentic Studio Portrait with 3D Gesture Tilt & Depth */}
          <div
            className="lg:col-span-4 order-1 lg:order-2 flex justify-center items-end relative"
            style={{ perspective: 1100 }}
          >
            <motion.div
              style={{
                y: scrollPortraitY,
                scale: scrollPortraitScale,
                x: prefersReduced ? 0 : portraitX,
                rotateY: prefersReduced ? 0 : portraitTiltY,
                rotateX: prefersReduced ? 0 : portraitTiltX,
                transformStyle: 'preserve-3d',
              }}
              initial={prefersReduced ? false : { opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={prefersReduced ? undefined : { scale: 1.015 }}
              transition={{ duration: 1.05, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex justify-center w-full will-change-transform"
            >
              <img
                src={siteConfig.portraits.heroCutout}
                alt="Portrait of Bishant Prasad Bidari"
                fetchPriority="high"
                draggable={false}
                className="relative z-10 w-[265px] sm:w-[330px] lg:w-[395px] xl:w-[440px] max-h-[77vh] object-contain object-bottom portrait-shadow select-none"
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
              <p className="text-[15px] sm:text-base text-[#D7D5CD] leading-[1.75] font-light">
                {siteConfig.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <motion.button
                  type="button"
                  id="hero-cta-explore"
                  onClick={scrollToNext}
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2.5 bg-[#F4F3EE] text-[#101010] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#E5E3DA] transition-colors duration-300 cursor-pointer"
                >
                  <span>Explore My Journey</span>
                  <ArrowDownRight className="w-4 h-4" />
                </motion.button>

                <motion.a
                  href={siteConfig.cvPath}
                  download={siteConfig.cvFilename}
                  id="hero-cta-cv"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2.5 border border-white/25 text-[#F4F3EE] px-5 py-3.5 text-xs uppercase tracking-[0.18em] hover:border-white/60 hover:bg-white/[0.06] transition-all duration-300"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download My CV</span>
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll & Interactive Cloud Wind Indicator */}
      <div className="relative z-20 w-full border-t border-white/[0.08] bg-[#101010]/85 backdrop-blur-xs">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase tracking-[0.22em] text-[#9A9991]">
          <span className="inline-flex items-center gap-2">
            <Wind className="w-3.5 h-3.5 text-[#8E9378]" />
            <span>Move, Drag or Click to Part the Everest Clouds · 8,848.86m</span>
          </span>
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
