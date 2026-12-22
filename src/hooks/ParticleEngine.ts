export type ParticleKind = 'petal' | 'spark' | 'heart' | 'star';
type Mode = 'burst' | 'shower' | 'ambient' | 'spark';

interface Particle {
  active: boolean;
  ambient: boolean;
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  rot: number;
  vr: number;
  size: number;
  life: number;
  maxLife: number;
  sway: number;
  phase: number;
  color: string;
}

export interface BurstOptions {
  x: number;
  y: number;
  count: number;
  kinds: ParticleKind[];
  shower?: boolean;
}

const POOL_SIZE = 180;
const PETALS = ['#F6D9D3', '#E8B4B8', '#F2C4C4', '#F9D8C3'];
const GOLDS = ['#C8A45C', '#EBD79B', '#D9B873', '#FFF0B8'];
const HEARTS = ['#E8B4B8', '#C98A92', '#EBD79B'];

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)] as T;

export class ParticleEngine {
  private ctx: CanvasRenderingContext2D;
  private pool: Particle[] = [];
  private raf = 0;
  private last = 0;
  private running = false;
  private ambientOn = false;
  private ambientKinds: ParticleKind[] = ['petal'];
  private ambientMax = 16;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private reduced: boolean;

  constructor(private canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D not supported');
    this.ctx = ctx;
    this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    for (let i = 0; i < POOL_SIZE; i += 1) {
      this.pool.push({
        active: false, ambient: false, kind: 'petal', x: 0, y: 0, vx: 0, vy: 0, gravity: 0,
        rot: 0, vr: 0, size: 6, life: 0, maxLife: 1, sway: 0, phase: 0, color: '#fff',
      });
    }
    document.addEventListener('visibilitychange', this.onVisibility);
    this.resize();
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = rect.width;
    this.h = rect.height;
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  setAmbient(on: boolean, kinds: ParticleKind[] = ['petal'], max = 16): void {
    if (this.reduced) return;
    this.ambientOn = on;
    this.ambientKinds = kinds;
    this.ambientMax = max;
    if (on) this.start();
  }

  burst(o: BurstOptions): void {
    const count = this.reduced ? Math.min(o.count, 8) : o.count;
    for (let i = 0; i < count; i += 1) this.spawn(pick(o.kinds), o.shower ? 'shower' : 'burst', o.x, o.y);
    this.start();
  }

  spark(x: number, y: number): void {
    if (this.reduced) return;
    for (let i = 0; i < 3; i += 1) this.spawn('spark', 'spark', x, y);
    this.start();
  }

  destroy(): void {
    cancelAnimationFrame(this.raf);
    this.running = false;
    document.removeEventListener('visibilitychange', this.onVisibility);
  }

  private onVisibility = (): void => {
    if (document.hidden) {
      cancelAnimationFrame(this.raf);
      this.running = false;
    } else if (this.ambientOn || this.pool.some((p) => p.active)) {
      this.start();
    }
  };

  private spawn(kind: ParticleKind, mode: Mode, nx: number, ny: number): void {
    const p = this.pool.find((item) => !item.active);
    if (!p) return;
    const still = this.reduced;
    p.active = true;
    p.ambient = mode === 'ambient';
    p.kind = kind;
    p.life = 0;
    p.rot = rand(0, Math.PI * 2);
    p.phase = rand(0, Math.PI * 2);
    p.color = kind === 'petal' ? pick(PETALS) : kind === 'heart' ? pick(HEARTS) : pick(GOLDS);
    p.size = kind === 'spark' ? rand(3, 6) : kind === 'petal' ? rand(6, 10) : rand(4, 8);
    if (mode === 'burst') {
      const angle = rand(-Math.PI, 0);
      const speed = still ? 0 : rand(120, 340);
      p.x = nx * this.w;
      p.y = ny * this.h;
      p.vx = Math.cos(angle) * speed;
      p.vy = Math.sin(angle) * speed;
      p.gravity = 260;
      p.vr = rand(-4, 4);
      p.sway = 0;
      p.maxLife = rand(1.8, 2.8);
    } else if (mode === 'shower') {
      p.x = rand(0, this.w);
      p.y = rand(-40, -4);
      p.vx = rand(-30, 30);
      p.vy = still ? 0 : rand(90, 220);
      p.gravity = 30;
      p.vr = rand(-3, 3);
      p.sway = rand(10, 30);
      p.maxLife = rand(2.4, 3.4);
    } else if (mode === 'ambient') {
      p.x = rand(0, this.w);
      p.y = -12;
      p.vx = 0;
      p.vy = rand(28, 55);
      p.gravity = 0;
      p.vr = rand(-1.2, 1.2);
      p.sway = rand(14, 30);
      p.maxLife = 999;
    } else {
      p.x = nx * this.w + rand(-8, 8);
      p.y = ny * this.h + rand(-8, 8);
      p.vx = rand(-40, 40);
      p.vy = rand(-60, -10);
      p.gravity = 90;
      p.vr = rand(-3, 3);
      p.sway = 0;
      p.maxLife = rand(0.4, 0.7);
    }
  }

  private start(): void {
    if (this.running || document.hidden) return;
    this.running = true;
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number): void => {
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    const { ctx } = this;
    ctx.clearRect(0, 0, this.w, this.h);

    let ambientCount = 0;
    let alive = 0;
    for (const p of this.pool) {
      if (!p.active) continue;
      p.life += dt;
      p.vy += p.gravity * dt;
      p.x += (p.vx + Math.sin(p.life * 1.6 + p.phase) * p.sway) * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      if (p.ambient) {
        if (p.y > this.h + 14) {
          p.active = false;
          continue;
        }
        ambientCount += 1;
      } else if (p.life >= p.maxLife || p.y > this.h + 30) {
        p.active = false;
        continue;
      }
      alive += 1;
      const fade = p.ambient ? 0.55 : 1 - Math.max(0, (p.life / p.maxLife - 0.65) / 0.35);
      this.draw(p, fade);
    }

    if (this.ambientOn && ambientCount < this.ambientMax && Math.random() < dt * 5) {
      this.spawn(pick(this.ambientKinds), 'ambient', 0, 0);
    }

    if (alive > 0 || this.ambientOn) {
      this.raf = requestAnimationFrame(this.tick);
    } else {
      ctx.clearRect(0, 0, this.w, this.h);
      this.running = false;
    }
  };

  private draw(p: Particle, alpha: number): void {
    const { ctx } = this;
    const s = p.size;
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    if (p.kind === 'petal') {
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(s * 0.95, -s * 0.2, 0, s);
      ctx.quadraticCurveTo(-s * 0.95, -s * 0.2, 0, -s);
    } else if (p.kind === 'heart') {
      ctx.moveTo(0, s * 0.8);
      ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.6, -s * 1.1, 0, -s * 0.35);
      ctx.bezierCurveTo(s * 0.6, -s * 1.1, s * 1.4, -s * 0.2, 0, s * 0.8);
    } else {
      const points = p.kind === 'star' ? 5 : 4;
      const inner = p.kind === 'star' ? 0.45 : 0.25;
      for (let i = 0; i < points * 2; i += 1) {
        const r = i % 2 === 0 ? s * 1.4 : s * 1.4 * inner;
        const a = (Math.PI / points) * i - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
