import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface CountdownProps {
  targetISO: string;
  labels: { days: string; hours: string; minutes: string; seconds: string };
  doneText: string;
}

const diff = (target: number) => Math.max(0, target - Date.now());

function Tile({ value, label, tone }: { value: number; label: string; tone: string }) {
  const text = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center" style={{ perspective: 500 }}>
      <div className={`relative flex h-[clamp(56px,17vw,72px)] w-[clamp(54px,16vw,68px)] items-center justify-center overflow-hidden rounded-2xl border-2 border-gold ${tone} tile-shadow`}>
        <motion.span
          key={text}
          initial={{ rotateX: -80, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="font-heading text-[clamp(1.4rem,7vw,1.9rem)] font-semibold text-cocoa"
        >
          {text}
        </motion.span>
      </div>
      <span className="caps mt-1.5 font-heading text-[0.55rem] text-mauve">{label}</span>
    </div>
  );
}

export function Countdown({ targetISO, labels, doneText }: CountdownProps) {
  const target = new Date(targetISO).getTime();
  const [remaining, setRemaining] = useState(() => diff(target));

  useEffect(() => {
    let id = 0;
    const run = () => {
      window.clearInterval(id);
      setRemaining(diff(target));
      id = window.setInterval(() => setRemaining(diff(target)), 1000);
    };
    const onVisibility = () => {
      if (document.hidden) window.clearInterval(id);
      else run();
    };
    run();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [target]);

  if (remaining === 0) {
    return <p className="gold-text font-script text-4xl">{doneText}</p>;
  }

  const s = Math.floor(remaining / 1000);
  return (
    <div className="flex justify-center gap-2" role="timer">
      <Tile value={Math.floor(s / 86400)} label={labels.days} tone="bg-blush" />
      <Tile value={Math.floor((s % 86400) / 3600)} label={labels.hours} tone="bg-sky" />
      <Tile value={Math.floor((s % 3600) / 60)} label={labels.minutes} tone="bg-mint" />
      <Tile value={s % 60} label={labels.seconds} tone="bg-butter" />
    </div>
  );
}
