import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveals every child marked with data-reveal (fade + rise) or data-reveal-x="-1|1"
 * (fade + slide from the side) once, when it scrolls into view. Transform + opacity only.
 */
export function useScrollReveal(ref: RefObject<HTMLElement>): void {
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal], [data-reveal-x]');
      items.forEach((el) => {
        if (reduced) {
          gsap.set(el, { autoAlpha: 1 });
          return;
        }
        const dir = Number(el.dataset.revealX ?? 0);
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: dir ? 0 : 28, x: dir * 30 },
          {
            autoAlpha: 1,
            y: 0,
            x: 0,
            duration: 0.85,
            ease: 'power2.out',
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [ref]);
}
