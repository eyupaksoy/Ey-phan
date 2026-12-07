import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { EYLogo } from './BrandLogos';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });

  useEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);

    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="ey-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050507] text-white"
          aria-label="Yükleniyor"
        >
          <div className="relative flex flex-col items-center gap-6">
            <div
              className="pointer-events-none absolute -inset-12 rounded-full bg-gradient-to-tr from-violet-600/25 via-sky-500/20 to-white/10 blur-3xl"
              aria-hidden="true"
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <EYLogo className="w-20 h-20" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="flex flex-col items-center gap-2"
            >
              <span className="font-display text-sm tracking-[0.28em] text-slate-300 uppercase">
                Eyüphan Aksoy
              </span>
              <div className="h-[2px] w-28 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full w-full bg-gradient-to-r from-violet-500 via-sky-400 to-white"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
