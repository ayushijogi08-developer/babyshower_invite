import { motion } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { useInView } from '../../hooks/useInView';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { BalloonShape, Bunting, CloudArt, TeddyHead, Twinkles } from '../ui/Decor';
import { GoldDivider } from '../ui/GoldDivider';

interface HeroProps {
  active: boolean;
  onAmbient: (on: boolean) => void;
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function HeroSection({ active, onAmbient }: HeroProps) {
  const { t } = useInvite();
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref);
  const live = inView && active;

  useEffect(() => {
    onAmbient(live);
  }, [live, onAmbient]);

  const state = (delay: number) =>
    active ? rise(delay) : { initial: { opacity: 0, y: 18 }, animate: { opacity: 0, y: 18 } };

  return (
    <section ref={ref} className="section wash-sky !justify-center !pb-4 !pt-[76px]" aria-label={t.tagline}>
      <Art src={ASSET.bgHero} className={BG_CLASS} imgClassName={BG_IMG} eager />
      <Bunting className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[72px] w-full" />
      <CloudArt src={ASSET.cloud1} className="absolute -left-10 top-[20%] aspect-[8/5] w-[46%] opacity-90" />
      <CloudArt src={ASSET.cloud2} className="absolute -right-12 top-[46%] aspect-[8/5] w-[52%] opacity-90" />

      {live && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Twinkles />
          <motion.div
            className="absolute right-[4%] top-[9%] aspect-square w-[20%]"
            animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Art src={ASSET.moonSoft} className="absolute inset-0" />
          </motion.div>
          <motion.div
            className="absolute top-[6%] z-20 aspect-[4/3] w-[34%]"
            initial={{ x: '-130%' }}
            animate={{ x: ['-130%', '340%'], y: [0, -10, 0, 10, 0] }}
            transition={{
              x: { duration: 16, repeat: Infinity, repeatDelay: 2, ease: 'linear' },
              y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <Art src={ASSET.stork} className="absolute inset-0" />
          </motion.div>
          {(
            [
              { key: 'pink', fill: '#F4B6C2', side: { left: '1%' }, top: '42%' },
              { key: 'blue', fill: '#A9CDE8', side: { right: '1%' }, top: '30%' },
              { key: 'yellow', fill: '#FFE08A', side: { left: '3%' }, top: '68%' },
            ] as const
          ).map((b, i) => (
            <motion.div
              key={b.key}
              className="absolute aspect-[6/11] w-[13%]"
              style={{ ...b.side, top: b.top }}
              animate={{ y: [0, -20, 0], rotate: [-3, 3, -3] }}
              transition={{ duration: 6 + i * 1.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
            >
              <Art
                src={ASSET.balloons[b.key]}
                className="absolute inset-0"
                fallback={<BalloonShape color={b.fill} className="absolute inset-0 h-full w-full" />}
              />
            </motion.div>
          ))}
        </div>
      )}

      <div className="paper-card arch-card relative z-10 flex w-full max-w-[350px] flex-col items-center px-5 pb-5 pt-9 text-center">
        <motion.div {...state(0.1)} className="relative mb-1 h-[76px] w-[76px]">
          <Art
            src={ASSET.monogram}
            className="absolute inset-0"
            eager
            fallback={
              <div className="absolute inset-0 flex items-center justify-center rounded-full border border-gold bg-ivory">
                <span className="gold-text font-script text-2xl">{t.monogram}</span>
              </div>
            }
          />
        </motion.div>

        <motion.p {...state(0.4)} className="caps font-heading text-[0.66rem] text-goldDark">
          {t.eyebrow}
        </motion.p>

        <motion.div {...state(0.65)} className="relative mx-auto mt-1 aspect-[4/5] h-[clamp(130px,27svh,300px)]">
          <Art
            src={ASSET.couple}
            className="absolute inset-0"
            fallback={
              <div className="absolute inset-0 flex items-center justify-center rounded-[40%] bg-gradient-to-b from-blush to-peach">
                <Heart size={72} className="fill-rose text-deepRose" />
              </div>
            }
            eager
          />
          {live && (
            <motion.span
              className="absolute -top-2 left-1/2 text-deepRose"
              animate={{ y: [0, -10, 0], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              aria-hidden="true"
            >
              <Heart size={22} className="-translate-x-1/2 fill-rose" />
            </motion.span>
          )}
        </motion.div>

        <motion.h1 {...state(0.95)} className="mt-1 leading-none">
          <span className={`sweep ${live ? '' : 'sweep-paused'}`}>
            <span className="gold-text font-script text-[clamp(2.7rem,13.5vw,3.5rem)]">
              {t.father} &amp; {t.mother}
            </span>
          </span>
          <span className="sr-only"> {t.surname}</span>
        </motion.h1>

        <motion.p {...state(1.15)} className="mt-1 font-body text-xl italic text-mauve">
          {t.expecting}
        </motion.p>
        <motion.div {...state(1.3)} className="w-full">
          <GoldDivider className="my-2" />
        </motion.div>
        <motion.p {...state(1.4)} className="caps font-heading text-sm font-semibold text-cocoa">
          {t.tagline}
        </motion.p>
        <motion.p
          {...state(1.6)}
          className="mt-3 rounded-full border border-gold bg-butter/60 px-4 py-2 font-heading text-xs font-semibold text-goldDark"
        >
          {t.heroDate}
        </motion.p>
      </div>

      <div className="pointer-events-none absolute bottom-[2%] left-[1%] z-20 aspect-square w-[24%]" aria-hidden="true">
        <Art src={ASSET.teddySit} className="absolute inset-0" fallback={<TeddyHead className="absolute inset-0 h-full w-full" />} />
      </div>

      <motion.div
        className="mt-3 flex flex-col items-center text-goldDark [@media(max-height:700px)]:hidden"
        animate={{ y: [0, 6, 0], opacity: active ? 1 : 0 }}
        transition={{ y: { duration: 1.8, repeat: Infinity }, opacity: { duration: 0.6, delay: 2 } }}
        aria-hidden="true"
      >
        <span className="caps font-heading text-[0.6rem]">{t.scrollHint}</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
