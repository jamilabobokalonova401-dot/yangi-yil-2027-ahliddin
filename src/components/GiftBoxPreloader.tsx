import React, { useCallback, useEffect, useState } from 'react';

type PreloaderPhase = 'bounce' | 'open' | 'reveal' | 'done';

interface ParticleSpec {
  id: number;
  dx: string;
  dy: string;
  size: number;
  delay: string;
  color: string;
  shape: 'star' | 'dot';
}

// Deterministic golden stardust burst radiating upward & outward from both boxes
const STARDUST_PARTICLES: ParticleSpec[] = [
  { id: 0, dx: '-185px', dy: '-155px', size: 14, delay: '0ms', color: '#fff6c2', shape: 'star' },
  { id: 1, dx: '-138px', dy: '-210px', size: 9, delay: '40ms', color: '#f5c469', shape: 'dot' },
  { id: 2, dx: '-86px', dy: '-240px', size: 16, delay: '20ms', color: '#ffe588', shape: 'star' },
  { id: 3, dx: '-42px', dy: '-205px', size: 7, delay: '80ms', color: '#ffffff', shape: 'dot' },
  { id: 4, dx: '0px', dy: '-255px', size: 18, delay: '10ms', color: '#fff8d4', shape: 'star' },
  { id: 5, dx: '48px', dy: '-215px', size: 8, delay: '60ms', color: '#f5c469', shape: 'dot' },
  { id: 6, dx: '96px', dy: '-238px', size: 15, delay: '30ms', color: '#ffe38a', shape: 'star' },
  { id: 7, dx: '148px', dy: '-198px', size: 10, delay: '70ms', color: '#fff1b8', shape: 'dot' },
  { id: 8, dx: '192px', dy: '-148px', size: 14, delay: '15ms', color: '#fff7c8', shape: 'star' },
  { id: 9, dx: '-224px', dy: '-96px', size: 8, delay: '95ms', color: '#ffd978', shape: 'dot' },
  { id: 10, dx: '228px', dy: '-92px', size: 9, delay: '85ms', color: '#ffd978', shape: 'dot' },
  { id: 11, dx: '-160px', dy: '-60px', size: 11, delay: '110ms', color: '#ffffff', shape: 'star' },
  { id: 12, dx: '164px', dy: '-62px', size: 11, delay: '105ms', color: '#ffffff', shape: 'star' },
  { id: 13, dx: '-115px', dy: '-128px', size: 7, delay: '50ms', color: '#fff3c4', shape: 'dot' },
  { id: 14, dx: '118px', dy: '-132px', size: 7, delay: '55ms', color: '#fff3c4', shape: 'dot' },
  { id: 15, dx: '-64px', dy: '-168px', size: 12, delay: '90ms', color: '#f5c469', shape: 'star' },
  { id: 16, dx: '66px', dy: '-170px', size: 12, delay: '95ms', color: '#f5c469', shape: 'star' },
  { id: 17, dx: '-24px', dy: '-145px', size: 6, delay: '120ms', color: '#ffe58f', shape: 'dot' },
  { id: 18, dx: '26px', dy: '-148px', size: 6, delay: '115ms', color: '#ffe58f', shape: 'dot' },
  { id: 19, dx: '-205px', dy: '-185px', size: 8, delay: '65ms', color: '#f8d58a', shape: 'dot' },
  { id: 20, dx: '206px', dy: '-182px', size: 8, delay: '75ms', color: '#f8d58a', shape: 'dot' },
  { id: 21, dx: '-12px', dy: '-220px', size: 10, delay: '130ms', color: '#ffffff', shape: 'dot' },
];

const AMBIENT_SPARKLES = [
  { top: '16%', left: '14%', size: 16, delay: '0s' },
  { top: '22%', right: '16%', size: 20, delay: '0.35s' },
  { top: '68%', left: '18%', size: 14, delay: '0.65s' },
  { top: '72%', right: '15%', size: 18, delay: '0.2s' },
  { top: '34%', left: '28%', size: 12, delay: '0.8s' },
  { top: '30%', right: '26%', size: 14, delay: '0.5s' },
  { top: '14%', left: '48%', size: 15, delay: '0.4s' },
  { top: '80%', left: '44%', size: 12, delay: '0.9s' },
];

const FourPointStar: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z"
      fill={color}
    />
  </svg>
);

// Sculpted 3D-style wrapped gift box with animated popping lid
interface GiftBoxSvgProps {
  variant: 'crimson' | 'gold';
  isOpen: boolean;
  className?: string;
}

const GiftBoxSvg: React.FC<GiftBoxSvgProps> = ({ variant, isOpen, className = '' }) => {
  const isCrimson = variant === 'crimson';
  const boxGradId = isCrimson ? 'giftBodyCrimson' : 'giftBodyGold';
  const sideGradId = isCrimson ? 'giftSideCrimson' : 'giftSideGold';
  const lidGradId = isCrimson ? 'giftLidCrimson' : 'giftLidGold';
  const ribbonColor = isCrimson ? '#f6c85e' : '#c81d25';
  const ribbonDark = isCrimson ? '#c98e1e' : '#8b0c13';
  const ribbonShine = isCrimson ? '#fff2b8' : '#ff6b6b';

  return (
    <svg
      viewBox="0 0 180 190"
      className={`overflow-visible drop-shadow-[0_26px_38px_rgba(32,0,4,0.62)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="giftBodyCrimson" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e53935" />
          <stop offset="55%" stopColor="#b71c1c" />
          <stop offset="100%" stopColor="#7a0910" />
        </linearGradient>
        <linearGradient id="giftSideCrimson" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#991119" />
          <stop offset="100%" stopColor="#58060c" />
        </linearGradient>
        <linearGradient id="giftLidCrimson" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="60%" stopColor="#c81d25" />
          <stop offset="100%" stopColor="#890b13" />
        </linearGradient>

        <linearGradient id="giftBodyGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe89e" />
          <stop offset="50%" stopColor="#f0b742" />
          <stop offset="100%" stopColor="#b87810" />
        </linearGradient>
        <linearGradient id="giftSideGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cf9120" />
          <stop offset="100%" stopColor="#8a5607" />
        </linearGradient>
        <linearGradient id="giftLidGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff3bd" />
          <stop offset="55%" stopColor="#f5c452" />
          <stop offset="100%" stopColor="#c28315" />
        </linearGradient>

        <radialGradient id="insideGlow" cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#fffde0" />
          <stop offset="45%" stopColor="#f7cc60" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#c81d25" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm radiant interior light emerging when lid pops open */}
      {isOpen && (
        <g className="preloader-glow-burst pointer-events-none">
          <ellipse cx="90" cy="84" rx="74" ry="52" fill="url(#insideGlow)" />
        </g>
      )}

      {/* Ground shadow */}
      <ellipse cx="92" cy="176" rx="64" ry="12" fill="rgba(26,0,4,0.48)" />

      {/* 3D Gift Base Body */}
      <g>
        {/* Front face */}
        <path
          d="M28 84 L112 96 L112 170 L28 156 Z"
          fill={`url(#${boxGradId})`}
        />
        {/* Right side face (darker for 3D depth) */}
        <path
          d="M112 96 L154 80 L154 152 L112 170 Z"
          fill={`url(#${sideGradId})`}
        />
        {/* Interior dark rim peeking out when lid is open */}
        {isOpen && (
          <path
            d="M28 84 L74 68 L154 80 L112 96 Z"
            fill="#fff2ad"
            stroke="#f5c469"
            strokeWidth="1.5"
          />
        )}

        {/* Vertical Ribbon — Front */}
        <path d="M62 89 L78 91 L78 164 L62 162 Z" fill={ribbonColor} />
        <path d="M65 89 L69 90 L69 163 L65 162 Z" fill={ribbonShine} opacity="0.52" />

        {/* Vertical Ribbon — Side */}
        <path d="M128 90 L140 85 L140 158 L128 163 Z" fill={ribbonDark} />
        <path d="M131 89 L134 88 L134 160 L131 162 Z" fill={ribbonColor} opacity="0.6" />

        {/* Subtle horizontal specular gloss */}
        <path d="M30 88 L110 99" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="2" />
      </g>

      {/* Popping 3D Gift Lid + Satin Bow */}
      <g
        className={
          isOpen
            ? isCrimson
              ? 'preloader-lid-left'
              : 'preloader-lid-right'
            : ''
        }
      >
        {/* Top lid surface */}
        <path
          d="M20 72 L72 54 L162 68 L112 86 Z"
          fill={`url(#${lidGradId})`}
        />
        {/* Front lid lip */}
        <path
          d="M20 72 L112 86 L112 104 L20 90 Z"
          fill={`url(#${boxGradId})`}
        />
        {/* Right side lid lip */}
        <path
          d="M112 86 L162 68 L162 86 L112 104 Z"
          fill={`url(#${sideGradId})`}
        />

        {/* Crossed Ribbon across Lid Top */}
        <path d="M58 78 L108 60 L124 62 L74 80 Z" fill={ribbonColor} />
        <path d="M44 64 L136 78 L122 83 L32 69 Z" fill={ribbonColor} opacity="0.92" />

        {/* Ribbon down front lip */}
        <path d="M58 78 L75 80 L75 98 L58 96 Z" fill={ribbonColor} />
        {/* Ribbon down side lip */}
        <path d="M129 80 L142 75 L142 93 L129 98 Z" fill={ribbonDark} />

        {/* Sculpted Multi-Loop Satin Bow */}
        <g transform="translate(88 64)">
          {/* Back shadow loops */}
          <path
            d="M0 0 C-18 -24, -44 -20, -34 2 C-28 12, -10 8, 0 0 Z"
            fill={ribbonDark}
          />
          <path
            d="M0 0 C18 -24, 44 -20, 34 2 C28 12, 10 8, 0 0 Z"
            fill={ribbonDark}
          />
          {/* Front bright loops */}
          <path
            d="M-2 0 C-14 -30, -40 -26, -32 -2 C-28 6, -12 5, -2 0 Z"
            fill={ribbonColor}
            stroke={ribbonShine}
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          <path
            d="M2 0 C14 -30, 40 -26, 32 -2 C28 6, 12 5, 2 0 Z"
            fill={ribbonColor}
            stroke={ribbonShine}
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
          {/* Bow tails */}
          <path d="M-4 3 Q-18 16 -24 22 L-16 20 L-10 26 Q-6 14 -1 4 Z" fill={ribbonDark} />
          <path d="M4 3 Q18 16 24 22 L16 20 L10 26 Q6 14 1 4 Z" fill={ribbonColor} />
          {/* Center knot */}
          <ellipse cx="0" cy="0" rx="8.5" ry="7" fill={ribbonColor} stroke={ribbonShine} strokeWidth="1.2" />
        </g>
      </g>
    </svg>
  );
};

export const GiftBoxPreloader: React.FC = () => {
  const [phase, setPhase] = useState<PreloaderPhase>('bounce');
  const timersRef = React.useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const handleSkip = useCallback(() => {
    clearAllTimers();
    document.body.style.overflow = '';
    setPhase('reveal');
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('done');
      }, 420)
    );
  }, [clearAllTimers]);

  useEffect(() => {
    // Prevent background scroll strictly while preloader curtain is active
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let reduced = false;
    try {
      reduced =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      reduced = false;
    }

    if (reduced) {
      timersRef.current.push(window.setTimeout(() => setPhase('open'), 180));
      timersRef.current.push(window.setTimeout(() => setPhase('reveal'), 900));
      timersRef.current.push(window.setTimeout(() => setPhase('done'), 1300));
    } else {
      // Exact 2.8s festive opening sequence:
      // 0.0s – 1.4s: Bounce & wiggle
      // 1.4s – 2.2s: Lids pop open, stardust bursts, greeting rises
      // 2.2s – 2.8s: Crimson curtain smoothly fades open to reveal website
      timersRef.current.push(window.setTimeout(() => setPhase('open'), 1400));
      timersRef.current.push(window.setTimeout(() => setPhase('reveal'), 2200));
      timersRef.current.push(window.setTimeout(() => setPhase('done'), 2800));
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      clearAllTimers();
    };
  }, [clearAllTimers]);

  // Ensure overflow is always restored as soon as phase becomes 'reveal' or 'done'
  useEffect(() => {
    if (phase === 'reveal' || phase === 'done') {
      document.body.style.overflow = '';
    }
  }, [phase]);

  if (phase === 'done') return null;

  const isOpen = phase === 'open' || phase === 'reveal';
  const isRevealing = phase === 'reveal';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Yangi Yil 2027 bayram portali ochilmoqda"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isRevealing ? 'opacity-0 scale-[1.04] pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        background: 'radial-gradient(circle at center, #c81d25 0%, #9b111e 48%, #6e0810 100%)',
      }}
    >
      {/* Subtle festive warm ambient glow behind the gift boxes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[520px] h-[520px] rounded-full blur-3xl opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(246, 200, 94, 0.42) 0%, rgba(200, 29, 37, 0.14) 55%, transparent 72%)',
        }}
      />

      {/* Ambient twinkling golden sparkles */}
      {AMBIENT_SPARKLES.map((s, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="pointer-events-none absolute preloader-sparkle"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            animationDelay: s.delay,
          }}
        >
          <FourPointStar size={s.size} color="#ffe799" />
        </div>
      ))}

      {/* Center Stage: Greeting rising above the two bouncing/opening gift boxes */}
      <div className="relative flex flex-col items-center justify-center px-4">
        {/* Rising Festive Greeting (Phase 2) */}
        <div
          className={`mb-5 sm:mb-7 text-center transition-opacity duration-200 ${
            isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <p
            className={`font-display font-extrabold text-[clamp(1.45rem,4.4vw,2.75rem)] tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-b from-[#fffdf0] via-[#ffe696] to-[#f0b440] drop-shadow-[0_4px_24px_rgba(255,220,120,0.65)] ${
              isOpen ? 'preloader-greeting' : ''
            }`}
          >
            ✨ YANGI YIL 2027 MUBORAK! ✨
          </p>
        </div>

        {/* Two Floating 3D-Style Gift Boxes + Golden Stardust Burst */}
        <div className="relative flex items-end justify-center gap-3 sm:gap-7">
          {/* Stardust Particles bursting from center when lids open */}
          {isOpen && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 z-20"
            >
              {STARDUST_PARTICLES.map((p) => (
                <span
                  key={p.id}
                  className="absolute preloader-stardust"
                  style={
                    {
                      '--dx': p.dx,
                      '--dy': p.dy,
                      animationDelay: p.delay,
                    } as React.CSSProperties
                  }
                >
                  {p.shape === 'star' ? (
                    <FourPointStar size={p.size} color={p.color} />
                  ) : (
                    <span
                      className="block rounded-full"
                      style={{
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        boxShadow: `0 0 10px ${p.color}`,
                      }}
                    />
                  )}
                </span>
              ))}
            </div>
          )}

          {/* Left Crimson & Gold Gift Box */}
          <div className={!isOpen ? 'preloader-bounce-a' : 'transition-transform duration-500 translate-y-2'}>
            <GiftBoxSvg
              variant="crimson"
              isOpen={isOpen}
              className="w-[138px] sm:w-[178px] md:w-[196px] h-auto"
            />
          </div>

          {/* Right Gold & Crimson Gift Box */}
          <div className={!isOpen ? 'preloader-bounce-b' : 'transition-transform duration-500 translate-y-1'}>
            <GiftBoxSvg
              variant="gold"
              isOpen={isOpen}
              className="w-[126px] sm:w-[164px] md:w-[180px] h-auto"
            />
          </div>
        </div>
      </div>

      {/* Discreet Skip Link in Bottom-Right Corner */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-5 right-6 text-xs font-medium tracking-wide text-[#fff3d6]/70 hover:text-[#fffdf5] underline underline-offset-4 decoration-[#f5c469]/40 hover:decoration-[#fff3d6] transition-colors focus-visible:outline-2 focus-visible:outline-[#f5c469] focus-visible:outline-offset-4 rounded px-1 py-0.5"
      >
        Skip / O‘tkazib yuborish
      </button>
    </div>
  );
};
