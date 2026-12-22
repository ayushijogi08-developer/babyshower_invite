import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { useInView } from '../../hooks/useInView';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { BalloonShape, CloudArt, TeddyHead, Twinkles } from '../ui/Decor';
import { GoldDivider } from '../ui/GoldDivider';

export default function ClosingSection({ onShower }: { onShower: () => void }) {
  const { t } = useInvite();
  const c = t.closing;
  const ref = useRef<HTMLElement | null>(null);
  const fired = useRef(false);
  const inView = useInView(ref, false, 0.4);

  useEffect(() => {
    if (inView && !fired.current) {
      fired.current = true;
      onShower();
    }
  }, [inView, onShower]);

  const words = c.line.split(' ');

  return (
    <section ref={ref} className="section wash-lilac">
      <Art src={ASSET.bgClosing} className={BG_CLASS} imgClassName={BG_IMG} />
      <CloudArt src={ASSET.cloud1} className="absolute -left-10 bottom-[3%] aspect-[8/5] w-[56%]" />
      <CloudArt src={ASSET.cloud2} className="absolute -right-10 bottom-[9%] aspect-[8/5] w-[52%]" />

      {inView && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Twinkles />
          <motion.div
            className="absolute top-[3%] z-20 aspect-[4/3] w-[30%]"
            initial={{ x: '-130%' }}
            animate={{ x: ['-130%', '380%'], y: [0, -8, 0, 8, 0] }}
            transition={{
              x: { duration: 18, repeat: Infinity, repeatDelay: 3, ease: 'linear' },
              y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <Art src={ASSET.stork} className="absolute inset-0" />
          </motion.div>
          <motion.div
            className="absolute right-[8%] top-[5%] aspect-square w-[22%]"
            animate={{ opacity: [0.85, 1, 0.85], rotate: [-3, 3, -3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Art src={ASSET.moonSoft} className="absolute inset-0" />
          </motion.div>
          <motion.div
            className="absolute bottom-[8%] left-[5%] aspect-[6/11] w-[12%]"
            animate={{ y: [0, -16, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Art src={ASSET.balloons.pink} className="absolute inset-0" fallback={<BalloonShape color="#F4B6C2" className="absolute inset-0 h-full w-full" />} />
          </motion.div>
          <motion.div
            className="absolute bottom-[12%] right-[5%] aspect-[6/11] w-[12%]"
            animate={{ y: [0, -18, 0], rotate: [3, -3, 3] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <Art src={ASSET.balloons.blue} className="absolute inset-0" fallback={<BalloonShape color="#A9CDE8" className="absolute inset-0 h-full w-full" />} />
          </motion.div>
        </div>
      )}

      <div className="paper-card relative z-10 flex w-full max-w-[340px] flex-col items-center px-6 pb-9 pt-6 text-center">
        <motion.div
          className="mb-1 aspect-[4/3] w-[62%]"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: [0, -6, 0] } : { opacity: 0, y: 20 }}
          transition={{ opacity: { duration: 0.8 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
        >
          <Art
            src={ASSET.babySleeping}
            className="relative h-full w-full"
            fallback={<TeddyHead className="mx-auto h-full w-[60%]" />}
          />
        </motion.div>

        <motion.h2
          className="gold-text font-script text-6xl"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          {c.thankYou}
        </motion.h2>

        <GoldDivider className="my-3" />

        <p className="font-body text-[1.35rem] italic leading-snug text-cocoa">
          {words.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              className="mr-[0.3em] inline-block"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.6, delay: 0.7 + i * 0.15 }}
            >
              {word}
            </motion.span>
          ))}
        </p>

        <svg viewBox="0 0 200 40" className="mt-4 h-10 w-48" aria-hidden="true">
          <motion.path
            d="M6 28 C 30 6, 44 38, 62 18 S 92 4, 104 24 S 140 36, 160 14 S 184 18, 194 22"
            fill="none"
            stroke="#C8A45C"
            strokeWidth="1.8"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: inView ? 0 : 1 }}
            transition={{ duration: 2, delay: 1.6, ease: 'easeInOut' }}
          />
        </svg>
        <motion.p
          className="gold-text font-script text-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 2.4 }}
        >
          {c.signature}
        </motion.p>
        <p className="caps mt-5 font-heading text-[0.6rem] text-mauve">{c.madeWithLove}</p>
      </div>
    </section>
  );
}
