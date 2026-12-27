import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuPath, setMobileMenuPath] = useState(null);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  const isHomeHero = location.pathname === '/' && !scrolled;
  const mobileOpen = mobileMenuPath === location.pathname;
  const setMobileOpen = (next) => {
    setMobileMenuPath((prev) => {
      const open = prev === location.pathname;
      const shouldOpen = typeof next === 'function' ? next(open) : next;
      return shouldOpen ? location.pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        isHomeHero
          ? 'bg-transparent border-b border-white/[0.06] text-[#F4F3EE]'
          : 'bg-[#F7F6F2]/92 backdrop-blur-md border-b border-[#222222]/[0.09] text-[#222222]'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-6"
      >
        {/* Brand Identity */}
        <Link
          to="/"
          id="nav-brand"
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <span
            className={`w-8 h-8 flex items-center justify-center font-editorial text-lg tracking-tight border transition-colors duration-300 ${
              isHomeHero
                ? 'border-white/20 text-[#F4F3EE] group-hover:border-white/50'
                : 'border-[#222222]/20 text-[#222222] group-hover:border-[#777B64]'
            }`}
          >
            {siteConfig.monogram}
          </span>
          <span className="font-display text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em]">
            Bishant
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {siteConfig.navigation.map((item) => {
            const active =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                id={`nav-link-${item.label.toLowerCase()}`}
                className={`relative text-[13px] tracking-[0.04em] py-1 transition-colors duration-300 ${
                  isHomeHero
                    ? active
                      ? 'text-[#F4F3EE]'
                      : 'text-[#A6A59E] hover:text-[#F4F3EE]'
                    : active
                      ? 'text-[#151515] font-medium'
                      : 'text-[#565650] hover:text-[#151515]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-px ${
                      isHomeHero ? 'bg-[#F4F3EE]' : 'bg-[#777B64]'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Independent CV Action + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={siteConfig.cvPath}
            download={siteConfig.cvFilename}
            id="nav-download-cv"
            className={`hidden sm:inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.16em] px-4 py-2.5 border transition-all duration-300 ${
              isHomeHero
                ? 'border-white/25 text-[#F4F3EE] hover:bg-[#F4F3EE] hover:text-[#151515]'
                : 'border-[#222222]/25 text-[#222222] hover:bg-[#151515] hover:text-[#F7F6F2] hover:border-[#151515]'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            id="nav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden p-2 border transition-colors ${
              isHomeHero
                ? 'border-white/20 text-[#F4F3EE]'
                : 'border-[#222222]/15 text-[#222222]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: prefersReduced ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReduced ? 0 : -12 }}
            transition={{ duration: prefersReduced ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-[#151515] text-[#F4F3EE] overflow-y-auto px-6 py-8 flex flex-col justify-between"
          >
            <div className="space-y-1">
              {siteConfig.navigation.map((item, idx) => {
                const active =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-baseline justify-between py-3.5 border-b border-white/10 transition-colors ${
                      active ? 'text-[#F4F3EE]' : 'text-[#A6A59E] hover:text-[#F4F3EE]'
                    }`}
                  >
                    <span className="font-display text-2xl font-light tracking-tight">
                      {item.label}
                    </span>
                    <span className="text-[11px] tracking-[0.2em] text-[#777B64]">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}

              <div className="pt-5 flex flex-wrap gap-5">
                {siteConfig.secondaryLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="text-xs uppercase tracking-[0.18em] text-[#A6A59E] hover:text-[#F4F3EE]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-8 space-y-5 border-t border-white/10 mt-8">
              <a
                href={siteConfig.cvPath}
                download={siteConfig.cvFilename}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#F7F6F2] text-[#151515] py-3.5 px-5 text-xs uppercase tracking-[0.18em] font-medium"
              >
                <Download className="w-4 h-4" />
                <span>Download CV (PDF)</span>
              </a>
              <p className="text-xs text-[#A6A59E] text-center">
                {siteConfig.location} · {siteConfig.contact.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
