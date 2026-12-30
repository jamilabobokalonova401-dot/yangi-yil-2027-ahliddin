import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface CanvasEffectsHandle {
  launchFireworks: (count?: number) => void;
}

interface Snowflake {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
  angle: number;
  rotSpeed: number;
  color: string;
  outlineColor: string;
  variant: 0 | 1 | 2;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
}

const FIREWORK_COLORS = [
  '#f24c4c',
  '#ffd166',
  '#ffffff',
  '#ff8a5b',
  '#ffe082',
  '#ff6b6b',
  '#a8e6cf',
];

const SNOW_PALETTE = [
  { color: '#93c5fd', outline: 'rgba(255, 255, 255, 0.55)' }, // soft icy-blue
  { color: '#bae6fd', outline: 'rgba(14, 116, 144, 0.22)' }, // crisp pale sky-blue
  { color: '#e0f2fe', outline: 'rgba(56, 189, 248, 0.28)' }, // frosty tint
  { color: '#ffffff', outline: 'rgba(147, 197, 253, 0.45)' }, // frosty white visible on light bg
];

// Draw crisp 6-pointed vector crystalline snowflake
function drawCrystalSnowflake(
  ctx: CanvasRenderingContext2D,
  f: Snowflake
) {
  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.rotate(f.angle);
  ctx.globalAlpha = f.opacity;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const r = f.size;
  const lineWidth = Math.max(0.9, r * 0.11);

  const traceBranches = () => {
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((Math.PI / 3) * i);

      // Main spine
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();

      // Primary chevron branches
      const b1 = r * 0.62;
      const b1Len = r * 0.34;
      ctx.beginPath();
      ctx.moveTo(0, -b1);
      ctx.lineTo(-b1Len * 0.78, -b1 - b1Len * 0.62);
      ctx.moveTo(0, -b1);
      ctx.lineTo(b1Len * 0.78, -b1 - b1Len * 0.62);
      ctx.stroke();

      // Secondary inner chevron for medium/larger flakes
      if (f.variant >= 1 && r >= 7.5) {
        const b2 = r * 0.34;
        const b2Len = r * 0.24;
        ctx.beginPath();
        ctx.moveTo(0, -b2);
        ctx.lineTo(-b2Len * 0.8, -b2 - b2Len * 0.55);
        ctx.moveTo(0, -b2);
        ctx.lineTo(b2Len * 0.8, -b2 - b2Len * 0.55);
        ctx.stroke();
      }

      // Tip starlet on largest detailed crystals
      if (f.variant === 2 && r >= 11) {
        const bt = r * 0.84;
        const btLen = r * 0.17;
        ctx.beginPath();
        ctx.moveTo(0, -bt);
        ctx.lineTo(-btLen * 0.7, -bt - btLen * 0.6);
        ctx.moveTo(0, -bt);
        ctx.lineTo(btLen * 0.7, -bt - btLen * 0.6);
        ctx.stroke();
      }

      ctx.restore();
    }
  };

  // Subtle contrasting halo so crystals read cleanly over both white and dark sections
  ctx.strokeStyle = f.outlineColor;
  ctx.lineWidth = lineWidth + 1.1;
  traceBranches();

  // Sharp inner crystalline stroke
  ctx.strokeStyle = f.color;
  ctx.lineWidth = lineWidth;
  traceBranches();

  // Tiny center crystal diamond
  ctx.fillStyle = f.color;
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1.1, r * 0.14), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

interface CanvasEffectsProps {
  snowEnabled?: boolean;
}

export const CanvasEffects = forwardRef<CanvasEffectsHandle, CanvasEffectsProps>(
  ({ snowEnabled = true }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const timersRef = useRef<number[]>([]);
    const reducedMotionRef = useRef(false);
    const snowEnabledRef = useRef(snowEnabled);

    useEffect(() => {
      snowEnabledRef.current = snowEnabled;
    }, [snowEnabled]);

    const spawnBurst = (cx: number, cy: number) => {
      const colorA = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const colorB = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const count = 52;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = 1.6 + Math.random() * 5.2;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          radius: 1.8 + Math.random() * 2.4,
          color: i % 2 === 0 ? colorA : colorB,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          gravity: 0.055,
        });
      }
      for (let i = 0; i < 16; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 1.8;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 2.2,
          color: '#fff8dc',
          alpha: 1,
          decay: 0.022 + Math.random() * 0.015,
          gravity: 0.02,
        });
      }
    };

    useImperativeHandle(ref, () => ({
      launchFireworks: (bursts = 6) => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        for (let i = 0; i < bursts; i++) {
          const id = window.setTimeout(() => {
            const cx = width * (0.14 + Math.random() * 0.72);
            const cy = height * (0.14 + Math.random() * 0.42);
            spawnBurst(cx, cy);
          }, i * 220);
          timersRef.current.push(id);
        }
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      let ctx: CanvasRenderingContext2D | null = null;
      try {
        ctx = canvas.getContext('2d');
      } catch {
        ctx = null;
      }
      if (!ctx) return;

      try {
        reducedMotionRef.current =
          typeof window !== 'undefined' &&
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      } catch {
        reducedMotionRef.current = false;
      }

      const resize = () => {
        try {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
          canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
          canvas.style.width = `${window.innerWidth}px`;
          canvas.style.height = `${window.innerHeight}px`;
          ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
        } catch {
          // ignore resize errors in restricted iframe environments
        }
      };
      resize();
      window.addEventListener('resize', resize);

      const flakeCount = reducedMotionRef.current ? 14 : 38;
      const flakes: Snowflake[] = Array.from({ length: flakeCount }, (_, idx) => {
        // Varied small, medium, and larger crisp crystal flakes
        const tier = idx % 3; // 0: small, 1: medium, 2: large
        const size =
          tier === 0
            ? 5.2 + Math.random() * 2.2
            : tier === 1
            ? 8.2 + Math.random() * 2.8
            : 11.8 + Math.random() * 4.2;
        const palette = SNOW_PALETTE[idx % SNOW_PALETTE.length];

        return {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          size,
          speedY: tier === 0 ? 0.42 + Math.random() * 0.35 : tier === 1 ? 0.62 + Math.random() * 0.45 : 0.8 + Math.random() * 0.55,
          speedX: (Math.random() - 0.5) * 0.28,
          opacity: tier === 0 ? 0.58 + Math.random() * 0.24 : 0.72 + Math.random() * 0.22,
          wobble: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.011 + Math.random() * 0.012,
          angle: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() < 0.5 ? -1 : 1) * (0.004 + Math.random() * 0.011),
          color: palette.color,
          outlineColor: palette.outline,
          variant: tier as 0 | 1 | 2,
        };
      });

      let rafId = 0;
      let stopped = false;
      const tick = () => {
        if (stopped || !ctx) return;
        try {
          const w = window.innerWidth;
          const h = window.innerHeight;
          ctx.clearRect(0, 0, w, h);

          if (!reducedMotionRef.current && snowEnabledRef.current) {
            for (const f of flakes) {
              f.wobble += f.wobbleSpeed;
              f.y += f.speedY;
              f.x += f.speedX + Math.sin(f.wobble) * 0.36;
              f.angle += f.rotSpeed;

              if (f.y > h + 22) {
                f.y = -20;
                f.x = Math.random() * w;
              }
              if (f.x > w + 24) f.x = -22;
              if (f.x < -24) f.x = w + 22;

              drawCrystalSnowflake(ctx, f);
            }
          }

          const alive: Particle[] = [];
          for (const p of particlesRef.current) {
            p.vx *= 0.982;
            p.vy *= 0.982;
            p.vy += p.gravity;
            p.x += p.vx;
            p.y += p.vy;
            p.alpha -= p.decay;

            if (p.alpha > 0.02) {
              ctx.save();
              ctx.globalAlpha = Math.max(0, p.alpha);
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
              ctx.fillStyle = p.color;
              ctx.shadowColor = p.color;
              ctx.shadowBlur = 10;
              ctx.fill();
              ctx.restore();
              alive.push(p);
            }
          }
          particlesRef.current = alive;
        } catch {
          stopped = true;
          return;
        }

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);

      return () => {
        stopped = true;
        window.removeEventListener('resize', resize);
        window.cancelAnimationFrame(rafId);
        for (const id of timersRef.current) {
          window.clearTimeout(id);
        }
        timersRef.current = [];
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-40"
      />
    );
  }
);

CanvasEffects.displayName = 'CanvasEffects';
