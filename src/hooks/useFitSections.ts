import { useEffect } from 'react';

const MIN_SCALE = 0.5;

function findTarget(section: HTMLElement): HTMLElement | null {
  const found = Array.from(section.children).find(
    (child) => child.classList.contains('z-10') && child.classList.contains('relative'),
  );
  return (found as HTMLElement | undefined) ?? null;
}

function fit(section: HTMLElement): void {
  const target = findTarget(section);
  if (!target) return;

  const cs = window.getComputedStyle(section);
  const padding = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);

  let others = 0;
  Array.from(section.children).forEach((child) => {
    if (child === target) return;
    const position = window.getComputedStyle(child).position;
    if (position === 'absolute' || position === 'fixed') return;
    others += (child as HTMLElement).offsetHeight;
  });

  const natural = target.offsetHeight;
  if (natural === 0) return;
  const available = window.innerHeight - padding - others;
  const scale = Math.max(MIN_SCALE, Math.min(1, available / natural));

  target.style.transformOrigin = 'top center';
  target.style.scale = String(scale);
  target.style.marginBottom = `${-(natural * (1 - scale))}px`;
}

export function useFitSections(): void {
  useEffect(() => {
    const seen = new WeakSet<Element>();
    let raf = 0;

    const run = () => {
      raf = 0;
      document.querySelectorAll<HTMLElement>('main section').forEach((section) => {
        const target = findTarget(section);
        if (target && !seen.has(target)) {
          seen.add(target);
          resizeObserver.observe(target);
        }
        fit(section);
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };

    const resizeObserver = new ResizeObserver(schedule);
    const mutationObserver = new MutationObserver(schedule);
    const main = document.querySelector('main');
    if (main) mutationObserver.observe(main, { childList: true, subtree: true });

    window.addEventListener('resize', schedule);
    window.addEventListener('orientationchange', schedule);
    void document.fonts.ready.then(schedule);
    schedule();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('orientationchange', schedule);
    };
  }, []);
}
