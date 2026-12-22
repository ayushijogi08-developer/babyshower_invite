import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { useInView } from '../../hooks/useInView';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { Footprints } from '../ui/Decor';
import { GoldDivider } from '../ui/GoldDivider';

interface PortraitProps {
  src: string;
  initial: string;
  name: string;
  role: string;
  facts: string[];
  tone: string;
}

function Portrait({ src, initial, name, role, facts, tone }: PortraitProps) {
  return (
    <div className="flex flex-1 flex-col items-center text-center">
      <div className={`relative aspect-[3/4] w-full overflow-hidden border border-gold ${tone}`} style={{ borderRadius: '999px 999px 18px 18px' }}>
        <Art
          src={src}
          className="absolute inset-0"
          imgClassName="h-full w-full object-cover"
          fallback={
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="gold-text font-script text-6xl">{initial}</span>
            </div>
          }
        />
      </div>
      <h3 className="mt-2 font-heading text-lg font-semibold text-cocoa">{name}</h3>
      <p className="caps font-heading text-[0.58rem] font-semibold text-deepRose">{role}</p>
      <ul className="mt-1.5 space-y-0.5">
        {facts.map((f) => (
          <li key={f} className="text-[0.98rem] leading-tight text-mauve">
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ParentsSection() {
  const { t } = useInvite();
  const p = t.parents;
  const ref = useRef<HTMLElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const barInView = useInView(barRef, true, 0.6);
  useScrollReveal(ref);

  return (
    <section ref={ref} className="section wash-lilac">
      <Art src={ASSET.bgParents} className={BG_CLASS} imgClassName={BG_IMG} />

      <div className="relative z-10 w-full max-w-[360px] text-center">
        <div data-reveal style={{ visibility: 'hidden' }}>
          <h2 className="gold-text font-script text-[2.6rem] leading-tight">{p.heading}</h2>
          <p className="font-body text-lg italic text-mauve">{p.subheading}</p>
          <GoldDivider className="my-2" />
        </div>

        <div className="mt-3 flex gap-3">
          <div data-reveal-x="-1" className="flex flex-1" style={{ visibility: 'hidden' }}>
            <Portrait src={ASSET.momPortrait} initial={t.mother.charAt(0)} name={t.mother} role={p.momRole} facts={p.momFacts} tone="bg-blush" />
          </div>
          <div data-reveal-x="1" className="flex flex-1" style={{ visibility: 'hidden' }}>
            <Portrait src={ASSET.dadPortrait} initial={t.father.charAt(0)} name={t.father} role={p.dadRole} facts={p.dadFacts} tone="bg-sky" />
          </div>
        </div>

        <div data-reveal className="paper-card mt-7 px-5 py-5" style={{ visibility: 'hidden' }}>
          <div className="flex items-center justify-center gap-2">
            <Footprints className="h-9 w-9" />
            <h3 className="font-heading text-xl font-semibold text-cocoa">{p.babyTitle}</h3>
          </div>
          <p className="mt-1 text-[1.02rem] text-mauve">{p.babyStatus}</p>
          <div ref={barRef} className="mx-auto mt-3 h-3 w-full overflow-hidden rounded-full border border-gold/70 bg-ivory">
            <motion.div
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-rose via-butter to-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: barInView ? p.progress / 100 : 0 }}
              transition={{ duration: 2, ease: 'easeOut' }}
            />
          </div>
          <p className="caps mt-1 font-heading text-[0.6rem] text-goldDark">{p.progress}%</p>
          <p className="mt-2 font-heading text-sm font-semibold text-cocoa">{p.eta}</p>
          <p className="text-[1.02rem] italic text-mauve">{p.surprise}</p>
        </div>
      </div>
    </section>
  );
}
