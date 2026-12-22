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
import { invite, type InviteContent, type Locale } from '../data/invite';

interface LanguageValue {
  t: InviteContent;
  lang: Locale;
  fading: boolean;
  setLang: (next: Locale) => void;
}

const STORAGE_KEY = 'invite-lang';
const LanguageContext = createContext<LanguageValue | null>(null);

function initialLang(): Locale {
  const fromQuery = new URLSearchParams(window.location.search).get('lang');
  if (fromQuery === 'mr' || fromQuery === 'en') return fromQuery;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'mr' || stored === 'en') return stored;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>(initialLang);
  const [fading, setFading] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle('lang-mr', lang === 'mr');
    document.title = invite[lang].meta.title;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const setLang = useCallback(
    (next: Locale) => {
      if (next === lang) return;
      setFading(true);
      timer.current = window.setTimeout(() => {
        setLangState(next);
        setFading(false);
      }, 200);
    },
    [lang],
  );

  const value = useMemo(
    () => ({ t: invite[lang], lang, fading, setLang }),
    [lang, fading, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useInvite(): LanguageValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useInvite must be used inside LanguageProvider');
  return ctx;
}
