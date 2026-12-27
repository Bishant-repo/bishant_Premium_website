import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

export default function Lightbox({
  item,
  onClose,
  onPrev,
  onNext,
  hasMultiple = false,
  currentIndex = 0,
  totalCount = 1,
}) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title || 'Image preview'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/92 backdrop-blur-md p-4 sm:p-8"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: prefersReduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-[#181816] border border-white/10 overflow-hidden shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#9A9E86]">
                  {[item.category, item.date].filter(Boolean).join(' · ')}
                  {hasMultiple && totalCount > 1 && (
                    <span className="ml-2.5 text-[#D5D8C7]">
                      ({currentIndex + 1} / {totalCount})
                    </span>
                  )}
                </p>
                <h3 className="text-base sm:text-lg font-medium text-[#F4F3EE] mt-0.5 truncate">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="text-xs sm:text-sm text-[#A6A59E] mt-0.5">{item.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="shrink-0 p-2 text-[#A6A59E] hover:text-[#F4F3EE] transition-colors border border-white/10 hover:border-white/25 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="relative flex items-center justify-center bg-[#101010] max-h-[70vh] min-h-[300px] p-4 sm:p-6">
              {hasMultiple && onPrev && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-5 z-10 p-2.5 bg-[#151515]/85 border border-white/15 text-[#F4F3EE] hover:bg-[#222220] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <img
                src={item.image}
                alt={item.title}
                className="max-h-[64vh] w-auto max-w-full object-contain select-none"
              />

              {hasMultiple && onNext && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-5 z-10 p-2.5 bg-[#151515]/85 border border-white/15 text-[#F4F3EE] hover:bg-[#222220] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Footer caption */}
            {(item.description || item.verifyUrl) && (
              <div className="px-5 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {item.description && (
                  <p className="text-sm text-[#C7C5BD] leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                )}
                {item.verifyUrl && (
                  <a
                    href={item.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#F4F3EE] border border-white/20 px-4 py-2 hover:bg-white hover:text-[#151515] transition-colors shrink-0"
                  >
                    Verify Credential
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
