import { useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ASSET } from '../../data/assets';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { GoldDivider } from '../ui/GoldDivider';

function NameColumn({ title, names }: { title: string; names: string[] }) {
  return (
    <div className="flex-1 px-2">
      <h3 className="caps font-heading text-[0.65rem] font-semibold text-goldDark">{title}</h3>
      <ul className="mt-2 space-y-2">
        {names.map((name) => (
          <li key={name} className="text-[1.05rem] leading-snug text-cocoa">
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FamilySection() {
  const { t } = useInvite();
  const ref = useRef<HTMLElement | null>(null);
  useScrollReveal(ref);
  const f = t.family;

  return (
    <section ref={ref} className="section wash-mint">
      <Art src={ASSET.bgFamily} className={BG_CLASS} imgClassName={BG_IMG} />

      <div className="paper-card relative z-10 w-full max-w-[350px] px-6 pb-9 pt-8 text-center">
        <div data-reveal className="mx-auto mb-2 aspect-[4/3] w-[58%]" style={{ visibility: 'hidden' }}>
          <Art src={ASSET.babySleeping} className="relative h-full w-full" />
        </div>
        <h2
          data-reveal
          className="gold-text caps font-heading text-xl font-semibold"
          style={{ visibility: 'hidden' }}
        >
          {f.heading}
        </h2>
        <div data-reveal style={{ visibility: 'hidden' }}>
          <GoldDivider className="my-3" />
        </div>
        <p
          data-reveal
          className="font-body text-[1.3rem] italic leading-relaxed text-cocoa"
          style={{ visibility: 'hidden' }}
        >
          {f.note}
        </p>

        <div className="relative mt-7 flex text-center">
          <span
            data-reveal
            className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-gold to-transparent"
            style={{ visibility: 'hidden' }}
          />
          <div data-reveal-x="-1" className="flex flex-1" style={{ visibility: 'hidden' }}>
            <NameColumn title={f.maternalTitle} names={f.maternalNames} />
          </div>
          <div data-reveal-x="1" className="flex flex-1" style={{ visibility: 'hidden' }}>
            <NameColumn title={f.paternalTitle} names={f.paternalNames} />
          </div>
        </div>
      </div>
    </section>
  );
}
