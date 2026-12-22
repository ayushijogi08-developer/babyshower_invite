import { AnimatePresence, motion } from 'framer-motion';
import { Languages, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { useAudio } from '../../context/AudioProvider';
import { useInvite } from '../../context/LanguageProvider';

const chip =
  'pointer-events-auto flex h-11 min-w-[44px] items-center justify-center rounded-full border border-gold bg-ivory/90 text-goldDark shadow-[0_4px_14px_rgba(201,138,146,0.25)]';

export function GlobalControls({ visible }: { visible: boolean }) {
  const { lang, setLang, t } = useInvite();
  const { muted, toggleMute } = useAudio();
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-[45]"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      style={{ visibility: visible ? 'visible' : 'hidden' }}
    >
      <div className="relative mx-auto h-full w-full max-w-[430px]">
        <div
          className="absolute right-3 flex items-center gap-2"
          style={{ top: 'max(12px, env(safe-area-inset-top))' }}
        >
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto flex h-11 items-center rounded-full border border-gold bg-ivory/95 p-1 text-sm"
              >
                {(['en', 'mr'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setLang(code);
                      setOpen(false);
                    }}
                    className={`h-9 rounded-full px-3 font-heading text-xs font-semibold ${
                      lang === code ? 'bg-gold text-ivory' : 'text-goldDark'
                    }`}
                  >
                    {code === 'en' ? 'EN' : 'मराठी'}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
          <button type="button" aria-label={t.ui.language} onClick={() => setOpen((v) => !v)} className={chip}>
            <Languages size={20} />
          </button>
        </div>

        <button
          type="button"
          aria-label={muted ? t.ui.unmute : t.ui.mute}
          onClick={toggleMute}
          className={`${chip} absolute right-3`}
          style={{ bottom: 'max(16px, env(safe-area-inset-bottom))' }}
        >
          {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
    </motion.div>
  );
}
