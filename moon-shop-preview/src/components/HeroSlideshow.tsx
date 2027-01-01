import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const SLIDE_DURATION = 6000;

const SLIDES = [
  '/products/almonds-500g.webp',
  '/products/cashews-500g.webp',
  '/products/raisins.webp',
  '/products/dry-figs.webp',
  '/products/jeera-250g.webp',
];

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: 'radial-gradient(circle at 50% 42%, #2D4C38 0%, #1B3022 45%, #0a140d 75%)' }}
    >
      {/* A soft, blurred wash of real product photography — warms up the
          backdrop with genuine colour without the product photos' hard
          studio-white edges competing with the centered logo/text. */}
      <AnimatePresence>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <motion.img
            src={SLIDES[index]}
            alt=""
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.25 }}
            transition={{ duration: SLIDE_DURATION / 1000 + 2, ease: 'linear' }}
            className="w-full h-full object-cover"
            style={{ filter: 'blur(60px) saturate(1.3)' }}
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 42%, transparent 0%, #0a140d 80%)' }} />
    </div>
  );
}
