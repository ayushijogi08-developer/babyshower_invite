import type { ReactNode } from 'react';
import { useInvite } from '../../context/LanguageProvider';

export function MobileShell({ children }: { children: ReactNode }) {
  const { fading } = useInvite();
  return (
    <main
      className="relative mx-auto w-full max-w-[430px] overflow-x-hidden bg-ivory shadow-[0_0_60px_rgba(201,138,146,0.25)] transition-opacity duration-200"
      style={{ opacity: fading ? 0 : 1 }}
    >
      {children}
    </main>
  );
}
