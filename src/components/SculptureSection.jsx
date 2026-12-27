import { Component, lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from './Reveal';

const SculptureCanvas = lazy(() => import('./SculptureCanvas'));

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function ArchitecturalStaticFallback({ activeIndex, onSelect }) {
  const nodes = [
    { cx: 200, cy: 84, r: 30, fill: '#2B2C2A', stroke: '#222222', label: '01' },
    { cx: 112, cy: 174, r: 28, fill: '#DDD8CE', stroke: '#777B64', label: '02' },
    { cx: 200, cy: 196, r: 42, fill: 'none', stroke: '#C8C3B5', label: '03' },
    { cx: 292, cy: 168, r: 26, fill: '#57564F', stroke: '#222222', label: '04' },
    { cx: 222, cy: 288, r: 26, fill: '#777B64', stroke: '#565A48', label: '05' },
  ];

  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <svg
        viewBox="0 0 400 360"
        className="w-full max-w-[360px] h-auto"
        role="img"
        aria-label="Interactive architectural diagram of Bishant's five professional dimensions"
      >
        <line x1="200" y1="44" x2="200" y2="324" stroke="#222222" strokeOpacity="0.16" strokeWidth="1" />
        <ellipse
          cx="200"
          cy="196"
          rx="124"
          ry="44"
          fill="none"
          stroke="#222222"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        {nodes.map((node, idx) => {
          const active = idx === activeIndex;
          return (
            <g
              key={node.label}
              onClick={() => onSelect(idx)}
              className="cursor-pointer transition-opacity"
            >
              <circle
                cx={node.cx}
                cy={node.cy}
                r={active ? node.r + 5 : node.r}
                fill={node.fill}
                stroke={active ? '#151515' : node.stroke}
                strokeWidth={active ? 2 : 1.2}
                opacity={active ? 1 : 0.78}
              />
              <text
                x={node.cx}
                y={node.cy + 4}
                textAnchor="middle"
                fontSize="11"
                fill={idx === 1 || idx === 2 ? '#222222' : '#F7F6F2'}
                fontFamily="Manrope, sans-serif"
                letterSpacing="0.12em"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function detectDesktopWebGL() {
  if (typeof window === 'undefined') return false;
  if (!window.matchMedia('(min-width: 768px)').matches) return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function SculptureSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [desktopWebGL, setDesktopWebGL] = useState(detectDesktopWebGL);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setDesktopWebGL(detectDesktopWebGL());
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const canRender3D = desktopWebGL && !prefersReduced;

  const activeDim = siteConfig.sculptureDimensions[activeIndex];

  return (
    <section
      id="journey-start"
      aria-label="Interactive Dimensional Sculpture"
      className="relative bg-[#F7F6F2] text-[#222222] border-b border-[#222222]/10 paper-texture"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#777B64] mb-4">
              <span>Interactive Digital Form</span>
              <span className="w-6 h-px bg-[#777B64]/45" />
              <span>Five Dimensions</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-normal leading-[1.12] tracking-[-0.025em]">
              A multidisciplinary practice,{' '}
              <span className="font-editorial italic font-normal text-[#565650]">
                held in balance.
              </span>
            </h2>
          </div>
          <p className="text-sm text-[#565650] max-w-sm leading-relaxed">
            {canRender3D
              ? 'Move across or select any form in the sculpture—or choose a dimension below—to explore each facet of my work.'
              : 'Select any dimension below to explore how technology, infrastructure, management, entrepreneurship, and research connect.'}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Interactive 3D Sculpture Stage */}
          <div className="lg:col-span-6 relative bg-[#EAE8E1] border border-[#222222]/10 h-[360px] sm:h-[440px] lg:h-[520px] overflow-hidden">
            {/* Subtle corner gallery plaque */}
            <div className="absolute top-4 left-4 z-10 pointer-events-none bg-[#EAE8E1]/88 backdrop-blur-xs px-3 py-1.5 border border-[#222222]/8">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#4E4D47]">
                Form {activeDim.index} · {activeDim.material}
              </p>
            </div>
            <div className="absolute bottom-4 right-5 z-10 pointer-events-none">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A7972]">
                {canRender3D ? 'Click elements · Pointer responsive' : 'Interactive Architectural View'}
              </p>
            </div>

            {canRender3D ? (
              <CanvasErrorBoundary
                fallback={
                  <ArchitecturalStaticFallback
                    activeIndex={activeIndex}
                    onSelect={setActiveIndex}
                  />
                }
              >
                <Suspense
                  fallback={
                    <ArchitecturalStaticFallback
                      activeIndex={activeIndex}
                      onSelect={setActiveIndex}
                    />
                  }
                >
                  <SculptureCanvas activeIndex={activeIndex} onSelect={setActiveIndex} />
                </Suspense>
              </CanvasErrorBoundary>
            ) : (
              <ArchitecturalStaticFallback activeIndex={activeIndex} onSelect={setActiveIndex} />
            )}
          </div>

          {/* Editorial Index & Active Dimension Context */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            {/* Selectable Dimension Index */}
            <div role="tablist" aria-label="Professional Dimensions" className="divide-y divide-[#222222]/10 border-y border-[#222222]/10">
              {siteConfig.sculptureDimensions.map((dim, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={dim.id}
                    type="button"
                    role="tab"
                    id={`sculpture-tab-${dim.id}`}
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left py-4 px-2 flex items-center justify-between gap-4 transition-colors duration-300 cursor-pointer group ${
                      isActive ? 'text-[#151515]' : 'text-[#6A6962] hover:text-[#222222]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`text-[11px] tracking-[0.2em] font-medium transition-colors ${
                          isActive ? 'text-[#777B64]' : 'text-[#96958D]'
                        }`}
                      >
                        {dim.index}
                      </span>
                      <span className="font-display text-lg sm:text-xl font-normal tracking-tight">
                        {dim.label}
                      </span>
                    </div>
                    <span
                      className={`text-[11px] uppercase tracking-[0.18em] transition-opacity ${
                        isActive ? 'opacity-100 text-[#777B64]' : 'opacity-0 group-hover:opacity-60'
                      }`}
                    >
                      {dim.material}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Dimension Narrative Card */}
            <div className="min-h-[175px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDim.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <h3 className="font-display text-xl sm:text-2xl font-normal text-[#151515] leading-snug">
                    {activeDim.headline}
                  </h3>
                  <p className="text-[15px] sm:text-base text-[#565650] leading-[1.75]">
                    {activeDim.description}
                  </p>
                  <div className="pt-2">
                    <Link
                      to={activeDim.to}
                      className="editorial-link text-xs uppercase tracking-[0.18em] text-[#151515] font-medium pb-1"
                    >
                      <span>{activeDim.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#777B64]" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
