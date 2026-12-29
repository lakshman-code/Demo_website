import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Sprout } from 'lucide-react';

export default function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const start = Date.now();
    const duration = 850;
    const frame = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(() => setVisible(false), 120);
      }
    };
    const raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest-deep text-white"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="rounded-2xl bg-white px-6 py-4 shadow-xl"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="Dakshesh Agrosciences"
              className="h-16 w-auto object-contain sm:h-20"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="mt-5 font-heading text-xl font-bold tracking-[0.18em] text-white sm:text-2xl"
          >
            DAKSHESH AGROSCIENCES
          </motion.p>
          <p className="mt-1 text-xs tracking-[0.14em] text-harvest">
            Science in Farming. Excellence in Harvest.
          </p>

          <div className="mt-6 h-[2px] w-48 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full bg-harvest transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
