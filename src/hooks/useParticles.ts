import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from 'framer-motion';

type Shape = 'star' | 'heart' | 'circle' | 'rect';

interface PooledParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  color: string;
  shape: Shape;
  alpha: number;
  decay: number;
  swayPhase: number;
  staticOnly: boolean;
}

const PALETTE = ['#D9B873', '#F3E2B3', '#FBF6EC', '#E7BFC0', '#A98443'];
const BURST_SHAPES: Shape[] = ['star', 'heart', 'circle', 'rect'];
const AMBIENT_SHAPES: Shape[] = ['star', 'heart'];

const MAX_AMBIENT = 30;
const MAX_BURST = 100;

function createPool(size: number): PooledParticle[] {
  const pool: PooledParticle[] = new Array(size);
  for (let i = 0; i < size; i++) {
    pool[i] = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 8,
      rotation: 0,
      vRot: 0,
      color: PALETTE[0],
      shape: 'star',
      alpha: 0,
      decay: 0.01,
      swayPhase: 0,
      staticOnly: false,
    };
  }
  return pool;
}

function drawShape(ctx: CanvasRenderingContext2D, p: PooledParticle) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.fillStyle = p.color;

  if (p.shape === 'circle') {
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.shape === 'rect') {
    ctx.fillRect(-p.size * 0.65, -p.size * 0.25, p.size * 1.3, p.size * 0.5);
  } else if (p.shape === 'heart') {
    const s = p.size * 0.45;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.6);
    ctx.bezierCurveTo(-s * 1.2, -s * 0.4, -s * 0.6, -s * 1.4, 0, -s * 0.4);
    ctx.bezierCurveTo(s * 0.6, -s * 1.4, s * 1.2, -s * 0.4, 0, s * 0.6);
    ctx.fill();
  } else {
    const spikes = 5;
    const outer = p.size * 0.65;
    const inner = p.size * 0.3;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
      else ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
    }
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

export function useParticles(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const shouldReduceMotion = useReducedMotion();

  const ambientPoolRef = useRef<PooledParticle[]>(createPool(MAX_AMBIENT));
  const burstPoolRef = useRef<PooledParticle[]>(createPool(MAX_BURST));
  const rafRef = useRef<number | null>(null);
  const ambientWantedRef = useRef(false);
  const ambientModeRef = useRef<'fall' | 'dust'>('fall');
  const isVisibleRef = useRef(true);
  const isTabActiveRef = useRef(
    typeof document !== 'undefined' ? !document.hidden : true,
  );
  const sizeRef = useRef({ width: 430, height: 800 });

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    const width = rect.width || 430;
    const height = rect.height || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    sizeRef.current.width = width;
    sizeRef.current.height = height;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    return ctx;
  }, [canvasRef]);

  const clearAndStop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, sizeRef.current.width, sizeRef.current.height);
    }
  }, [canvasRef]);

  const stepFrame = useCallback(() => {
    if (!isVisibleRef.current || !isTabActiveRef.current) {
      clearAndStop();
      return;
    }

    const ctx = syncCanvasSize();
    if (!ctx) {
      clearAndStop();
      return;
    }

    const { width, height } = sizeRef.current;
    ctx.clearRect(0, 0, width, height);

    let anyActive = false;

    // 1. Update & draw ambient pool (40% opacity falling stars/hearts, or 50% opacity rising gold dust)
    const ambientPool = ambientPoolRef.current;
    const allowAmbient = ambientWantedRef.current && !shouldReduceMotion;
    const isDust = ambientModeRef.current === 'dust';
    const maxSlots = isDust ? 30 : 24;

    for (let i = 0; i < maxSlots; i++) {
      const p = ambientPool[i];
      if (!p.active) {
        if (allowAmbient && Math.random() < 0.06) {
          p.active = true;
          p.x = Math.random() * width;
          p.y = isDust ? height + 10 : -12;
          p.vx = 0;
          p.vy = isDust ? -(0.28 + Math.random() * 0.38) : 0.32 + Math.random() * 0.4;
          p.size = isDust ? 3 + Math.random() * 3.5 : 6 + Math.random() * 5;
          p.rotation = Math.random() * Math.PI * 2;
          p.vRot = (Math.random() - 0.5) * 0.015;
          p.color = isDust ? (i % 2 === 0 ? '#D9B873' : '#F3E2B3') : PALETTE[i % PALETTE.length];
          p.shape = isDust ? (i % 3 === 0 ? 'star' : 'circle') : AMBIENT_SHAPES[i % AMBIENT_SHAPES.length];
          p.alpha = isDust ? 0.5 : 0.4;
          p.swayPhase = Math.random() * Math.PI * 2;
          p.staticOnly = false;
        } else {
          continue;
        }
      }

      if (!allowAmbient) {
        p.active = false;
        continue;
      }

      anyActive = true;
      p.swayPhase += 0.02;
      p.x += Math.sin(p.swayPhase) * 0.25;
      p.y += p.vy;
      p.rotation += p.vRot;

      if (isDust && p.y < -16) {
        p.y = height + 10;
        p.x = Math.random() * width;
      } else if (!isDust && p.y > height + 16) {
        p.y = -12;
        p.x = Math.random() * width;
      }

      drawShape(ctx, p);
    }

    // 2. Update & draw burst pool (up to 80 particles, ~2.5s fade-out)
    const burstPool = burstPoolRef.current;
    for (let i = 0; i < MAX_BURST; i++) {
      const p = burstPool[i];
      if (!p.active) continue;

      if (!p.staticOnly) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.vx *= 0.985;
        p.rotation += p.vRot;
      }
      p.alpha -= p.decay;

      if (p.alpha <= 0.01 || p.y > height + 30) {
        p.active = false;
        continue;
      }

      anyActive = true;
      drawShape(ctx, p);
    }

    if (anyActive) {
      rafRef.current = requestAnimationFrame(stepFrame);
    } else {
      clearAndStop();
    }
  }, [clearAndStop, shouldReduceMotion, syncCanvasSize]);

  const ensureLoopRunning = useCallback(() => {
    if (!isVisibleRef.current || !isTabActiveRef.current) return;
    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(stepFrame);
    }
  }, [stepFrame]);

  const burst = useCallback(
    (x?: number, y?: number, fromTop = false, count = MAX_BURST, starOnly = false) => {
      syncCanvasSize();
      const { width, height } = sizeRef.current;
      const burstPool = burstPoolRef.current;
      const cappedCount = Math.min(count, MAX_BURST);

      if (shouldReduceMotion) {
        // Short static fade of a few stars
        const ox = x !== undefined ? x * width : width * 0.5;
        const oy = y !== undefined ? y * height : height * 0.45;
        for (let i = 0; i < 6; i++) {
          const p = burstPool[i];
          const angle = (i / 6) * Math.PI * 2;
          p.active = true;
          p.staticOnly = true;
          p.x = ox + Math.cos(angle) * 42;
          p.y = oy + Math.sin(angle) * 42;
          p.vx = 0;
          p.vy = 0;
          p.size = 10;
          p.rotation = 0;
          p.vRot = 0;
          p.color = PALETTE[i % PALETTE.length];
          p.shape = 'star';
          p.alpha = 0.85;
          p.decay = 0.024; // ~0.6s at 60fps
        }
        ensureLoopRunning();
        return;
      }

      const ox = x !== undefined ? x * width : width * 0.5;
      const oy = y !== undefined ? y * height : height * 0.5;

      for (let i = 0; i < cappedCount; i++) {
        const p = burstPool[i];
        p.active = true;
        p.staticOnly = false;
        p.color = PALETTE[i % PALETTE.length];
        p.shape = starOnly ? 'star' : BURST_SHAPES[i % BURST_SHAPES.length];
        p.size = 7 + Math.random() * 6;
        p.rotation = Math.random() * Math.PI * 2;
        p.vRot = (Math.random() - 0.5) * 0.14;
        p.alpha = 0.95;
        // ~150 frames (2.5s at 60fps) -> decay ~ 0.0065
        p.decay = 0.006 + Math.random() * 0.0025;

        if (fromTop) {
          p.x = Math.random() * width;
          p.y = -12 - Math.random() * (height * 0.35);
          p.vx = (Math.random() - 0.5) * 1.6;
          p.vy = 1.6 + Math.random() * 2.2;
          p.decay = 0.0052 + Math.random() * 0.0018; // ~3s rain
        } else {
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
          const speed = 3.2 + Math.random() * 5.8;
          p.x = ox + (Math.random() - 0.5) * 20;
          p.y = oy + (Math.random() - 0.5) * 16;
          p.vx = Math.cos(angle) * speed;
          p.vy = Math.sin(angle) * speed - 1.2;
        }
      }

      ensureLoopRunning();
    },
    [ensureLoopRunning, shouldReduceMotion, syncCanvasSize],
  );

  const spark = useCallback(
    (normX: number, normY: number) => {
      if (shouldReduceMotion) return;
      syncCanvasSize();
      const { width, height } = sizeRef.current;
      const burstPool = burstPoolRef.current;

      const ox = normX * width;
      const oy = normY * height;
      let spawned = 0;

      for (let i = 0; i < MAX_BURST && spawned < 12; i++) {
        const p = burstPool[i];
        if (p.active) continue;
        p.active = true;
        p.staticOnly = false;
        p.x = ox + (Math.random() - 0.5) * 10;
        p.y = oy + (Math.random() - 0.5) * 10;
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.8 + Math.random() * 2.2;
        p.vx = Math.cos(angle) * speed;
        p.vy = Math.sin(angle) * speed - 0.5;
        p.size = 4 + Math.random() * 3.5;
        p.rotation = Math.random() * Math.PI * 2;
        p.vRot = (Math.random() - 0.5) * 0.2;
        p.color = spawned % 2 === 0 ? '#F3E2B3' : '#D9B873';
        p.shape = 'star';
        p.alpha = 0.95;
        p.decay = 0.04; // ~0.4s at 60fps
        spawned++;
      }

      if (spawned > 0) {
        ensureLoopRunning();
      }
    },
    [ensureLoopRunning, shouldReduceMotion, syncCanvasSize],
  );

  const startAmbient = useCallback(() => {
    if (shouldReduceMotion) return;
    ambientModeRef.current = 'fall';
    ambientWantedRef.current = true;
    syncCanvasSize();
    const { width, height } = sizeRef.current;
    const ambientPool = ambientPoolRef.current;

    // Seed half the pool immediately so sky feels gently alive
    for (let i = 0; i < 12; i++) {
      const p = ambientPool[i];
      p.active = true;
      p.x = Math.random() * width;
      p.y = Math.random() * height;
      p.vx = 0;
      p.vy = 0.32 + Math.random() * 0.4;
      p.size = 6 + Math.random() * 5;
      p.rotation = Math.random() * Math.PI * 2;
      p.vRot = (Math.random() - 0.5) * 0.015;
      p.color = PALETTE[i % PALETTE.length];
      p.shape = AMBIENT_SHAPES[i % AMBIENT_SHAPES.length];
      p.alpha = 0.4;
      p.swayPhase = Math.random() * Math.PI * 2;
      p.staticOnly = false;
    }

    ensureLoopRunning();
  }, [ensureLoopRunning, shouldReduceMotion, syncCanvasSize]);

  const startGoldDust = useCallback(() => {
    if (shouldReduceMotion) return;
    ambientModeRef.current = 'dust';
    ambientWantedRef.current = true;
    syncCanvasSize();
    const { width, height } = sizeRef.current;
    const ambientPool = ambientPoolRef.current;

    for (let i = 0; i < 20; i++) {
      const p = ambientPool[i];
      p.active = true;
      p.x = Math.random() * width;
      p.y = Math.random() * height;
      p.vx = 0;
      p.vy = -(0.28 + Math.random() * 0.38);
      p.size = 3 + Math.random() * 3.5;
      p.rotation = Math.random() * Math.PI * 2;
      p.vRot = (Math.random() - 0.5) * 0.015;
      p.color = i % 2 === 0 ? '#D9B873' : '#F3E2B3';
      p.shape = i % 3 === 0 ? 'star' : 'circle';
      p.alpha = 0.5;
      p.swayPhase = Math.random() * Math.PI * 2;
      p.staticOnly = false;
    }

    ensureLoopRunning();
  }, [ensureLoopRunning, shouldReduceMotion, syncCanvasSize]);

  const stopAmbient = useCallback(() => {
    ambientWantedRef.current = false;
    const ambientPool = ambientPoolRef.current;
    for (let i = 0; i < MAX_AMBIENT; i++) {
      ambientPool[i].active = false;
    }

    const hasBurst = burstPoolRef.current.some((p) => p.active);
    if (!hasBurst) {
      clearAndStop();
    }
  }, [clearAndStop]);

  // Pause/resume on tab visibilitychange and IntersectionObserver
  useEffect(() => {
    const handleVisibility = () => {
      isTabActiveRef.current = !document.hidden;
      if (document.hidden) {
        clearAndStop();
      } else if (
        ambientWantedRef.current ||
        burstPoolRef.current.some((p) => p.active)
      ) {
        ensureLoopRunning();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    let observer: IntersectionObserver | null = null;
    const canvas = canvasRef.current;
    if (canvas && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          isVisibleRef.current = entry.isIntersecting;
          if (!entry.isIntersecting) {
            clearAndStop();
          } else if (
            ambientWantedRef.current ||
            burstPoolRef.current.some((p) => p.active)
          ) {
            ensureLoopRunning();
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(canvas);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      observer?.disconnect();
      clearAndStop();
    };
  }, [canvasRef, clearAndStop, ensureLoopRunning]);

  return {
    burst,
    spark,
    startAmbient,
    startGoldDust,
    stopAmbient,
  };
}
