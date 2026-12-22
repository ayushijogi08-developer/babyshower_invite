import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useInvite } from '../../context/LanguageProvider';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function computeTimeLeft(targetISO: string): TimeLeft {
  const target = new Date(targetISO).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, expired: false };
}

interface FlipBlockProps {
  value: number;
  label: string;
  isSeconds?: boolean;
}

function FlipBlock({ value, label, isSeconds = false }: FlipBlockProps) {
  const shouldReduceMotion = useReducedMotion();
  const [displayed, setDisplayed] = useState(value);
  const [phase, setPhase] = useState<'idle' | 'out' | 'in'>('idle');

  useEffect(() => {
    if (value === displayed) return;

    if (shouldReduceMotion) {
      setDisplayed(value);
      return;
    }

    setPhase('out');
    const swapTimer = window.setTimeout(() => {
      setDisplayed(value);
      setPhase('in');
    }, 175);

    const endTimer = window.setTimeout(() => {
      setPhase('idle');
    }, 350);

    return () => {
      window.clearTimeout(swapTimer);
      window.clearTimeout(endTimer);
    };
  }, [displayed, shouldReduceMotion, value]);

  const transformStyle =
    phase === 'out'
      ? 'perspective(460px) rotateX(-90deg)'
      : 'perspective(460px) rotateX(0deg)';

  const transitionStyle =
    phase === 'out' || phase === 'in' ? 'transform 175ms ease-in-out' : 'none';

  return (
    <div className="relative w-[clamp(64px,20vw,82px)] h-[clamp(82px,24vw,98px)] rounded-xl bg-navy/95 border border-gold/80 flex flex-col items-center justify-center px-1 select-none overflow-hidden">
      {/* Centre split line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[42%] h-[1px] bg-gold/30"
      />
      <span
        className={`font-heading font-semibold text-[clamp(32px,9vw,44px)] leading-none text-goldLight tracking-wider ${
          isSeconds ? 'will-change-transform' : ''
        }`}
        style={{
          transform: transformStyle,
          transition: transitionStyle,
        }}
      >
        {String(displayed).padStart(2, '0')}
      </span>
      <span className="mt-2 font-body text-[clamp(10px,2.8vw,11px)] font-normal text-textLight/80 uppercase tracking-[0.18em] leading-none">
        {label}
      </span>
    </div>
  );
}

export function CountdownBlocks() {
  const { t } = useInvite();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(t.reveal.dateISO),
  );

  useEffect(() => {
    setTimeLeft(computeTimeLeft(t.reveal.dateISO));

    let intervalId: number | null = null;

    const tick = () => {
      setTimeLeft(computeTimeLeft(t.reveal.dateISO));
    };

    const start = () => {
      if (intervalId === null && !document.hidden) {
        intervalId = window.setInterval(tick, 1000);
      }
    };

    const stop = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stop();
      } else {
        tick();
        start();
      }
    };

    start();
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [t.reveal.dateISO]);

  if (timeLeft.expired) {
    return (
      <div className="lux-card w-full h-[clamp(82px,24vw,98px)] flex items-center justify-center px-4 text-center">
        <p className="font-heading font-semibold text-xl text-goldLight">
          {t.reveal.todayIsTheDay}
        </p>
      </div>
    );
  }

  return (
    <div
      className="w-full flex items-center justify-center gap-2 sm:gap-3"
      aria-label="Countdown"
    >
      <FlipBlock value={timeLeft.days} label={t.reveal.labels.days} />
      <FlipBlock value={timeLeft.hours} label={t.reveal.labels.hours} />
      <FlipBlock value={timeLeft.minutes} label={t.reveal.labels.minutes} />
      <FlipBlock value={timeLeft.seconds} label={t.reveal.labels.seconds} isSeconds />
    </div>
  );
}
