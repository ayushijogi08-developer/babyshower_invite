import { motion } from 'framer-motion';
import { Clock, Hand } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { CloudArt } from '../ui/Decor';
import { Countdown } from '../ui/Countdown';
import { GoldDivider } from '../ui/GoldDivider';

interface RevealProps {
  onShower: () => void;
  onSpark: (x: number, y: number) => void;
}

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.3 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};
const dayVariants = {
  hidden: { opacity: 0, scale: 0.4 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring' as const, stiffness: 140, damping: 11 } },
};
const HEART_D =
  'M0.5,0.95 C0.1,0.65 0.02,0.45 0.02,0.28 C0.02,0.12 0.14,0.03 0.27,0.03 C0.38,0.03 0.46,0.09 0.5,0.18 C0.54,0.09 0.62,0.03 0.73,0.03 C0.86,0.03 0.98,0.12 0.98,0.28 C0.98,0.45 0.9,0.65 0.5,0.95 Z';
const SPARKLES = [
  { top: '-4%', left: '14%', d: 0 },
  { top: '6%', left: '92%', d: 0.5 },
  { top: '46%', left: '-6%', d: 1 },
  { top: '58%', left: '98%', d: 0.3 },
  { top: '88%', left: '24%', d: 0.8 },
  { top: '84%', left: '76%', d: 1.3 },
];

const BRUSH = 28;
const GRID = 24;
const THRESHOLD = 0.5;

function heartPath(w: number, h: number): Path2D {
  const p = new Path2D();
  p.moveTo(0.5 * w, 0.95 * h);
  p.bezierCurveTo(0.1 * w, 0.65 * h, 0.02 * w, 0.45 * h, 0.02 * w, 0.28 * h);
  p.bezierCurveTo(0.02 * w, 0.12 * h, 0.14 * w, 0.03 * h, 0.27 * w, 0.03 * h);
  p.bezierCurveTo(0.38 * w, 0.03 * h, 0.46 * w, 0.09 * h, 0.5 * w, 0.18 * h);
  p.bezierCurveTo(0.54 * w, 0.09 * h, 0.62 * w, 0.03 * h, 0.73 * w, 0.03 * h);
  p.bezierCurveTo(0.86 * w, 0.03 * h, 0.98 * w, 0.12 * h, 0.98 * w, 0.28 * h);
  p.bezierCurveTo(0.98 * w, 0.45 * h, 0.9 * w, 0.65 * h, 0.5 * w, 0.95 * h);
  p.closePath();
  return p;
}

export default function RevealSection({ onShower, onSpark }: RevealProps) {
  const { t } = useInvite();
  const r = t.reveal;
  const boxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const totalOpaque = useRef(1);
  const lastSpark = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const countOpaque = useCallback((): number => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return 0;
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let count = 0;
    for (let gy = 0; gy < GRID; gy += 1) {
      for (let gx = 0; gx < GRID; gx += 1) {
        const px = Math.floor(((gx + 0.5) / GRID) * width);
        const py = Math.floor(((gy + 0.5) / GRID) * height);
        if ((data[(py * width + px) * 4 + 3] ?? 0) > 20) count += 1;
      }
    }
    return count;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !box || !ctx) return undefined;
    const size = box.clientWidth;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const paint = (img: HTMLImageElement | null) => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, size, size);
      if (img) {
        ctx.drawImage(img, 0, 0, size, size);
      } else {
        const heart = heartPath(size, size);
        const g = ctx.createLinearGradient(0, 0, size, size);
        g.addColorStop(0, '#E8B4B8');
        g.addColorStop(0.35, '#FBE3E8');
        g.addColorStop(0.6, '#EBD79B');
        g.addColorStop(1, '#F4B6C2');
        ctx.fillStyle = g;
        ctx.fill(heart);
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        for (let i = 0; i < 70; i += 1) {
          ctx.fillRect(Math.random() * size, Math.random() * size, 1.5, 1.5);
        }
      }
      totalOpaque.current = Math.max(1, countOpaque());
    };

    paint(null);
    const img = new Image();
    img.onload = () => {
      if (!drawing.current) paint(img);
    };
    img.src = ASSET.heartFoil;
    return undefined;
  }, [countOpaque]);

  const reveal = useCallback(() => {
    setRevealed((already) => {
      if (!already) onShower();
      return true;
    });
  }, [onShower]);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const k = e.currentTarget.clientWidth / rect.width;
    return { x: (e.clientX - rect.left) * k, y: (e.clientY - rect.top) * k, rect };
  };

  const scratch = (x: number, y: number) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = BRUSH;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    const from = lastPoint.current ?? { x, y };
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    lastPoint.current = { x, y };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    lastPoint.current = null;
    const p = point(e);
    scratch(p.x, p.y);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || revealed) return;
    const p = point(e);
    scratch(p.x, p.y);
    const now = performance.now();
    if (now - lastSpark.current > 90) {
      lastSpark.current = now;
      const col = document.documentElement.clientWidth;
      const colW = Math.min(col, 430);
      onSpark((e.clientX - (col - colW) / 2) / colW, e.clientY / window.innerHeight);
    }
  };

  const onUp = () => {
    if (!drawing.current) return;
    drawing.current = false;
    lastPoint.current = null;
    const cleared = 1 - countOpaque() / totalOpaque.current;
    if (cleared >= THRESHOLD) reveal();
  };

  return (
    <section className="section wash-sky !py-6">
      <Art src={ASSET.bgReveal} className={BG_CLASS} imgClassName={BG_IMG} />

      <CloudArt src={ASSET.cloud1} className="absolute -left-10 bottom-[2%] aspect-[8/5] w-[50%]" />
      <CloudArt src={ASSET.cloud2} className="absolute -right-10 top-[3%] aspect-[8/5] w-[50%]" />

      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="heartClip" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0.95 C0.1,0.65 0.02,0.45 0.02,0.28 C0.02,0.12 0.14,0.03 0.27,0.03 C0.38,0.03 0.46,0.09 0.5,0.18 C0.54,0.09 0.62,0.03 0.73,0.03 C0.86,0.03 0.98,0.12 0.98,0.28 C0.98,0.45 0.9,0.65 0.5,0.95 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="paper-card relative z-10 flex w-full max-w-[350px] flex-col items-center px-4 pb-6 pt-6 text-center">
        <h2 className="gold-text font-script text-5xl">{r.heading}</h2>
        <GoldDivider className="my-2" />

        <div ref={boxRef} className="relative mt-2 aspect-square w-[min(72vw,300px,30svh)]">
          {/* rotating gold halo behind the heart */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[20%]"
            style={{
              background:
                'conic-gradient(rgba(235,215,155,0) 0deg, rgba(235,215,155,0.6) 35deg, rgba(235,215,155,0) 80deg, rgba(244,182,194,0.55) 135deg, rgba(235,215,155,0) 190deg, rgba(235,215,155,0.6) 245deg, rgba(235,215,155,0) 290deg, rgba(244,182,194,0.55) 335deg, rgba(235,215,155,0) 360deg)',
              WebkitMaskImage: 'radial-gradient(circle, #000 42%, transparent 68%)',
              maskImage: 'radial-gradient(circle, #000 42%, transparent 68%)',
            }}
            initial={false}
            animate={revealed ? { opacity: 1, scale: 1, rotate: 360 } : { opacity: 0, scale: 0.6, rotate: 0 }}
            transition={{
              opacity: { duration: 1 },
              scale: { duration: 1, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 40, repeat: Infinity, ease: 'linear' },
            }}
          />

          {/* heart filled with the date */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#FFFAF2] via-[#FBE3E8] to-[#F4B6C2]"
            style={{ clipPath: 'url(#heartClip)', opacity: revealed ? 1 : 0, transition: 'opacity 0.6s ease' }}
          />

          {/* double gold outline */}
          <svg
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={{ opacity: revealed ? 1 : 0, transition: 'opacity 0.8s ease 0.2s' }}
            aria-hidden="true"
          >
            <path d={HEART_D} fill="none" stroke="#C8A45C" strokeWidth="0.012" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2.5 }} />
            <path
              d={HEART_D}
              fill="none"
              stroke="#C8A45C"
              strokeDasharray="0.012 0.02"
              transform="translate(0.5 0.5) scale(0.9) translate(-0.5 -0.5)"
              style={{ strokeWidth: 1.2, vectorEffect: 'non-scaling-stroke' }}
            />
          </svg>

          {/* the date, revealed line by line */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center pb-[4%] pt-[6%] text-center"
            variants={listVariants}
            initial="hidden"
            animate={revealed ? 'show' : 'hidden'}
          >
            <motion.span variants={itemVariants} className="caps flex items-center gap-1.5 font-heading text-[0.62rem] font-semibold text-goldDark">
              <span className="h-px w-4 bg-gold" />
              {r.weekday}
              <span className="h-px w-4 bg-gold" />
            </motion.span>
            <motion.span
              variants={dayVariants}
              className="gold-text font-heading text-[clamp(4rem,22vw,5.6rem)] font-semibold leading-none drop-shadow-[0_2px_0_rgba(255,255,255,0.7)]"
            >
              {r.day}
            </motion.span>
            <motion.span variants={itemVariants} className="caps font-heading text-[0.72rem] font-semibold text-cocoa">
              {r.monthYear}
            </motion.span>
            <motion.span variants={itemVariants} className="mt-1 text-sm text-deepRose" aria-hidden="true">
              ♥
            </motion.span>
          </motion.div>

          {/* sparkles around the heart */}
          {revealed &&
            SPARKLES.map((sp, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute text-lg text-gold"
                style={{ top: sp.top, left: sp.left }}
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.7, 1.2, 0.7] }}
                transition={{ duration: 2.6, repeat: Infinity, delay: sp.d }}
              >
                ✦
              </motion.span>
            ))}

          <motion.canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
            style={{ touchAction: 'none', pointerEvents: revealed ? 'none' : 'auto' }}
            animate={{ opacity: revealed ? 0 : 1 }}
            transition={{ duration: 0.6 }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            aria-label={r.hint}
          />

          {!revealed && (
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-[40%] flex flex-col items-center text-ivory"
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2, repeat: Infinity }}
              aria-hidden="true"
            >
              <Hand size={22} />
            </motion.div>
          )}
        </div>

        <p className="sr-only" aria-live="polite">
          {revealed ? `${r.weekday}, ${r.day} ${r.monthYear}` : ''}
        </p>

        {!revealed && (
          <>
            <p className="mt-1 font-body text-lg italic text-mauve">{r.hint}</p>
            <button type="button" className="pill-button mt-3" onClick={reveal}>
              {r.tapToReveal}
            </button>
          </>
        )}

        <motion.div
          className="mt-4 flex min-h-[190px] w-full flex-col items-center"
          initial={false}
          animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 16 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          aria-hidden={!revealed}
        >
          <div className="flex w-full items-center gap-2 px-1">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold" />
            <p className="caps max-w-[200px] text-center font-heading text-[0.6rem] font-semibold leading-snug text-goldDark">
              {r.countdownIntro}
            </p>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold" />
          </div>
          <div className="mt-3 w-full rounded-2xl border border-gold/60 bg-gradient-to-b from-pearl to-blush/50 px-1.5 py-3">
            <Countdown targetISO={r.dateISO} labels={r.labels} doneText={r.todayIsTheDay} />
          </div>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-gold bg-butter/60 px-4 py-1.5 font-heading text-xs font-semibold text-goldDark">
            <Clock size={13} aria-hidden="true" />
            {r.time}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
