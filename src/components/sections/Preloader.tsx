import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CRITICAL_IMAGES } from '../../data/assets';
import { useInvite } from '../../context/LanguageProvider';

const loadImage = (src: string) =>
  new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const { t } = useInvite();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([Promise.race([Promise.all(CRITICAL_IMAGES.map(loadImage)), wait(4000)]), wait(1800)]).then(() => {
      if (!cancelled) setLeaving(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-gradient-to-b from-ivory to-blush"
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      onAnimationComplete={() => leaving && onComplete()}
      role="status"
      aria-live="polite"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex h-32 w-32 items-center justify-center"
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <motion.circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#C8A45C"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray={1}
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />
          <circle cx="50" cy="50" r="41" fill="none" stroke="#EBD79B" strokeWidth="0.6" />
        </svg>
        <span className="gold-text font-script text-4xl">{t.monogram}</span>
      </motion.div>

      <div className="mt-6 flex gap-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0.2, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + i * 0.35, duration: 0.4 }}
          >
            <Star size={16} className="fill-gold text-gold" />
          </motion.span>
        ))}
      </div>

      <motion.p
        className="caps mt-5 px-6 text-center font-heading text-xs text-mauve"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {t.ui.preloader}
      </motion.p>
    </motion.div>
  );
}
