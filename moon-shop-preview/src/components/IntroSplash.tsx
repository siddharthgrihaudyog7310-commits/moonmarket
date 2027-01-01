import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const INTRO_KEY = 'moon-intro-shown';

export default function IntroSplash() {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem(INTRO_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem(INTRO_KEY, '1');
      } catch {
        /* sessionStorage unavailable — intro will replay, which is harmless */
      }
    }, 2600);
    return () => clearTimeout(timer);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a140d]"
        >
          <div className="flex flex-col items-center px-6">
            <motion.img
              src="/logo-full.webp"
              alt="Moon Spices & Groceries"
              fetchPriority="high"
              decoding="async"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="w-[200px] sm:w-[280px]"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.1, duration: 0.6, ease: 'easeOut' }}
              className="h-px w-[120px] bg-brand-gold mt-8 origin-left"
            />
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="text-brand-gold text-[10px] font-bold tracking-[0.5em] uppercase mt-8 text-center"
            >
              Lucknow
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
