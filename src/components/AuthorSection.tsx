import React, { useEffect, useRef } from 'react';
import {
  Rocket,
  BookOpen,
  Gamepad2,
  Swords,
  Trees,
  Users,
  Sparkles,
  Code2,
  Bot,
  Search,
  ExternalLink,
  Crosshair,
} from 'lucide-react';

import { Translations } from '../data/translations';

interface AuthorSectionProps {
  t: Translations['author'];
  snowEnabled: boolean;
  onToggleSnow: () => void;
  onToast: (msg: string) => void;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface TileTrail {
  key: string;
  energy: number;
}

const INFO_ICONS = [Rocket, BookOpen, Gamepad2, Swords, Trees, Users];

const TECH_STACK = [
  'HTML',
  'CSS',
  'Bootstrap',
  'Tilda',
  'Git',
  'GitHub',
  'Python',
  'JavaScript',
];

export const AuthorSection: React.FC<AuthorSectionProps> = ({
  t,
  snowEnabled,
  onToggleSnow,
  onToast,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
  const wavesRef = useRef<Shockwave[]>([]);
  const sparksRef = useRef<Spark[]>([]);
  const trailRef = useRef<Map<string, TileTrail>>(new Map());

  const triggerShockwave = (x?: number, y?: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = x !== undefined ? x : rect.width * 0.5;
    const cy = y !== undefined ? y : rect.height * 0.45;
    const maxRadius = Math.hypot(rect.width, rect.height) * 0.92;

    // Expanding double-ring golden-red shockwave
    wavesRef.current.push({ x: cx, y: cy, radius: 12, maxRadius, alpha: 1 });
    wavesRef.current.push({ x: cx, y: cy, radius: -36, maxRadius, alpha: 0.9 });

    // Floating sparkle burst particles
    const colors = ['#f5c469', '#f24c4c', '#ffe8a8', '#52d1a0', '#ffffff'];
    for (let i = 0; i < 34; i++) {
      const angle = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.2;
      const speed = 1.4 + Math.random() * 4.4;
      sparksRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.4,
        size: 1.8 + Math.random() * 2.8,
        alpha: 1,
        color: colors[i % colors.length],
      });
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    let reducedMotion = false;
    try {
      reducedMotion =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      reducedMotion = false;
    }

    let width = 0;
    let height = 0;
    const spacing = 42;

    const resize = () => {
      try {
        const rect = section.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      } catch {
        // ignore resize errors in restricted iframe environments
      }
    };

    resize();
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      try {
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(section);
      } catch {
        resizeObserver = null;
        window.addEventListener('resize', resize);
      }
    } else {
      window.addEventListener('resize', resize);
    }

    const drawDiamond = (cx: number, cy: number, r: number) => {
      if (!ctx) return;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx + r, cy);
      ctx.lineTo(cx, cy + r);
      ctx.lineTo(cx - r, cy);
      ctx.closePath();
    };

    let rafId = 0;
    let time = 0;
    let stopped = false;

    const render = () => {
      if (stopped || !ctx) return;
      try {
        time += 0.016;
        ctx.clearRect(0, 0, width, height);

        const pointer = pointerRef.current;
        const waves = wavesRef.current;

        // Update active shockwaves
        const aliveWaves: Shockwave[] = [];
        for (const w of waves) {
          w.radius += 11.5;
          if (w.radius > 0) {
            w.alpha = Math.max(0, 1 - w.radius / w.maxRadius);
          }
          if (w.radius < w.maxRadius) {
            aliveWaves.push(w);
          }
        }
        wavesRef.current = aliveWaves;

        // Decay cursor tile trail
        const trailMap = trailRef.current;
        trailMap.forEach((item, key) => {
          item.energy *= 0.94;
          if (item.energy < 0.02) trailMap.delete(key);
        });

        // Staggered diamond/hex pixel grid
        const cols = Math.ceil(width / spacing) + 2;
        const rows = Math.ceil(height / (spacing * 0.86)) + 2;

        for (let row = 0; row < rows; row++) {
          const yBase = row * spacing * 0.86;
          const xOffset = row % 2 === 1 ? spacing * 0.5 : 0;

          for (let col = 0; col < cols; col++) {
            const xBase = col * spacing + xOffset;
            const key = `${row}-${col}`;

            // Subtle ambient emerald wave breathing
            const ambient = reducedMotion
              ? 0
              : Math.sin(col * 0.38 + row * 0.28 - time * 1.1) * 0.5 + 0.5;

            let lift = ambient * 2.2;
            let glow = 0;
            let coralMix = 0;

            // Magnetize / lift tiles near cursor & leave golden-emerald trail
            if (pointer.active) {
              const dx = xBase - pointer.x;
              const dy = yBase - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < 145) {
                const force = 1 - dist / 145;
                lift += force * 7.5;
                glow = Math.max(glow, force * 0.95);
                const existing = trailMap.get(key);
                const nextEnergy = Math.max(existing?.energy || 0, force);
                trailMap.set(key, { key, energy: nextEnergy });
              }
            }

            const trail = trailMap.get(key);
            if (trail) {
              lift += trail.energy * 4.5;
              glow = Math.max(glow, trail.energy * 0.72);
            }

            // Expanding double-ring golden-red shockwaves
            for (const w of aliveWaves) {
              if (w.radius <= 0) continue;
              const dist = Math.hypot(xBase - w.x, yBase - w.y);
              const band = Math.abs(dist - w.radius);
              if (band < 48) {
                const impact = (1 - band / 48) * w.alpha;
                lift += impact * 10;
                glow = Math.max(glow, impact * 1.0);
                coralMix = Math.max(coralMix, impact * (w.radius % 80 < 40 ? 0.9 : 0.35));
              }
            }

            const r = 11.5 + lift * 0.42;
            const cy = yBase - lift * 0.55;

            drawDiamond(xBase, cy, r);

            if (glow > 0.04) {
              const fillColor =
                coralMix > 0.45
                  ? `rgba(242, 76, 76, ${Math.min(0.45, glow * 0.45)})`
                  : `rgba(245, 196, 105, ${Math.min(0.32, glow * 0.32)})`;
              const strokeColor =
                coralMix > 0.45
                  ? `rgba(242, 76, 76, ${Math.min(0.95, 0.25 + glow * 0.7)})`
                  : `rgba(245, 196, 105, ${Math.min(0.9, 0.16 + glow * 0.72)})`;
              ctx.fillStyle = fillColor;
              ctx.fill();
              ctx.strokeStyle = strokeColor;
              ctx.lineWidth = 1.25;
              ctx.stroke();
            } else {
              ctx.strokeStyle = `rgba(116, 214, 174, ${0.07 + ambient * 0.06})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }

        // Draw crisp glowing expanding ring strokes
        for (const w of aliveWaves) {
          if (w.radius <= 4) continue;
          ctx.save();
          ctx.beginPath();
          ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(245, 196, 105, ${w.alpha * 0.65})`;
          ctx.lineWidth = 2.5;
          ctx.shadowColor = '#f5c469';
          ctx.shadowBlur = 14;
          ctx.stroke();

          if (w.radius > 28) {
            ctx.beginPath();
            ctx.arc(w.x, w.y, w.radius - 26, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(242, 76, 76, ${w.alpha * 0.5})`;
            ctx.lineWidth = 1.8;
            ctx.shadowColor = '#f24c4c';
            ctx.shadowBlur = 10;
            ctx.stroke();
          }
          ctx.restore();
        }

        // Sparkle burst particles
        const aliveSparks: Spark[] = [];
        for (const s of sparksRef.current) {
          s.vx *= 0.965;
          s.vy *= 0.965;
          s.vy += 0.028;
          s.x += s.vx;
          s.y += s.vy;
          s.alpha -= 0.018;

          if (s.alpha > 0.02) {
            ctx.save();
            ctx.globalAlpha = s.alpha;
            ctx.fillStyle = s.color;
            ctx.shadowColor = s.color;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            aliveSparks.push(s);
          }
        }
        sparksRef.current = aliveSparks;
      } catch {
        stopped = true;
        return;
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      stopped = true;
      window.cancelAnimationFrame(rafId);
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener('resize', resize);
      }
    };
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handleSectionClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    triggerShockwave(e.clientX - rect.left, e.clientY - rect.top);
  };

  return (
    <section
      id="muallif"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onClick={handleSectionClick}
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#0d2b22] via-[#103429] to-[#143d30] text-[#fff8ee] py-18 lg:py-24 cursor-pointer select-none border-y border-[#f5c469]/30"
    >
      {/* Interactive Emerald Diamond Grid Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      />

      {/* Soft ambient emerald-gold glows for depth */}
      <div
        className="pointer-events-none absolute -top-24 left-[8%] w-[420px] h-[420px] rounded-full bg-[#f5c469]/[0.1] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-[6%] w-[460px] h-[460px] rounded-full bg-[#f24c4c]/[0.12] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 select-text">
        {/* Top Row: Eyebrow + Interactive Control Pills */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#f5c469]">
            <Sparkles className="w-3.5 h-3.5 text-[#f24c4c]" aria-hidden="true" />
            <span>{t.eyebrow}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onToggleSnow();
                onToast(snowEnabled ? t.snowStoppedToast : t.snowStartedToast);
              }}
              className="rounded-full border border-[#f5c469]/45 bg-[#0d2b22]/70 hover:bg-[#1a4a3a] backdrop-blur-sm px-4 py-2 text-xs font-semibold text-[#fff8ee] transition-colors whitespace-nowrap"
            >
              {snowEnabled ? t.snowStop : t.snowStart}
            </button>
            <button
              type="button"
              onClick={() => {
                triggerShockwave();
                onToast(t.waveToast);
              }}
              className="rounded-full bg-gradient-to-r from-[#f5c469] to-[#f24c4c] hover:brightness-110 px-4 py-2 text-xs font-bold text-[#0d2b22] shadow-[0_8px_24px_-6px_rgba(245,196,105,0.5)] transition-all hover:-translate-y-0.5 whitespace-nowrap"
            >
              {t.waveBtn}
            </button>
          </div>
        </div>

        {/* Main Display Title & Bio */}
        <div className="max-w-3xl mb-10">
          <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.08] tracking-tight text-[#fff8ee] [text-wrap:balance]">
            {t.titlePrefix} <span className="text-[#f5c469]">{t.titleHighlight}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15.5px] font-semibold text-[#f5c469]/90 tracking-wide">
            {t.meta}
          </p>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.8] text-[#e8f1ec]/90">
            {t.bio}
          </p>
        </div>

        {/* Clean 2x3 Glassmorphic Emerald-Gold Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {t.infoCards.map((card, idx) => {
            const Icon = INFO_ICONS[idx % INFO_ICONS.length];
            return (
              <div
                key={card.label}
                className="group rounded-2xl bg-[#103429]/65 hover:bg-[#174838]/75 backdrop-blur-md border border-[#f5c469]/35 hover:border-[#f5c469]/80 p-5 transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_30px_-18px_rgba(0,0,0,0.45)]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#f5c469]/15 border border-[#f5c469]/35 text-[#f5c469] group-hover:bg-[#f24c4c] group-hover:border-[#f24c4c] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold tracking-wider uppercase text-[#f5c469]/80">
                      {card.label}
                    </div>
                    <div className="font-display font-bold text-[15.5px] text-[#fff8ee] mt-1 leading-snug">
                      {card.value}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Interactive 3-Column Projects Grid */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h3 className="text-xs font-bold tracking-[0.16em] text-[#f5c469] whitespace-nowrap">
              {t.liveProjectsTitle}
            </h3>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-[#f5c469]/60 via-[#f24c4c]/30 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Project 1: Ahliddin Tactical Arena (CS 1.6 Web) */}
            <a
              href="https://ahliddin-cs1-6.jamilabobokalonova401.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="wave-card group flex flex-col justify-between rounded-2xl bg-[#103429]/80 hover:bg-[#174a3b]/90 backdrop-blur-md border border-[#f5c469]/55 hover:border-[#f5c469] p-5 transition-all duration-300 hover:-translate-y-1 shadow-[0_16px_34px_-18px_rgba(0,0,0,0.55)] hover:shadow-[0_22px_44px_-16px_rgba(242,76,76,0.34)]"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f24c4c]/30 to-[#f5c469]/25 border border-[#f5c469]/55 text-[#f5c469] group-hover:bg-[#f24c4c] group-hover:border-[#f24c4c] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Crosshair className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-[#f5c469]/80 group-hover:text-[#f5c469] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="font-display font-bold text-[16.5px] text-[#fff8ee] leading-snug">
                  {t.arenaTitle}
                </h4>
                <p className="text-xs leading-relaxed text-[#d7e8df]/85 mt-2">
                  {t.arenaDesc}
                </p>
              </div>
              <div className="relative z-10 mt-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f24c4c] to-[#f5c469] px-4 py-2 text-xs font-bold text-white shadow-[0_8px_22px_-6px_rgba(242,76,76,0.5)] group-hover:brightness-110 transition-all whitespace-nowrap">
                  {t.arenaBtn}
                </span>
              </div>
            </a>

            {/* Project 2: Yosh Ijodkor AI */}
            <a
              href="https://shiny-bush-7896.jamilabobokalonova401.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="wave-card group flex flex-col justify-between rounded-2xl bg-[#103429]/75 hover:bg-[#164738]/85 backdrop-blur-md border border-[#f5c469]/40 hover:border-[#f5c469] p-5 transition-all duration-300 hover:-translate-y-1 shadow-[0_16px_34px_-18px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_42px_-16px_rgba(245,196,105,0.28)]"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f24c4c]/20 border border-[#f24c4c]/45 text-[#ff9f9f] group-hover:bg-[#f24c4c] group-hover:border-[#f24c4c] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Bot className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-[#f5c469]/75 group-hover:text-[#f5c469] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="font-display font-bold text-[16.5px] text-[#fff8ee] leading-snug">
                  {t.project2Title}
                </h4>
                <p className="text-xs leading-relaxed text-[#d7e8df]/85 mt-2">
                  {t.project2Desc}
                </p>
              </div>
              <div className="relative z-10 mt-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f5c469] to-[#f24c4c] px-4 py-2 text-xs font-bold text-[#0d2b22] shadow-[0_8px_22px_-6px_rgba(245,196,105,0.55)] group-hover:brightness-110 transition-all whitespace-nowrap">
                  {t.project2Btn}
                </span>
              </div>
            </a>

            {/* Project 3: Yosh Ijodkor Portfolio */}
            <a
              href="https://celebrated-centaur-421304.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="wave-card group flex flex-col justify-between rounded-2xl bg-[#103429]/75 hover:bg-[#164738]/85 backdrop-blur-md border border-[#f5c469]/40 hover:border-[#f5c469] p-5 transition-all duration-300 hover:-translate-y-1 shadow-[0_16px_34px_-18px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_42px_-16px_rgba(245,196,105,0.28)]"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f5c469]/15 border border-[#f5c469]/40 text-[#f5c469] group-hover:bg-[#f24c4c] group-hover:border-[#f24c4c] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Code2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <ExternalLink
                    className="w-4 h-4 text-[#f5c469]/75 group-hover:text-[#f5c469] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="font-display font-bold text-[16.5px] text-[#fff8ee] leading-snug">
                  {t.project1Title}
                </h4>
                <p className="text-xs leading-relaxed text-[#d7e8df]/85 mt-2">
                  {t.project1Desc}
                </p>
              </div>
              <div className="relative z-10 mt-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#f5c469] to-[#f24c4c] px-4 py-2 text-xs font-bold text-[#0d2b22] shadow-[0_8px_22px_-6px_rgba(245,196,105,0.55)] group-hover:brightness-110 transition-all whitespace-nowrap">
                  {t.project1Btn}
                </span>
              </div>
            </a>

            {/* Project 4: Olam Qidiruv Tizimi */}
            <button
              type="button"
              onClick={() => {
                triggerShockwave();
                onToast(t.project3Toast);
              }}
              className="wave-card group flex flex-col justify-between text-left rounded-2xl bg-[#103429]/75 hover:bg-[#164738]/85 backdrop-blur-md border border-[#f5c469]/40 hover:border-[#f5c469] p-5 transition-all duration-300 hover:-translate-y-1 shadow-[0_16px_34px_-18px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_42px_-16px_rgba(245,196,105,0.28)]"
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f5c469]/15 border border-[#f5c469]/40 text-[#f5c469] group-hover:bg-[#f5c469] group-hover:text-[#0d2b22] flex items-center justify-center shrink-0 transition-colors">
                    <Search className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <Sparkles
                    className="w-4 h-4 text-[#f5c469]/75 group-hover:text-[#f5c469] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="font-display font-bold text-[16.5px] text-[#fff8ee] leading-snug">
                  {t.project3Title}
                </h4>
                <p className="text-xs leading-relaxed text-[#d7e8df]/85 mt-2">
                  {t.project3Desc}
                </p>
              </div>
              <div className="relative z-10 mt-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5c469]/50 bg-[#0d2b22]/70 px-4 py-2 text-xs font-bold text-[#f5c469] group-hover:bg-[#f5c469]/15 transition-colors whitespace-nowrap">
                  {t.project3Btn}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Tech Stack Row */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#f5c469]/35 bg-[#0d2b22]/65 px-4 py-1.5 text-xs font-bold tracking-wide text-[#f5c469]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Highlighted Quote Box */}
        <blockquote className="rounded-2xl bg-gradient-to-r from-[#143d30]/85 via-[#184839]/75 to-[#0d2b22]/85 backdrop-blur-md border border-[#f5c469]/45 px-6 py-5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)]">
          <p className="font-display text-base sm:text-lg font-medium italic leading-relaxed text-[#fff8ee]">
            {t.quote}
          </p>
        </blockquote>

        {/* Subtle Bottom Interaction Hint */}
        <p className="mt-6 text-center text-xs font-medium text-[#b8d4c7]/80">
          {t.hint}
        </p>
      </div>
    </section>
  );
};
