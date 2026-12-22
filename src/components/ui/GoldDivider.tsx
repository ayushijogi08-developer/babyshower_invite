import { ASSET } from '../../data/assets';
import { Art } from './Art';

export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <Art
      src={ASSET.divider}
      className={`relative mx-auto aspect-[10/1] w-full max-w-[260px] ${className}`}
      fallback={
        <div className="absolute inset-0 flex items-center gap-2">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold" />
          <span className="text-gold">✦</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold" />
        </div>
      }
    />
  );
}
