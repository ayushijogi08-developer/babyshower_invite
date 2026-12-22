import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useRef, useState } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { ASSET } from '../../data/assets';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { GoldDivider } from '../ui/GoldDivider';

export default function WishesSection() {
  const { t } = useInvite();
  const w = t.wishes;
  const ref = useRef<HTMLElement | null>(null);
  const [burst, setBurst] = useState(0);
  useScrollReveal(ref);

  const href = `https://wa.me/${t.rsvp.phone}?text=${encodeURIComponent(w.message)}`;

  return (
    <section ref={ref} className="section wash-blush">
      <Art src={ASSET.bgWishes} className={BG_CLASS} imgClassName={BG_IMG} />

      <div data-reveal className="paper-card relative z-10 w-full max-w-[340px] px-6 py-10 text-center" style={{ visibility: 'hidden' }}>
        <Art src={ASSET.bunnySit} className="mx-auto mb-1 aspect-square w-[34%]" fallback={<Heart className="mx-auto fill-rose text-deepRose" size={36} aria-hidden="true" />} />
        <h2 className="gold-text mt-3 font-heading text-2xl font-semibold leading-snug">{w.heading}</h2>
        <GoldDivider className="my-3" />
        <p className="font-body text-[1.2rem] italic leading-relaxed text-cocoa">{w.text}</p>

        <div className="relative mt-6 flex justify-center">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-button pill-primary"
            onClick={() => setBurst((n) => n + 1)}
          >
            <Heart size={16} aria-hidden="true" />
            {w.button}
          </a>
          {burst > 0 &&
            [0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={`${burst}-${i}`}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 text-deepRose"
                style={{ left: `${30 + i * 10}%` }}
                initial={{ opacity: 1, y: 0, scale: 0.7 }}
                animate={{ opacity: 0, y: -70 - i * 6, scale: 1.1 }}
                transition={{ duration: 1.1, delay: i * 0.12, ease: 'easeOut' }}
              >
                <Heart size={14} className="fill-rose" />
              </motion.span>
            ))}
        </div>
      </div>
    </section>
  );
}
