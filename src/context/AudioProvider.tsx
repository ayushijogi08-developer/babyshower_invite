import { ASSET } from '../data/assets';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

interface AudioValue {
  muted: boolean;
  startMusic: () => void;
  toggleMute: () => void;
}

const TARGET_VOLUME = 0.5;
const AudioContext = createContext<AudioValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mutedRef = useRef(false);
  const rafRef = useRef(0);

  const fadeTo = useCallback((to: number, ms: number, done?: () => void) => {
    cancelAnimationFrame(rafRef.current);
    const audio = audioRef.current;
    if (!audio) return;
    const from = audio.volume;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - t0) / ms, 1);
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * p));
      if (p < 1) rafRef.current = requestAnimationFrame(step);
      else done?.();
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  const startMusic = useCallback(() => {
    if (audioRef.current) return;
    const audio = new Audio(ASSET.lullaby);
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;
    audio
      .play()
      .then(() => {
        if (!mutedRef.current) fadeTo(TARGET_VOLUME, 1500);
        else audio.pause();
      })
      .catch(() => {
        /* autoplay blocked or file missing: stay silent */
      });
  }, [fadeTo]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    if (!audio) return;
    if (next) {
      fadeTo(0, 400, () => audio.pause());
    } else {
      void audio.play().catch(() => undefined);
      fadeTo(TARGET_VOLUME, 400);
    }
  }, [fadeTo]);

  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) audio.pause();
      else if (!mutedRef.current) void audio.play().catch(() => undefined);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const value = useMemo(() => ({ muted, startMusic, toggleMute }), [muted, startMusic, toggleMute]);
  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useAudio(): AudioValue {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider');
  return ctx;
}
