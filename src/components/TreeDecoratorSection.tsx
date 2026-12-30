import React, { useMemo, useRef, useState } from 'react';
import { Download, RotateCcw, Undo2, Sparkles } from 'lucide-react';
import { playOrnamentChime, playVictoryChime } from '../utils/audio';

interface TreeDecoratorSectionProps {
  onToast: (msg: string) => void;
  onFireworks: () => void;
}

type OrnamentType = 'gold' | 'coral' | 'candy' | 'snowflake' | 'star';
type LightMode = 'warm' | 'multicolor' | 'snowy';

interface PlacedOrnament {
  id: string;
  type: Exclude<OrnamentType, 'star'>;
  x: number; // SVG viewBox coordinates (0..520)
  y: number; // SVG viewBox coordinates (0..580)
  scale: number;
  rotation: number;
}

interface SparkleBurst {
  id: string;
  x: number;
  y: number;
  color: string;
}

interface LightBulb {
  x: number;
  y: number;
  group: 'a' | 'b';
  delay: number;
  colorIdx: number;
}

// ViewBox dimensions shared between the interactive SVG and Canvas exporter
const VB_W = 520;
const VB_H = 580;

// String light bulb positions draped smoothly across 4 curved garlands
const LIGHT_BULBS: LightBulb[] = [
  // Row 1 (upper)
  { x: 222, y: 170, group: 'a', delay: 0.0, colorIdx: 0 },
  { x: 244, y: 181, group: 'b', delay: 0.3, colorIdx: 1 },
  { x: 268, y: 184, group: 'a', delay: 0.6, colorIdx: 2 },
  { x: 292, y: 178, group: 'b', delay: 0.9, colorIdx: 3 },
  { x: 306, y: 168, group: 'a', delay: 0.2, colorIdx: 0 },
  // Row 2
  { x: 186, y: 248, group: 'b', delay: 0.1, colorIdx: 2 },
  { x: 214, y: 262, group: 'a', delay: 0.5, colorIdx: 3 },
  { x: 245, y: 270, group: 'b', delay: 0.8, colorIdx: 0 },
  { x: 278, y: 270, group: 'a', delay: 0.2, colorIdx: 1 },
  { x: 309, y: 261, group: 'b', delay: 0.6, colorIdx: 2 },
  { x: 336, y: 246, group: 'a', delay: 1.0, colorIdx: 3 },
  // Row 3
  { x: 152, y: 334, group: 'a', delay: 0.4, colorIdx: 1 },
  { x: 184, y: 350, group: 'b', delay: 0.7, colorIdx: 2 },
  { x: 220, y: 359, group: 'a', delay: 0.1, colorIdx: 0 },
  { x: 259, y: 363, group: 'b', delay: 0.5, colorIdx: 3 },
  { x: 298, y: 359, group: 'a', delay: 0.9, colorIdx: 1 },
  { x: 335, y: 349, group: 'b', delay: 0.3, colorIdx: 0 },
  { x: 366, y: 333, group: 'a', delay: 0.8, colorIdx: 2 },
  // Row 4 (lower)
  { x: 122, y: 424, group: 'b', delay: 0.2, colorIdx: 3 },
  { x: 158, y: 441, group: 'a', delay: 0.6, colorIdx: 0 },
  { x: 199, y: 451, group: 'b', delay: 1.0, colorIdx: 1 },
  { x: 242, y: 456, group: 'a', delay: 0.3, colorIdx: 2 },
  { x: 285, y: 455, group: 'b', delay: 0.7, colorIdx: 3 },
  { x: 326, y: 448, group: 'a', delay: 0.1, colorIdx: 0 },
  { x: 364, y: 437, group: 'b', delay: 0.5, colorIdx: 1 },
  { x: 396, y: 422, group: 'a', delay: 0.9, colorIdx: 2 },
];

// Curated attractive spots inside the tree silhouette for click-to-add palette button placement
const AUTO_SLOTS: Array<{ x: number; y: number }> = [
  { x: 260, y: 150 },
  { x: 235, y: 205 },
  { x: 288, y: 208 },
  { x: 260, y: 238 },
  { x: 206, y: 290 },
  { x: 314, y: 292 },
  { x: 244, y: 314 },
  { x: 282, y: 318 },
  { x: 174, y: 382 },
  { x: 344, y: 380 },
  { x: 222, y: 394 },
  { x: 264, y: 404 },
  { x: 306, y: 394 },
  { x: 146, y: 462 },
  { x: 374, y: 458 },
  { x: 192, y: 472 },
  { x: 332, y: 472 },
  { x: 256, y: 476 },
  { x: 292, y: 430 },
  { x: 218, y: 432 },
  { x: 274, y: 280 },
  { x: 226, y: 242 },
  { x: 304, y: 240 },
  { x: 186, y: 320 },
  { x: 336, y: 318 },
];

const STARTER_ORNAMENTS: PlacedOrnament[] = [
  { id: 'starter-1', type: 'gold', x: 242, y: 208, scale: 1, rotation: 0 },
  { id: 'starter-2', type: 'coral', x: 292, y: 226, scale: 1.02, rotation: 0 },
  { id: 'starter-3', type: 'snowflake', x: 206, y: 296, scale: 1, rotation: 10 },
  { id: 'starter-4', type: 'candy', x: 312, y: 304, scale: 1, rotation: -12 },
  { id: 'starter-5', type: 'coral', x: 182, y: 392, scale: 1.06, rotation: 0 },
  { id: 'starter-6', type: 'gold', x: 338, y: 392, scale: 1.05, rotation: 0 },
  { id: 'starter-7', type: 'snowflake', x: 260, y: 416, scale: 1.04, rotation: 0 },
];

const LIGHT_MODES: Array<{ id: LightMode; label: string; description: string }> = [
  {
    id: 'warm',
    label: '✨ Iliq Oltin Chiroqlar',
    description: 'Klassik oltin bayram jilosi',
  },
  {
    id: 'multicolor',
    label: '🌈 Rang-barang Chiroqlar',
    description: 'Quvnoq yorqin bayram ranglari',
  },
  {
    id: 'snowy',
    label: '❄️ Qorli Nurlar',
    description: 'Billur oq va moviy qish nuri',
  },
];

const ORNAMENT_PALETTE: Array<{
  type: OrnamentType;
  label: string;
  sub: string;
  sparkleColor: string;
}> = [
  {
    type: 'gold',
    label: 'Oltin shar',
    sub: 'Yaltiroq bezak',
    sparkleColor: '#f5c469',
  },
  {
    type: 'coral',
    label: 'Marjon-qizil shar',
    sub: 'Bayram klassikasi',
    sparkleColor: '#f24c4c',
  },
  {
    type: 'candy',
    label: 'Shirin tayoqcha',
    sub: 'Qizil-oq karamel',
    sparkleColor: '#ff9090',
  },
  {
    type: 'snowflake',
    label: 'Billur qorparcha',
    sub: 'Muzdek nafis jilo',
    sparkleColor: '#d9f4ff',
  },
  {
    type: 'star',
    label: 'Uchqunli yulduz',
    sub: 'Archa tepasiga',
    sparkleColor: '#ffe07a',
  },
];

const BG_SNOWFLAKES = [
  { x: 48, y: 74, r: 2.2, d: 0.0 },
  { x: 112, y: 126, r: 1.6, d: 1.2 },
  { x: 76, y: 248, r: 2.0, d: 2.3 },
  { x: 42, y: 392, r: 1.8, d: 0.7 },
  { x: 446, y: 84, r: 2.3, d: 1.6 },
  { x: 472, y: 196, r: 1.5, d: 2.8 },
  { x: 442, y: 318, r: 2.1, d: 0.4 },
  { x: 468, y: 420, r: 1.7, d: 1.9 },
  { x: 174, y: 52, r: 1.4, d: 2.1 },
  { x: 356, y: 66, r: 1.6, d: 0.9 },
  { x: 126, y: 488, r: 1.9, d: 1.4 },
  { x: 404, y: 492, r: 2.0, d: 2.6 },
];

function getBulbPalette(mode: LightMode, idx: number): { fill: string; glow: string } {
  if (mode === 'warm') {
    const fills = ['#ffe79b', '#ffd063', '#fff3c4', '#f7b94a'];
    return { fill: fills[idx % fills.length], glow: 'rgba(255, 214, 102, 0.75)' };
  }
  if (mode === 'multicolor') {
    const items = [
      { fill: '#ff5d5d', glow: 'rgba(255, 93, 93, 0.8)' },
      { fill: '#ffd84d', glow: 'rgba(255, 216, 77, 0.8)' },
      { fill: '#5eead4', glow: 'rgba(94, 234, 212, 0.8)' },
      { fill: '#a5b4fc', glow: 'rgba(165, 180, 252, 0.8)' },
    ];
    return items[idx % items.length];
  }
  // snowy
  const items = [
    { fill: '#ffffff', glow: 'rgba(220, 245, 255, 0.9)' },
    { fill: '#bae6fd', glow: 'rgba(147, 218, 255, 0.85)' },
    { fill: '#e0f2fe', glow: 'rgba(200, 238, 255, 0.85)' },
    { fill: '#f0f9ff', glow: 'rgba(240, 249, 255, 0.9)' },
  ];
  return items[idx % items.length];
}

// Check if click point falls nicely inside the pine tree canopy triangle/tiers
function isInsideTree(x: number, y: number): boolean {
  if (y < 105 || y > 488) return false;
  // Linear cone widening from apex (260, 96) down to base half-width 172 at y=486
  const progress = (y - 96) / (486 - 96);
  const halfWidth = 18 + progress * 162;
  return Math.abs(x - 260) <= halfWidth;
}

// Small preview icon renderer for the ornament palette buttons
const OrnamentIcon: React.FC<{ type: OrnamentType }> = ({ type }) => {
  if (type === 'gold') {
    return (
      <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
        <defs>
          <radialGradient id="iconGoldGrad" cx="35%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#fff4be" />
            <stop offset="48%" stopColor="#f5c469" />
            <stop offset="100%" stopColor="#b87612" />
          </radialGradient>
        </defs>
        <rect x="14.5" y="4" width="7" height="5" rx="1.5" fill="#d9a13b" />
        <path d="M18 4 C18 1.5, 20 1.5, 20 4" stroke="#f5c469" strokeWidth="1.4" fill="none" />
        <circle cx="18" cy="20" r="12" fill="url(#iconGoldGrad)" />
        <ellipse cx="13.5" cy="14.5" rx="3.4" ry="2.2" transform="rotate(-28 13.5 14.5)" fill="#fffbe2" opacity="0.82" />
      </svg>
    );
  }
  if (type === 'coral') {
    return (
      <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
        <defs>
          <radialGradient id="iconCoralGrad" cx="35%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#ff9a9a" />
            <stop offset="45%" stopColor="#f24c4c" />
            <stop offset="100%" stopColor="#9d1c22" />
          </radialGradient>
        </defs>
        <rect x="14.5" y="4" width="7" height="5" rx="1.5" fill="#e5b856" />
        <circle cx="18" cy="20" r="12" fill="url(#iconCoralGrad)" />
        <ellipse cx="13.5" cy="14.5" rx="3.4" ry="2.2" transform="rotate(-28 13.5 14.5)" fill="#ffe7e7" opacity="0.72" />
      </svg>
    );
  }
  if (type === 'candy') {
    return (
      <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
        <g transform="rotate(14 18 18)">
          <path
            d="M14 30 L14 13 C14 7, 24 7, 24 13"
            fill="none"
            stroke="#ffffff"
            strokeWidth="6.2"
            strokeLinecap="round"
          />
          <path
            d="M14 30 L14 13 C14 7, 24 7, 24 13"
            fill="none"
            stroke="#df2e38"
            strokeWidth="6.2"
            strokeLinecap="round"
            strokeDasharray="4.2 5"
          />
          <path
            d="M14 30 L14 13 C14 7, 24 7, 24 13"
            fill="none"
            stroke="#000000"
            strokeOpacity="0.1"
            strokeWidth="6.6"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }
  if (type === 'snowflake') {
    return (
      <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0 text-[#0ea5e9]" aria-hidden="true">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <g key={a} transform={`translate(18 18) rotate(${a})`}>
            <line x1="0" y1="0" x2="0" y2="-13" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <polyline points="-3.4,-7.5 0,-10.5 3.4,-7.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <circle cx="18" cy="18" r="2.2" fill="#e0f2fe" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="iconStarGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7cc" />
          <stop offset="50%" stopColor="#f5c469" />
          <stop offset="100%" stopColor="#d98c1e" />
        </linearGradient>
      </defs>
      <polygon
        points="18,3 22.3,12.2 32.5,13.5 25,20.6 27,30.6 18,25.7 9,30.6 11,20.6 3.5,13.5 13.7,12.2"
        fill="url(#iconStarGrad)"
        stroke="#fff3b8"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
};

// Render an individual ornament placed on the SVG tree
const TreeOrnamentShape: React.FC<{ item: PlacedOrnament }> = ({ item }) => {
  const { type, x, y, scale, rotation } = item;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotation})`}
      className="tree-ornament-enter pointer-events-none"
    >
      {type === 'gold' && (
        <>
          <line x1="0" y1="-15" x2="0" y2="-21" stroke="#f5d27a" strokeWidth="1.3" />
          <rect x="-3.5" y="-16" width="7" height="4.5" rx="1.2" fill="#c78b21" />
          <circle cx="0" cy="0" r="12.5" fill="url(#treeGoldBall)" filter="url(#softShadow)" />
          <ellipse cx="-4.2" cy="-4.6" rx="3.4" ry="2.1" transform="rotate(-30 -4.2 -4.6)" fill="#fffbe3" opacity="0.86" />
          <path d="M-11 2 Q0 7 11 2" stroke="#fff3c4" strokeWidth="0.9" strokeOpacity="0.45" fill="none" />
        </>
      )}
      {type === 'coral' && (
        <>
          <line x1="0" y1="-15" x2="0" y2="-21" stroke="#f5d27a" strokeWidth="1.3" />
          <rect x="-3.5" y="-16" width="7" height="4.5" rx="1.2" fill="#e5b856" />
          <circle cx="0" cy="0" r="12.5" fill="url(#treeCoralBall)" filter="url(#softShadow)" />
          <ellipse cx="-4.2" cy="-4.6" rx="3.4" ry="2.1" transform="rotate(-30 -4.2 -4.6)" fill="#ffecec" opacity="0.78" />
          <circle cx="4.5" cy="4" r="1.2" fill="#ffe18d" opacity="0.7" />
        </>
      )}
      {type === 'candy' && (
        <g filter="url(#softShadow)">
          <path
            d="M-3 15 L-3 -6 C-3 -14, 9 -14, 9 -6"
            fill="none"
            stroke="#ffffff"
            strokeWidth="6.4"
            strokeLinecap="round"
          />
          <path
            d="M-3 15 L-3 -6 C-3 -14, 9 -14, 9 -6"
            fill="none"
            stroke="#e02e38"
            strokeWidth="6.4"
            strokeLinecap="round"
            strokeDasharray="4.5 5.2"
          />
        </g>
      )}
      {type === 'snowflake' && (
        <g filter="url(#snowGlow)">
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <line x1="0" y1="0" x2="0" y2="-13.5" stroke="#effaff" strokeWidth="1.8" strokeLinecap="round" />
              <polyline points="-3.6,-7.5 0,-11 3.6,-7.5" fill="none" stroke="#bae6fd" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
          <circle cx="0" cy="0" r="2.6" fill="#ffffff" />
        </g>
      )}
    </g>
  );
};

// High-resolution vector Canvas exporter (1200×1500 portrait PNG card)
function drawStarPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  spikes: number,
  outerR: number,
  innerR: number
) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
}

function drawCrystalSnowflakeCanvas(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  strokeColor: string,
  accentColor: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = Math.max(1.4, radius * 0.13);
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-radius * 0.27, -radius * 0.56);
    ctx.lineTo(0, -radius * 0.8);
    ctx.lineTo(radius * 0.27, -radius * 0.56);
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = Math.max(1.1, radius * 0.1);
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1.8, radius * 0.18), 0, Math.PI * 2);
  ctx.fillStyle = strokeColor;
  ctx.fill();
  ctx.restore();
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function exportTreeGreetingCardPng(params: {
  recipient: string;
  ornaments: PlacedOrnament[];
  hasStar: boolean;
  lightMode: LightMode;
}): void {
  const { recipient, ornaments, hasStar, lightMode } = params;
  const W = 1200;
  const H = 1500;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D konteksti topilmadi.');
  }

  // 1. Deep pine-emerald twilight background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0a1e21');
  bg.addColorStop(0.5, '#123135');
  bg.addColorStop(1, '#09191c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Warm ambient radial glow centered behind the tree
  const glow = ctx.createRadialGradient(W / 2, 700, 40, W / 2, 700, 560);
  glow.addColorStop(0, lightMode === 'snowy' ? 'rgba(186, 230, 253, 0.34)' : 'rgba(245, 196, 105, 0.32)');
  glow.addColorStop(0.45, lightMode === 'multicolor' ? 'rgba(242, 76, 76, 0.14)' : 'rgba(245, 196, 105, 0.1)');
  glow.addColorStop(1, 'rgba(15, 36, 39, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative falling snow dots
  for (let i = 0; i < 65; i++) {
    const sx = ((i * 197) % (W - 140)) + 70;
    const sy = ((i * 269) % (H - 160)) + 80;
    const sr = 1.4 + (i % 4) * 0.9;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 250, 238, ${0.18 + (i % 5) * 0.08})`;
    ctx.fill();
  }

  // Subtle corner snowflakes
  drawCrystalSnowflakeCanvas(ctx, 118, 122, 26, 'rgba(245, 196, 105, 0.55)', 'rgba(255, 240, 200, 0.5)');
  drawCrystalSnowflakeCanvas(ctx, W - 118, 122, 26, 'rgba(245, 196, 105, 0.55)', 'rgba(255, 240, 200, 0.5)');
  drawCrystalSnowflakeCanvas(ctx, 118, H - 122, 22, 'rgba(245, 196, 105, 0.42)', 'rgba(255, 240, 200, 0.4)');
  drawCrystalSnowflakeCanvas(ctx, W - 118, H - 122, 22, 'rgba(245, 196, 105, 0.42)', 'rgba(255, 240, 200, 0.4)');

  // 2. Ornate double golden-coral border
  const goldBorderGrad = ctx.createLinearGradient(0, 0, W, H);
  goldBorderGrad.addColorStop(0, '#f8d58a');
  goldBorderGrad.addColorStop(0.35, '#f24c4c');
  goldBorderGrad.addColorStop(0.55, '#fff0b8');
  goldBorderGrad.addColorStop(0.8, '#e3b24c');
  goldBorderGrad.addColorStop(1, '#f8d58a');

  roundRectPath(ctx, 44, 44, W - 88, H - 88, 36);
  ctx.strokeStyle = goldBorderGrad;
  ctx.lineWidth = 6;
  ctx.stroke();

  roundRectPath(ctx, 64, 64, W - 128, H - 128, 24);
  ctx.strokeStyle = 'rgba(245, 196, 105, 0.48)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 3. Top Header Typography
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5c469';
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('YANGI YIL MUBORAK', W / 2, 138);

  const titleGrad = ctx.createLinearGradient(W / 2 - 140, 155, W / 2 + 140, 225);
  titleGrad.addColorStop(0, '#fff4cf');
  titleGrad.addColorStop(0.5, '#f5c469');
  titleGrad.addColorStop(1, '#f24c4c');
  ctx.fillStyle = titleGrad;
  ctx.font = '800 84px "Outfit", system-ui, sans-serif';
  ctx.fillText('2027', W / 2, 224);

  // Decorative divider line beneath 2027
  ctx.beginPath();
  ctx.moveTo(W / 2 - 120, 248);
  ctx.lineTo(W / 2 + 120, 248);
  ctx.strokeStyle = 'rgba(245, 196, 105, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 4. Vector-rendered Christmas Tree scaled seamlessly from SVG viewBox (520×580)
  const scale = 1.48;
  const tx = (W - VB_W * scale) / 2;
  const ty = 258;

  ctx.save();
  ctx.translate(tx, ty);
  ctx.scale(scale, scale);

  // Snowy pedestal ellipse
  const pedGrad = ctx.createRadialGradient(260, 504, 15, 260, 520, 185);
  pedGrad.addColorStop(0, '#ffffff');
  pedGrad.addColorStop(0.55, '#e2eef4');
  pedGrad.addColorStop(1, '#b6cedc');
  ctx.beginPath();
  ctx.ellipse(260, 522, 178, 34, 0, 0, Math.PI * 2);
  ctx.fillStyle = pedGrad;
  ctx.fill();

  // Tree trunk shadow + bark
  ctx.beginPath();
  ctx.ellipse(260, 514, 54, 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(12, 34, 38, 0.25)';
  ctx.fill();

  ctx.fillStyle = '#5a361e';
  roundRectPath(ctx, 236, 466, 48, 52, 6);
  ctx.fill();

  // Pine tiers (bottom to top)
  const drawTier = (points: Array<[number, number]>, topCol: string, botCol: string) => {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i][0], points[i][1]);
    }
    ctx.closePath();
    const minY = Math.min(...points.map((p) => p[1]));
    const maxY = Math.max(...points.map((p) => p[1]));
    const g = ctx.createLinearGradient(0, minY, 0, maxY);
    g.addColorStop(0, topCol);
    g.addColorStop(1, botCol);
    ctx.fillStyle = g;
    ctx.fill();
  };

  // Tier 4 (lowest)
  drawTier(
    [
      [260, 326],
      [82, 474],
      [130, 482],
      [176, 472],
      [220, 486],
      [260, 476],
      [304, 486],
      [348, 472],
      [392, 482],
      [438, 474],
    ],
    '#145948',
    '#0b332b'
  );
  // Tier 3
  drawTier(
    [
      [260, 240],
      [118, 378],
      [166, 386],
      [212, 376],
      [260, 390],
      [310, 376],
      [356, 386],
      [402, 378],
    ],
    '#186c56',
    '#0d3d33'
  );
  // Tier 2
  drawTier(
    [
      [260, 162],
      [152, 290],
      [196, 298],
      [234, 288],
      [260, 300],
      [290, 288],
      [326, 298],
      [368, 290],
    ],
    '#1f8164',
    '#10493c'
  );
  // Tier 1 (top)
  drawTier(
    [
      [260, 92],
      [186, 206],
      [222, 212],
      [260, 202],
      [298, 212],
      [334, 206],
    ],
    '#289874',
    '#135846'
  );

  // Subtle snowy edge highlights
  ctx.strokeStyle = 'rgba(235, 248, 255, 0.42)';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(192, 205);
  ctx.quadraticCurveTo(222, 214, 252, 204);
  ctx.moveTo(158, 288);
  ctx.quadraticCurveTo(196, 298, 234, 288);
  ctx.moveTo(286, 288);
  ctx.quadraticCurveTo(328, 298, 364, 288);
  ctx.moveTo(124, 376);
  ctx.quadraticCurveTo(166, 386, 210, 376);
  ctx.moveTo(312, 376);
  ctx.quadraticCurveTo(356, 386, 398, 376);
  ctx.stroke();

  // Golden draped garlands
  const garlands = [
    'M220 168 Q264 198 308 166',
    'M182 246 Q260 288 338 244',
    'M148 332 Q259 384 370 330',
    'M116 422 Q259 478 402 420',
  ];
  ctx.strokeStyle = 'rgba(245, 196, 105, 0.72)';
  ctx.lineWidth = 3.2;
  garlands.forEach((d) => {
    const p = new Path2D(d);
    ctx.stroke(p);
  });

  // Gift boxes on snowy pedestal
  // Left coral box
  ctx.fillStyle = '#e63d3d';
  roundRectPath(ctx, 146, 474, 62, 48, 5);
  ctx.fill();
  ctx.fillStyle = '#f5c469';
  ctx.fillRect(172, 474, 10, 48);
  ctx.fillRect(146, 494, 62, 8);
  // Right gold box
  ctx.fillStyle = '#d9a13b';
  roundRectPath(ctx, 314, 478, 56, 44, 5);
  ctx.fill();
  ctx.fillStyle = '#f24c4c';
  ctx.fillRect(337, 478, 9, 44);
  ctx.fillRect(314, 496, 56, 8);
  // Center-right cream box
  ctx.fillStyle = '#fff5e4';
  roundRectPath(ctx, 276, 492, 42, 34, 4);
  ctx.fill();
  ctx.fillStyle = '#0d6b4c';
  ctx.fillRect(293, 492, 7, 34);

  // Twinkling string lights
  LIGHT_BULBS.forEach((bulb) => {
    const pal = getBulbPalette(lightMode, bulb.colorIdx);
    const rg = ctx.createRadialGradient(bulb.x, bulb.y, 1, bulb.x, bulb.y, 13);
    rg.addColorStop(0, pal.fill);
    rg.addColorStop(0.45, pal.glow);
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(bulb.x, bulb.y, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = pal.fill;
    ctx.beginPath();
    ctx.arc(bulb.x, bulb.y, 4.4, 0, Math.PI * 2);
    ctx.fill();
  });

  // User-placed ornaments
  ornaments.forEach((o) => {
    ctx.save();
    ctx.translate(o.x, o.y);
    ctx.scale(o.scale, o.scale);
    ctx.rotate((o.rotation * Math.PI) / 180);

    if (o.type === 'gold') {
      ctx.fillStyle = '#c78b21';
      roundRectPath(ctx, -3.5, -16, 7, 4.5, 1.2);
      ctx.fill();
      const rg = ctx.createRadialGradient(-4, -4, 1, 0, 0, 13);
      rg.addColorStop(0, '#fff7cc');
      rg.addColorStop(0.5, '#f5c469');
      rg.addColorStop(1, '#a96809');
      ctx.beginPath();
      ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
      ctx.fillStyle = rg;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-4.2, -4.6, 3.2, 2, -0.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,240,0.85)';
      ctx.fill();
    } else if (o.type === 'coral') {
      ctx.fillStyle = '#e5b856';
      roundRectPath(ctx, -3.5, -16, 7, 4.5, 1.2);
      ctx.fill();
      const rg = ctx.createRadialGradient(-4, -4, 1, 0, 0, 13);
      rg.addColorStop(0, '#ff9e9e');
      rg.addColorStop(0.45, '#f24c4c');
      rg.addColorStop(1, '#991b22');
      ctx.beginPath();
      ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
      ctx.fillStyle = rg;
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-4.2, -4.6, 3.2, 2, -0.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,235,235,0.78)';
      ctx.fill();
    } else if (o.type === 'candy') {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-3, 15);
      ctx.lineTo(-3, -6);
      ctx.arc(3, -6, 6, Math.PI, 0, false);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 6.2;
      ctx.stroke();

      ctx.setLineDash([4.5, 5.2]);
      ctx.strokeStyle = '#e02e38';
      ctx.lineWidth = 6.2;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    } else if (o.type === 'snowflake') {
      drawCrystalSnowflakeCanvas(ctx, 0, 0, 13.5, '#f0fbff', '#bae6fd');
    }

    ctx.restore();
  });

  // Glowing Top Star
  if (hasStar) {
    const sg = ctx.createRadialGradient(260, 82, 4, 260, 82, 54);
    sg.addColorStop(0, 'rgba(255, 246, 190, 0.95)');
    sg.addColorStop(0.4, 'rgba(245, 196, 105, 0.5)');
    sg.addColorStop(1, 'rgba(245, 196, 105, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(260, 82, 54, 0, Math.PI * 2);
    ctx.fill();

    drawStarPath(ctx, 260, 82, 5, 28, 12.5);
    const starFill = ctx.createLinearGradient(236, 56, 284, 108);
    starFill.addColorStop(0, '#fff9d6');
    starFill.addColorStop(0.5, '#f5c469');
    starFill.addColorStop(1, '#d98c1e');
    ctx.fillStyle = starFill;
    ctx.fill();
    ctx.strokeStyle = '#fff5c2';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  ctx.restore();

  // 5. Personalized Greeting Card Footer Panel
  roundRectPath(ctx, 118, 1142, W - 236, 250, 26);
  ctx.fillStyle = 'rgba(255, 250, 240, 0.95)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 196, 105, 0.78)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const cleanRecipient = recipient.trim();
  const greetingHeading = cleanRecipient ? `Aziz ${cleanRecipient}!` : 'Qadrli Do‘stim!';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#0f2e2b';
  ctx.font = '800 42px "Outfit", system-ui, sans-serif';
  ctx.fillText(greetingHeading.slice(0, 34), W / 2, 1214);

  ctx.fillStyle = '#475569';
  ctx.font = '500 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('2027-yil sizga sog‘lik, baxt, katta orzular va', W / 2, 1266);
  ctx.fillText('yorqin IT yutuqlar olib kelsin!', W / 2, 1302);

  // Small festive divider & seal credit
  ctx.beginPath();
  ctx.moveTo(W / 2 - 90, 1330);
  ctx.lineTo(W / 2 + 90, 1330);
  ctx.strokeStyle = '#f24c4c';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#c83333';
  ctx.font = '700 19px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Junior IT Academy · Ahliddin — Yosh Ijodkor · 2027', W / 2, 1364);

  // 6. Trigger automatic PNG download
  const safeSlug = cleanRecipient
    ? cleanRecipient.replace(/[^a-zA-Z0-9\u0400-\u04FF_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 24)
    : '';
  const fileName = safeSlug ? `Sehrli_Archa_2027_${safeSlug}.png` : 'Sehrli_Archa_2027.png';
  const link = document.createElement('a');
  link.download = fileName;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export const TreeDecoratorSection: React.FC<TreeDecoratorSectionProps> = ({
  onToast,
  onFireworks,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const slotCursorRef = useRef<number>(0);

  const [selectedTool, setSelectedTool] = useState<OrnamentType>('gold');
  const [lightMode, setLightMode] = useState<LightMode>('warm');
  const [ornaments, setOrnaments] = useState<PlacedOrnament[]>(STARTER_ORNAMENTS);
  const [hasStar, setHasStar] = useState<boolean>(true);
  const [recipientName, setRecipientName] = useState<string>('');
  const [sparkles, setSparkles] = useState<SparkleBurst[]>([]);
  const [exporting, setExporting] = useState<boolean>(false);

  const sparkleColorMap = useMemo(() => {
    const map: Record<OrnamentType, string> = {
      gold: '#f5c469',
      coral: '#f24c4c',
      candy: '#ff9090',
      snowflake: '#d9f4ff',
      star: '#ffe07a',
    };
    return map;
  }, []);

  const triggerSparkle = (x: number, y: number, color: string) => {
    const id = `sp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setSparkles((prev) => [...prev.slice(-8), { id, x, y, color }]);
    window.setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== id));
    }, 700);
  };

  const addOrnamentAt = (type: OrnamentType, x: number, y: number) => {
    if (type === 'star') {
      setHasStar(true);
      triggerSparkle(260, 82, sparkleColorMap.star);
      playOrnamentChime(true);
      return;
    }

    const clampedX = Math.max(110, Math.min(410, x));
    const clampedY = Math.max(122, Math.min(478, y));
    const newItem: PlacedOrnament = {
      id: `orn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      x: Math.round(clampedX),
      y: Math.round(clampedY),
      scale: Number((0.94 + Math.random() * 0.16).toFixed(2)),
      rotation: type === 'candy' ? Math.round(-16 + Math.random() * 32) : type === 'snowflake' ? Math.round(Math.random() * 30) : 0,
    };
    setOrnaments((prev) => [...prev.slice(-39), newItem]);
    triggerSparkle(newItem.x, newItem.y, sparkleColorMap[type]);
    playOrnamentChime(false);
  };

  const handlePaletteClick = (type: OrnamentType) => {
    setSelectedTool(type);
    if (type === 'star') {
      const next = !hasStar;
      setHasStar(next);
      if (next) {
        triggerSparkle(260, 82, sparkleColorMap.star);
        playOrnamentChime(true);
        onToast('⭐ Uchqunli oltin yulduz archa tepasiga o‘rnatildi!');
      } else {
        onToast('Yulduz vaqtincha olindi. Qayta bosib o‘rnating.');
      }
      return;
    }

    // Pick next curated open spot that isn't right on top of an existing ornament
    let chosen = AUTO_SLOTS[slotCursorRef.current % AUTO_SLOTS.length];
    for (let attempt = 0; attempt < AUTO_SLOTS.length; attempt++) {
      const candidate = AUTO_SLOTS[(slotCursorRef.current + attempt) % AUTO_SLOTS.length];
      const tooClose = ornaments.some((o) => Math.hypot(o.x - candidate.x, o.y - candidate.y) < 28);
      if (!tooClose) {
        chosen = candidate;
        slotCursorRef.current = (slotCursorRef.current + attempt + 1) % AUTO_SLOTS.length;
        break;
      }
    }
    if (ornaments.some((o) => Math.hypot(o.x - chosen.x, o.y - chosen.y) < 22)) {
      chosen = {
        x: Math.round(chosen.x + (-18 + Math.random() * 36)),
        y: Math.round(chosen.y + (-12 + Math.random() * 24)),
      };
      slotCursorRef.current = (slotCursorRef.current + 1) % AUTO_SLOTS.length;
    }
    addOrnamentAt(type, chosen.x, chosen.y);
  };

  const handleTreeClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * VB_W;
    const y = ((e.clientY - rect.top) / rect.height) * VB_H;

    // Clicking near the treetop places/lights the star
    if (y >= 46 && y <= 118 && Math.abs(x - 260) <= 44) {
      addOrnamentAt('star', 260, 82);
      onToast('⭐ Archa yulduzi yorqin porladi!');
      return;
    }

    if (!isInsideTree(x, y)) {
      onToast('O‘yinchoqni yashil archa shoxlari ustiga bosing 🎄');
      return;
    }

    if (selectedTool === 'star') {
      addOrnamentAt('star', 260, 82);
      onToast('⭐ Yulduz archa tepasiga o‘rnatildi!');
      return;
    }

    addOrnamentAt(selectedTool, x, y);
  };

  const handleUndo = () => {
    if (ornaments.length === 0) return;
    setOrnaments((prev) => prev.slice(0, -1));
  };

  const handleReset = () => {
    setOrnaments([]);
    setHasStar(false);
    setSparkles([]);
    slotCursorRef.current = 0;
    onToast('Archa tozalandi. Endi uni o‘zingiz boshidan bezang!');
  };

  const handleExportPng = () => {
    setExporting(true);
    try {
      exportTreeGreetingCardPng({
        recipient: recipientName,
        ornaments,
        hasStar,
        lightMode,
      });
      playVictoryChime();
      onFireworks();
      onToast('📸 Bezatilgan 2027 tabriknoma PNG rasm sifatida yuklab olindi!');
    } catch {
      onToast('Rasm yaratishda xatolik yuz berdi. Qaytadan urinib ko‘ring.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <section
      id="archa-bezatish"
      aria-labelledby="tree-studio-title"
      className="relative overflow-hidden bg-gradient-to-b from-[#0f2427] via-[#132d31] to-[#0c1f22] py-16 lg:py-24"
    >
      {/* Subtle warm golden ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-3xl opacity-45"
        style={{
          background:
            lightMode === 'snowy'
              ? 'radial-gradient(circle, rgba(186,230,253,0.48), rgba(14,165,233,0.12) 55%, transparent 72%)'
              : lightMode === 'multicolor'
                ? 'radial-gradient(circle, rgba(245,196,105,0.42), rgba(242,76,76,0.16) 55%, transparent 72%)'
                : 'radial-gradient(circle, rgba(245,196,105,0.52), rgba(217,119,6,0.14) 55%, transparent 72%)',
        }}
      />

      {/* Section Header */}
      <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#f5c469] mb-2.5">
            Interaktiv Bayram Studiyasi
          </p>
          <h2
            id="tree-studio-title"
            className="font-display font-extrabold text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.12] tracking-tight text-white [text-wrap:balance]"
          >
            🎄 Sehrli Archani O‘zing Bezat &amp; Tabriknoma Yarat
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/80">
            O‘yinchoqni tanlang, archa shoxlariga bosing va o‘z ismingiz yozilgan 2027-yil bayram tabriknomasini PNG rasm qilib yuklab oling.
          </p>
        </div>

        {/* 2-Column Studio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Left / Center: Interactive SVG Christmas Tree Stage */}
          <div className="lg:col-span-7 relative rounded-[28px] border border-[#f5c469]/25 bg-gradient-to-b from-[#16363a]/85 via-[#10292d]/90 to-[#0a1d20]/95 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.55)] overflow-hidden flex flex-col justify-between p-4 sm:p-6">
            {/* Subtle top info bar inside canvas stage */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-white/75 tabular-nums">
              <span>
                Bezaklar: <strong className="text-[#f5c469] font-semibold">{ornaments.length} ta</strong>
                <span aria-hidden="true" className="mx-2 text-white/30">·</span>
                Yulduz:{' '}
                <strong className="text-white font-semibold">
                  {hasStar ? 'O‘rnatilgan' : 'O‘rnatilmagan'}
                </strong>
              </span>
              <span className="text-white/65">Archa ustiga bosib bezak iling</span>
            </div>

            {/* Interactive SVG Tree */}
            <div className="relative flex-1 flex items-center justify-center min-h-[420px] sm:min-h-[500px]">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                onClick={handleTreeClick}
                role="img"
                aria-label="Interaktiv Yangi Yil archasi — bezak ilish uchun bosing"
                className="w-full max-w-[490px] h-auto select-none cursor-pointer touch-manipulation"
              >
                <defs>
                  <radialGradient id="treeAmbientHalo" cx="50%" cy="48%" r="48%">
                    <stop offset="0%" stopColor={lightMode === 'snowy' ? '#bae6fd' : '#f5c469'} stopOpacity="0.34" />
                    <stop offset="55%" stopColor={lightMode === 'multicolor' ? '#f24c4c' : '#f5c469'} stopOpacity="0.09" />
                    <stop offset="100%" stopColor="#0f2427" stopOpacity="0" />
                  </radialGradient>

                  <linearGradient id="tierTop" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2ca17b" />
                    <stop offset="100%" stopColor="#145a47" />
                  </linearGradient>
                  <linearGradient id="tierMid1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#218669" />
                    <stop offset="100%" stopColor="#10493c" />
                  </linearGradient>
                  <linearGradient id="tierMid2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#196f58" />
                    <stop offset="100%" stopColor="#0d3d33" />
                  </linearGradient>
                  <linearGradient id="tierBot" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#145b49" />
                    <stop offset="100%" stopColor="#0a2f28" />
                  </linearGradient>

                  <radialGradient id="treeGoldBall" cx="35%" cy="32%" r="72%">
                    <stop offset="0%" stopColor="#fff7cc" />
                    <stop offset="48%" stopColor="#f5c469" />
                    <stop offset="100%" stopColor="#a96809" />
                  </radialGradient>
                  <radialGradient id="treeCoralBall" cx="35%" cy="32%" r="72%">
                    <stop offset="0%" stopColor="#ff9f9f" />
                    <stop offset="45%" stopColor="#f24c4c" />
                    <stop offset="100%" stopColor="#991b22" />
                  </radialGradient>
                  <linearGradient id="treeStarFill" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fffbe0" />
                    <stop offset="48%" stopColor="#f5c469" />
                    <stop offset="100%" stopColor="#d98c1e" />
                  </linearGradient>
                  <radialGradient id="snowPedestalGrad" cx="50%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="60%" stopColor="#e2eef4" />
                    <stop offset="100%" stopColor="#a8c3d4" />
                  </radialGradient>
                  <radialGradient id="starGlowHalo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#fff4be" stopOpacity="0.9" />
                    <stop offset="45%" stopColor="#f5c469" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#f5c469" stopOpacity="0" />
                  </radialGradient>

                  <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%">
                    <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#041214" floodOpacity="0.48" />
                  </filter>
                  <filter id="snowGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="1.4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="bulbGlow" x="-140%" y="-140%" width="380%" height="380%">
                    <feGaussianBlur stdDeviation="4" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Soft warm ambient backdrop behind tree */}
                <circle cx="260" cy="300" r="228" fill="url(#treeAmbientHalo)" />

                {/* Twinkling distant snow specks */}
                {BG_SNOWFLAKES.map((f, i) => (
                  <circle
                    key={i}
                    cx={f.x}
                    cy={f.y}
                    r={f.r}
                    fill="#eef8ff"
                    opacity="0.55"
                    className="tree-bg-flake"
                    style={{ animationDelay: `${f.d}s` }}
                  />
                ))}

                {/* Snowy pedestal */}
                <ellipse cx="260" cy="524" rx="184" ry="34" fill="url(#snowPedestalGrad)" />
                <ellipse cx="260" cy="516" rx="146" ry="20" fill="#ffffff" opacity="0.55" />
                <ellipse cx="260" cy="515" rx="58" ry="12" fill="#0d292d" opacity="0.22" />

                {/* Tree trunk */}
                <rect x="236" y="466" width="48" height="52" rx="6" fill="#5b371f" />
                <rect x="242" y="466" width="12" height="52" fill="#71482b" opacity="0.45" />

                {/* Layered Pine Tree Silhouette */}
                {/* Tier 4 (Bottom) */}
                <polygon
                  points="260,326 82,474 130,482 176,472 220,486 260,476 304,486 348,472 392,482 438,474"
                  fill="url(#tierBot)"
                  filter="url(#softShadow)"
                />
                {/* Tier 3 */}
                <polygon
                  points="260,240 118,378 166,386 212,376 260,390 310,376 356,386 402,378"
                  fill="url(#tierMid2)"
                  filter="url(#softShadow)"
                />
                {/* Tier 2 */}
                <polygon
                  points="260,162 152,290 196,298 234,288 260,300 290,288 326,298 368,290"
                  fill="url(#tierMid1)"
                  filter="url(#softShadow)"
                />
                {/* Tier 1 (Top) */}
                <polygon
                  points="260,92 186,206 222,212 260,202 298,212 334,206"
                  fill="url(#tierTop)"
                  filter="url(#softShadow)"
                />

                {/* Soft frosted snow caps on bough tips */}
                <g stroke="#e9f7ff" strokeOpacity="0.48" strokeWidth="3.2" strokeLinecap="round" fill="none">
                  <path d="M192 204 Q222 214 252 204" />
                  <path d="M270 204 Q300 214 328 204" />
                  <path d="M158 288 Q196 298 234 288" />
                  <path d="M286 288 Q328 298 364 288" />
                  <path d="M124 376 Q166 386 210 376" />
                  <path d="M312 376 Q356 386 398 376" />
                  <path d="M90 472 Q132 482 174 472" />
                  <path d="M348 472 Q390 482 430 472" />
                </g>

                {/* Draped golden garland ribbons */}
                <g
                  fill="none"
                  stroke="#f5c469"
                  strokeOpacity="0.72"
                  strokeWidth="3"
                  strokeLinecap="round"
                >
                  <path d="M220 168 Q264 198 308 166" />
                  <path d="M182 246 Q260 288 338 244" />
                  <path d="M148 332 Q259 384 370 330" />
                  <path d="M116 422 Q259 478 402 420" />
                </g>

                {/* Gift boxes nestled on the snowy base */}
                <g filter="url(#softShadow)">
                  {/* Left coral gift */}
                  <rect x="146" y="474" width="62" height="48" rx="5" fill="#e63d3d" />
                  <rect x="172" y="474" width="10" height="48" fill="#f5c469" />
                  <rect x="146" y="494" width="62" height="8" fill="#f5c469" />
                  <path d="M177 474 C166 462, 158 470, 174 474 C190 470, 186 462, 177 474 Z" fill="#f8d58a" />

                  {/* Right gold gift */}
                  <rect x="314" y="478" width="56" height="44" rx="5" fill="#d9a13b" />
                  <rect x="337" y="478" width="9" height="44" fill="#f24c4c" />
                  <rect x="314" y="496" width="56" height="8" fill="#f24c4c" />
                  <path d="M341 478 C331 467, 325 474, 340 478 C355 474, 350 467, 341 478 Z" fill="#ff6666" />

                  {/* Center-right cream gift */}
                  <rect x="276" y="492" width="42" height="34" rx="4" fill="#fff5e4" />
                  <rect x="293" y="492" width="7" height="34" fill="#0d6b4c" />
                  <rect x="276" y="505" width="42" height="6" fill="#0d6b4c" />
                </g>

                {/* Animated twinkling string lights */}
                <g filter="url(#bulbGlow)" className="pointer-events-none">
                  {LIGHT_BULBS.map((bulb, i) => {
                    const pal = getBulbPalette(lightMode, bulb.colorIdx);
                    return (
                      <g
                        key={i}
                        className={bulb.group === 'a' ? 'tree-light-a' : 'tree-light-b'}
                        style={{ animationDelay: `${bulb.delay}s` }}
                      >
                        <circle cx={bulb.x} cy={bulb.y} r="7.5" fill={pal.glow} opacity="0.45" />
                        <circle cx={bulb.x} cy={bulb.y} r="4.3" fill={pal.fill} />
                      </g>
                    );
                  })}
                </g>

                {/* Placed ornaments */}
                {ornaments.map((item) => (
                  <TreeOrnamentShape key={item.id} item={item} />
                ))}

                {/* Glowing Top Star (with faint dashed outline invite when unlit) */}
                {hasStar ? (
                  <g className="pointer-events-none">
                    <circle cx="260" cy="82" r="54" fill="url(#starGlowHalo)" className="tree-star-halo" />
                    <polygon
                      points="260,54 268.6,72.2 288.6,74.8 274,88.6 277.6,108.4 260,98.6 242.4,108.4 246,88.6 231.4,74.8 251.4,72.2"
                      fill="url(#treeStarFill)"
                      stroke="#fff7cf"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                      filter="url(#softShadow)"
                    />
                  </g>
                ) : (
                  <g className="pointer-events-none" opacity="0.55">
                    <polygon
                      points="260,58 267,73 283,75 271,86 274,102 260,94 246,102 249,86 237,75 253,73"
                      fill="none"
                      stroke="#f5c469"
                      strokeWidth="1.6"
                      strokeDasharray="4 4"
                    />
                  </g>
                )}

                {/* Gentle sparkle bursts when placing ornaments */}
                {sparkles.map((sp) => (
                  <g
                    key={sp.id}
                    transform={`translate(${sp.x} ${sp.y})`}
                    className="tree-sparkle-burst pointer-events-none"
                  >
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                      <line
                        key={deg}
                        x1="0"
                        y1="-10"
                        x2="0"
                        y2="-24"
                        stroke={sp.color}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        transform={`rotate(${deg})`}
                      />
                    ))}
                    <circle cx="0" cy="0" r="5" fill="#fffbe0" />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Right Control Panel & Instant Greeting Card Exporter */}
          <div className="lg:col-span-5 rounded-[28px] bg-[#fffdf9] text-[#1e242b] p-6 sm:p-7 border border-[#f5c469]/45 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.45)] flex flex-col justify-between gap-6">
            {/* Ornament Palette */}
            <div>
              <h3 className="font-display font-bold text-lg text-[#1e242b]">
                Bezak o‘yinchoqlari
              </h3>
              <p className="text-xs text-[#64707d] mt-1 leading-relaxed">
                O‘yinchoqni bosing — u darhol archaga joylashadi. Yoki tanlab, archa shoxlariga o‘zingiz bosing.
              </p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ORNAMENT_PALETTE.map((item) => {
                  const isActive = selectedTool === item.type;
                  const isStarLit = item.type === 'star' && hasStar;
                  return (
                    <button
                      key={item.type}
                      type="button"
                      onClick={() => handlePaletteClick(item.type)}
                      className={`group flex items-center gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                        item.type === 'star' ? 'sm:col-span-2' : ''
                      } ${
                        isActive || isStarLit
                          ? 'border-[#f24c4c] bg-[#fff5f2] shadow-[0_6px_18px_-10px_rgba(242,76,76,0.45)]'
                          : 'border-slate-200 bg-white hover:border-[#f5c469] hover:bg-[#fffaf0]'
                      }`}
                    >
                      <span className="transition-transform duration-150 group-hover:scale-110">
                        <OrnamentIcon type={item.type} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-bold text-[#1e242b] leading-snug truncate">
                          {item.label}
                        </span>
                        <span className="block text-[11px] text-[#64707d] leading-snug">
                          {item.type === 'star'
                            ? hasStar
                              ? 'Archa tepasida porlayapti'
                              : item.sub
                            : item.sub}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* String Lights Mode Switcher */}
            <div>
              <h3 className="font-display font-bold text-[15px] text-[#1e242b] mb-2.5">
                Chiroqlar rejimi
              </h3>
              <div className="space-y-2" role="radiogroup" aria-label="Chiroqlar rejimi">
                {LIGHT_MODES.map((mode) => {
                  const active = lightMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setLightMode(mode.id);
                        playOrnamentChime(false);
                      }}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                        active
                          ? 'border-[#183336] bg-[#183336] text-white shadow-sm'
                          : 'border-slate-200 bg-white text-[#1e242b] hover:border-[#f5c469] hover:bg-[#fffaf0]'
                      }`}
                    >
                      <span className="text-[13px] font-semibold whitespace-nowrap truncate">
                        {mode.label}
                      </span>
                      <span
                        className={`text-[11px] whitespace-nowrap hidden sm:inline ${
                          active ? 'text-[#f5c469]' : 'text-[#64707d]'
                        }`}
                      >
                        {active ? 'Faol' : mode.description.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Undo & Reset Controls */}
              <div className="mt-3.5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleUndo}
                  disabled={ornaments.length === 0}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-[#183336] disabled:opacity-45 disabled:hover:border-slate-200 px-3 py-2 text-xs font-semibold text-[#1e242b] transition-colors whitespace-nowrap"
                >
                  <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Orqaga</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:border-[#f24c4c] hover:text-[#f24c4c] px-3 py-2 text-xs font-semibold text-[#1e242b] transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>🔄 Tozalash</span>
                </button>
              </div>
            </div>

            {/* Instant Greeting Card PNG Export */}
            <div className="pt-5 border-t border-slate-200/85 space-y-3">
              <div>
                <label
                  htmlFor="greeting-recipient-input"
                  className="block font-display font-bold text-[15px] text-[#1e242b] mb-1.5"
                >
                  Tabriknoma egasi ismi
                </label>
                <input
                  id="greeting-recipient-input"
                  type="text"
                  maxLength={36}
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="Masalan: Sardor yoki Aziza"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#1e242b] placeholder:text-slate-400 focus:border-[#f24c4c] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={handleExportPng}
                disabled={exporting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f24c4c] via-[#e26338] to-[#e3a83b] hover:from-[#dc3b3b] hover:via-[#cf522b] hover:to-[#d1962b] text-white font-bold text-xs sm:text-[13px] tracking-wide px-5 py-3.5 shadow-[0_14px_28px_-10px_rgba(242,76,76,0.58)] transition-all hover:-translate-y-0.5 disabled:opacity-60 whitespace-nowrap"
              >
                {exporting ? (
                  <Sparkles className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>📸 Bezatilgan Archani Yuklab Olish (PNG)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
