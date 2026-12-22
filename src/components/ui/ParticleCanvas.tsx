import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { ParticleEngine, type BurstOptions, type ParticleKind } from '../../hooks/ParticleEngine';

export interface ParticleHandle {
  burst: (options: BurstOptions) => void;
  spark: (x: number, y: number) => void;
  ambient: (on: boolean, kinds?: ParticleKind[], max?: number) => void;
}

export const ParticleCanvas = forwardRef<ParticleHandle>(function ParticleCanvas(_props, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<ParticleEngine | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const engine = new ParticleEngine(canvas);
    engineRef.current = engine;
    const observer = new ResizeObserver(() => engine.resize());
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  useImperativeHandle(ref, () => ({
    burst: (options) => engineRef.current?.burst(options),
    spark: (x, y) => engineRef.current?.spark(x, y),
    ambient: (on, kinds, max) => engineRef.current?.setAmbient(on, kinds, max),
  }));

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-1/2 top-0 z-40 h-[100dvh] -translate-x-1/2"
      style={{ width: 'min(100vw, 430px)' }}
    />
  );
});
