import { motion, useReducedMotion } from 'framer-motion';
import { Hand } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET, type BalloonColor } from '../../data/assets';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { BalloonShape, Bunting, CloudArt, TeddyHead } from '../ui/Decor';

type Phase = 'idle' | 'wiggle' | 'lid' | 'pop' | 'enter' | 'done';
const ORDER: Phase[] = ['idle', 'wiggle', 'lid', 'pop', 'enter', 'done'];
const EASE = [0.22, 1, 0.36, 1] as const;

const BALLOONS: { color: BalloonColor; fill: string; x: number; sway: number; delay: number }[] = [
  { color: 'pink', fill: '#F4B6C2', x: -70, sway: 18, delay: 0 },
  { color: 'blue', fill: '#A9CDE8', x: 60, sway: -16, delay: 0.1 },
  { color: 'yellow', fill: '#FFE08A', x: -20, sway: 14, delay: 0.2 },
  { color: 'mint', fill: '#BFE3CF', x: 90, sway: -12, delay: 0.3 },
  { color: 'lilac', fill: '#D9C8F0', x: -100, sway: 12, delay: 0.4 },
];

interface CoverProps {
  onOpenStart: () => void;
  onBurst: () => void;
  onEnter: () => void;
  onComplete: () => void;
}

export function CoverSection({ onOpenStart, onBurst, onEnter, onComplete }: CoverProps) {
  const { t } = useInvite();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<number[]>([]);
  const reached = (p: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(p);

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    },
    [],
  );

  const at = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const open = useCallback(() => {
    if (phase !== 'idle') return;
    onOpenStart();
    if (reduced) {
      setPhase('enter');
      onEnter();
      at(500, () => {
        setPhase('done');
        onComplete();
      });
      return;
    }
    setPhase('wiggle');
    at(500, () => setPhase('lid'));
    at(1100, () => setPhase('pop'));
    at(1300, onBurst);
    at(2700, () => {
      setPhase('enter');
      onEnter();
    });
    at(3800, () => {
      setPhase('done');
      onComplete();
    });
  }, [phase, reduced, onOpenStart, onBurst, onEnter, onComplete, at]);

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden wash-sky"
      animate={{ opacity: reached('enter') ? 0 : 1 }}
      transition={{ duration: 1, delay: reached('enter') ? 0.1 : 0 }}
      style={{ pointerEvents: reached('enter') ? 'none' : 'auto' }}
    >
      <div className="relative mx-auto h-full w-full max-w-[430px] overflow-hidden">
        <Art src={ASSET.bgCover} className={BG_CLASS} imgClassName={BG_IMG} eager />

        {/* always-on cute base decor */}
        <Bunting className="pointer-events-none absolute inset-x-0 top-0 h-[72px] w-full" />
        <CloudArt src={ASSET.cloud1} className="absolute -left-8 bottom-[5%] aspect-[8/5] w-[56%]" />
        <CloudArt src={ASSET.cloud2} className="absolute -right-10 bottom-[1%] aspect-[8/5] w-[62%]" />

        <motion.div
          className="relative flex h-full flex-col items-center justify-center px-4 pt-10"
          animate={reached('enter') ? { scale: 1.6, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="mb-5 flex flex-col items-center">
            <Art
              src={ASSET.monogram}
              className="relative h-24 w-24"
              eager
              fallback={
                <div className="absolute inset-0 flex items-center justify-center rounded-full border border-gold bg-ivory/90">
                  <span className="gold-text font-script text-4xl">{t.monogram}</span>
                </div>
              }
            />
            <div className="mt-3 flex items-center gap-3 rounded-full bg-ivory/70 px-3 py-1">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold" />
              <p className="caps font-heading text-[0.7rem] font-semibold text-goldDark">{t.ui.youAreInvited}</p>
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold" />
            </div>
          </div>

          <button type="button" onClick={open} aria-label={t.ui.tapToOpen} className="relative w-[min(72vw,300px,34svh)] focus:outline-none">
            <div className="relative w-full" style={{ aspectRatio: '1 / 1.15' }}>
              {/* teddy hiding inside the box */}
              <motion.div
                className="absolute left-[24%] right-[24%] top-[18%] z-10 aspect-square"
                initial={{ y: '58%' }}
                animate={reached('pop') ? { y: '-25%', rotate: [0, -3, 3, 0] } : { y: '58%' }}
                transition={{ duration: 0.9, ease: [0.34, 1.4, 0.64, 1] }}
              >
                <Art src={ASSET.teddyPeek} className="absolute inset-0" fallback={<TeddyHead className="absolute inset-0 h-full w-full" />} eager />
              </motion.div>

              {/* box body */}
              <Art
                src={ASSET.giftBox}
                className="absolute inset-x-[6%] bottom-0 top-[40%] z-20 drop-shadow-[0_14px_20px_rgba(201,138,146,0.3)]"
                fallback={
                  <div className="absolute inset-0 overflow-hidden rounded-2xl border border-gold/70 bg-gradient-to-b from-[#F9D5DD] to-[#F4B6C2]">
                    <div className="absolute inset-y-0 left-1/2 w-[18%] -translate-x-1/2 bg-gradient-to-r from-butter via-[#FFF4C9] to-butter" />
                  </div>
                }
                eager
              />

              {/* lid with bow */}
              <motion.div
                className="absolute inset-x-[2%] top-[35%] z-30 h-[20%]"
                animate={
                  reached('lid')
                    ? { y: '-170%', rotate: -12, opacity: 0 }
                    : phase === 'wiggle'
                      ? { rotate: [0, -3, 3, -2, 0], y: 0, opacity: 1 }
                      : { rotate: 0, y: [0, -3, 0], opacity: 1 }
                }
                transition={
                  reached('lid')
                    ? { duration: 0.8, ease: EASE }
                    : phase === 'wiggle'
                      ? { duration: 0.5 }
                      : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <Art
                  src={ASSET.giftLid}
                  className="absolute inset-0"
                  fallback={
                    <div className="absolute inset-0 rounded-xl border border-gold/70 bg-gradient-to-b from-[#FBE0E6] to-[#F4B6C2]">
                      <div className="absolute inset-y-0 left-1/2 w-[18%] -translate-x-1/2 bg-butter" />
                      <div className="absolute -top-5 left-1/2 flex -translate-x-1/2 gap-1">
                        <span className="h-7 w-9 -rotate-[20deg] rounded-full border border-gold/70 bg-butter" />
                        <span className="h-7 w-9 rotate-[20deg] rounded-full border border-gold/70 bg-butter" />
                      </div>
                    </div>
                  }
                  eager
                />
              </motion.div>

              {/* balloons float up from the box */}
              {reached('pop') &&
                !reduced &&
                BALLOONS.map((b) => (
                  <motion.div
                    key={b.color}
                    className="absolute left-1/2 top-[34%] z-[5] aspect-[6/11] w-[24%]"
                    style={{ marginLeft: '-12%' }}
                    initial={{ y: 0, x: 0, scale: 0.5, opacity: 0 }}
                    animate={{ y: '-120vh', x: [0, b.x, b.x + b.sway, b.x], scale: 1, opacity: 1 }}
                    transition={{ duration: 2.6, delay: b.delay, ease: 'easeOut' }}
                  >
                    <Art
                      src={ASSET.balloons[b.color]}
                      className="absolute inset-0"
                      fallback={<BalloonShape color={b.fill} className="absolute inset-0 h-full w-full" />}
                    />
                  </motion.div>
                ))}
            </div>
          </button>

          <motion.div
            className="mt-5 flex flex-col items-center gap-2"
            animate={{ opacity: phase === 'idle' ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="pill-button pointer-events-none caps">{t.ui.tapToOpen}</span>
            <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
              <Hand size={20} className="text-goldDark" aria-hidden="true" />
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
