import { MotionConfig } from 'framer-motion';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { GlobalControls } from './components/layout/GlobalControls';
import { MobileShell } from './components/layout/MobileShell';
import { SectionSkeleton } from './components/layout/SectionSkeleton';
import { CoverSection } from './components/sections/CoverSection';
import { HeroSection } from './components/sections/HeroSection';
import { Preloader } from './components/sections/Preloader';
import { ParticleCanvas, type ParticleHandle } from './components/ui/ParticleCanvas';
import { AudioProvider, useAudio } from './context/AudioProvider';
import { LanguageProvider } from './context/LanguageProvider';
import { useFitSections } from './hooks/useFitSections';

const ParentsSection = lazy(() => import('./components/sections/ParentsSection'));
const FamilySection = lazy(() => import('./components/sections/FamilySection'));
const RevealSection = lazy(() => import('./components/sections/RevealSection'));
const EventsSection = lazy(() => import('./components/sections/EventsSection'));
const WishesSection = lazy(() => import('./components/sections/WishesSection'));
const ClosingSection = lazy(() => import('./components/sections/ClosingSection'));

function InviteExperience() {
  const { startMusic } = useAudio();
  useFitSections();
  const particles = useRef<ParticleHandle | null>(null);
  const [preloaded, setPreloaded] = useState(false);
  const [entered, setEntered] = useState(false);
  const [coverDone, setCoverDone] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = coverDone ? '' : 'hidden';
    if (!coverDone) window.scrollTo(0, 0);
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [coverDone]);

  const coverBurst = useCallback(
    () => particles.current?.burst({ x: 0.5, y: 0.5, count: 50, kinds: ['petal', 'spark', 'star'] }),
    [],
  );
  const shower = useCallback(
    () => particles.current?.burst({ x: 0.5, y: 0, count: 90, kinds: ['petal', 'spark', 'star', 'heart'], shower: true }),
    [],
  );
  const finale = useCallback(
    () => particles.current?.burst({ x: 0.5, y: 0, count: 30, kinds: ['petal', 'spark'], shower: true }),
    [],
  );
  const spark = useCallback((x: number, y: number) => particles.current?.spark(x, y), []);
  const ambient = useCallback((on: boolean) => particles.current?.ambient(on, ['petal', 'spark'], 16), []);
  const onEnter = useCallback(() => {
    window.scrollTo(0, 0);
    setEntered(true);
  }, []);
  const onComplete = useCallback(() => setCoverDone(true), []);

  return (
    <>
      <ParticleCanvas ref={particles} />
      <GlobalControls visible={coverDone} />
      {!preloaded && <Preloader onComplete={() => setPreloaded(true)} />}
      {!coverDone && preloaded && (
        <CoverSection onOpenStart={startMusic} onBurst={coverBurst} onEnter={onEnter} onComplete={onComplete} />
      )}

      <MobileShell>
        <HeroSection active={entered} onAmbient={ambient} />
        <Suspense fallback={<SectionSkeleton />}>
          <ParentsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <FamilySection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <RevealSection onShower={shower} onSpark={spark} />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <EventsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <WishesSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ClosingSection onShower={finale} />
        </Suspense>
      </MobileShell>
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AudioProvider>
          <InviteExperience />
        </AudioProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
