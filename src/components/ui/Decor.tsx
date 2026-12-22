import { motion } from 'framer-motion';
import { Art } from './Art';

const FLAG_COLORS = ['#F9D5DD', '#D6E8F5', '#FFE9A8', '#CDE8D9', '#E6DBF3'];

/** Pastel bunting garland, pure SVG so it is always cute even without artwork. */
export function Bunting({ className = '' }: { className?: string }) {
  const flags = Array.from({ length: 9 }, (_, i) => {
    const t = (i + 0.5) / 9;
    const x = t * 430;
    const y = (1 - t) ** 2 * 4 + 2 * (1 - t) * t * 40 + t ** 2 * 4;
    return { x, y, color: FLAG_COLORS[i % FLAG_COLORS.length] as string };
  });
  return (
    <svg viewBox="0 0 430 72" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 4 Q215 76 430 4" fill="none" stroke="#C8A45C" strokeWidth="1.5" />
      {flags.map((f, i) => (
        <polygon
          key={i}
          points={`${f.x - 17},${f.y} ${f.x + 17},${f.y} ${f.x},${f.y + 36}`}
          fill={f.color}
          stroke="#C8A45C"
          strokeWidth="0.8"
        />
      ))}
    </svg>
  );
}

export function BalloonShape({ color, className = '' }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 60 110" className={className} aria-hidden="true">
      <path d="M30 2 C52 2 58 24 54 40 C50 58 38 66 30 70 C22 66 10 58 6 40 C2 24 8 2 30 2Z" fill={color} />
      <ellipse cx="20" cy="22" rx="6" ry="10" fill="#fff" opacity="0.45" />
      <path d="M26 70 L34 70 L30 76Z" fill={color} />
      <path d="M30 76 C24 88 36 96 30 108" fill="none" stroke="#C8A45C" strokeWidth="1.2" />
    </svg>
  );
}

export function CloudShape({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 100" className={className} aria-hidden="true">
      <path
        d="M40 88 C16 88 8 62 30 54 C28 30 58 22 72 38 C80 14 120 12 128 40 C152 28 178 48 164 70 C176 80 168 88 152 88Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
    </svg>
  );
}

/** Cloud artwork with a drawn-cloud fallback. Pass size and position through className. */
export function CloudArt({ src, className = '' }: { src: string; className?: string }) {
  return (
    <Art src={src} className={`pointer-events-none ${className}`} fallback={<CloudShape className="h-full w-full" />} />
  );
}

export function TeddyHead({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="24" cy="26" r="16" fill="#E9C7A0" />
      <circle cx="96" cy="26" r="16" fill="#E9C7A0" />
      <circle cx="24" cy="26" r="8" fill="#F4A9B5" />
      <circle cx="96" cy="26" r="8" fill="#F4A9B5" />
      <circle cx="60" cy="62" r="46" fill="#F0D2AE" />
      <ellipse cx="60" cy="76" rx="20" ry="15" fill="#FFF1DC" />
      <circle cx="43" cy="56" r="5" fill="#5B4040" />
      <circle cx="77" cy="56" r="5" fill="#5B4040" />
      <circle cx="44.5" cy="54.5" r="1.6" fill="#fff" />
      <circle cx="78.5" cy="54.5" r="1.6" fill="#fff" />
      <ellipse cx="60" cy="70" rx="6" ry="4.5" fill="#5B4040" />
      <path d="M60 74 Q60 82 52 82 M60 74 Q60 82 68 82" fill="none" stroke="#5B4040" strokeWidth="2" strokeLinecap="round" />
      <circle cx="34" cy="70" r="6" fill="#F9C9D2" opacity="0.8" />
      <circle cx="86" cy="70" r="6" fill="#F9C9D2" opacity="0.8" />
      <path d="M44 108 L60 100 L76 108 L76 118 L60 112 L44 118Z" fill="#EFA9B8" stroke="#C8A45C" strokeWidth="1" />
    </svg>
  );
}

export function Footprints({ className = '' }: { className?: string }) {
  const foot = (x: number, y: number, rot: number) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} fill="#EFA9B8">
      <ellipse cx="0" cy="0" rx="7" ry="10" />
      {[-8, -4, 0, 4, 8].map((dx, i) => (
        <circle key={dx} cx={dx} cy={-14 - (i === 0 || i === 4 ? 0 : 2)} r={2.2} />
      ))}
    </g>
  );
  return (
    <svg viewBox="0 0 70 60" className={className} aria-hidden="true">
      {foot(20, 40, -10)}
      {foot(48, 30, 10)}
    </svg>
  );
}

const TWINKLES = [
  { top: '8%', left: '10%', d: 0 },
  { top: '16%', left: '86%', d: 0.6 },
  { top: '34%', left: '4%', d: 1.1 },
  { top: '46%', left: '93%', d: 0.3 },
  { top: '62%', left: '8%', d: 1.5 },
  { top: '74%', left: '90%', d: 0.9 },
];

/** Gold sparkles that twinkle with opacity only. Mount only while visible. */
export function Twinkles() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {TWINKLES.map((s, i) => (
        <motion.span
          key={i}
          className="absolute text-lg text-gold"
          style={{ top: s.top, left: s.left }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.15, 0.8] }}
          transition={{ duration: 3, repeat: Infinity, delay: s.d }}
        >
          ✦
        </motion.span>
      ))}
    </div>
  );
}
