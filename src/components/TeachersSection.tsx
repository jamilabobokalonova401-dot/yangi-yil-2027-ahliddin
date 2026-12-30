import React, { useEffect, useState } from 'react';
import { Translations } from '../data/translations';
import { SafeImage } from './SafeImage';

interface TeachersSectionProps {
  t: Translations['teachers'];
  onToast: (msg: string) => void;
  onFireworks: () => void;
}

const STORAGE_KEY = 'yy2027_teacher_applause_v1';

type TeacherItem = Translations['teachers']['items'][number];

// Delicate 6-pointed crystalline SVG snowflake for soft ivory section accents
const CrystalSnowflake: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {[0, 60, 120, 180, 240, 300].map((angle) => (
      <g key={angle} transform={`translate(32 32) rotate(${angle})`}>
        <line
          x1="0"
          y1="0"
          x2="0"
          y2="-24"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <polyline
          points="-5,-13 0,-18 5,-13"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="-3.5,-7 0,-11 3.5,-7"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    ))}
    <circle cx="32" cy="32" r="2.2" fill="currentColor" />
  </svg>
);

interface TeacherCardProps {
  teacher: TeacherItem;
  count: number;
  applauseLabel: string;
  popping: boolean;
  onApplaud: () => void;
}

const TeacherCard: React.FC<TeacherCardProps> = ({
  teacher,
  count,
  applauseLabel,
  popping,
  onApplaud,
}) => {
  const [transform, setTransform] = useState('perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    try {
      if (
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return;
      }
    } catch {
      // ignore matchMedia errors
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 7.5;
    const rotateX = (0.5 - py) * 7.5;
    setTransform(
      `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px)`
    );
  };

  const handleMouseLeave = () => {
    setTransform('perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  return (
    <div
      className="teacher-card-shell group h-full"
      style={{ transform }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <article className="h-full rounded-[24px] bg-white p-4 sm:p-5 flex flex-col shadow-[0_14px_34px_-22px_rgba(30,36,43,0.18)]">
        {/* Top 3:4 Vertical Portrait Frame */}
        <div className="relative w-full aspect-[3/4] rounded-[20px] overflow-hidden bg-[#f4ece3] mb-5">
          <SafeImage
            src={teacher.image}
            alt={`${teacher.name} — ${teacher.role}`}
            fallbackTitle={teacher.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1e242b]/30 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"
          />
        </div>

        {/* Name & Subject Role */}
        <div className="text-center px-1">
          <h3 className="font-display font-extrabold text-[22px] sm:text-2xl text-[#1e242b] tracking-tight leading-snug">
            {teacher.name}
          </h3>
          <p className="mt-1 text-xs sm:text-[13px] font-semibold text-[#c93838] leading-snug">
            {teacher.role}
          </p>
        </div>

        {/* Thin golden hairline divider */}
        <div
          aria-hidden="true"
          className="my-4 mx-auto w-14 h-[2px] rounded-full bg-gradient-to-r from-[#f5c469]/30 via-[#e3b24c] to-[#f24c4c]/60"
        />

        {/* Inspiring New Year 2027 Message */}
        <p className="flex-1 text-[13.5px] sm:text-[14px] leading-[1.7] text-[#55616e] text-center px-1">
          “{teacher.greeting}”
        </p>

        {/* Interactive Applause Counter Button */}
        <div className="mt-6 pt-1">
          <button
            type="button"
            onClick={onApplaud}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#f24c4c]/25 bg-[#fff5ee] hover:bg-gradient-to-r hover:from-[#f24c4c] hover:to-[#e3a83c] hover:border-transparent text-[#9f2020] hover:text-white font-bold text-xs sm:text-[13px] tracking-tight py-3 px-4 transition-all duration-200 active:scale-95 whitespace-nowrap shadow-[0_6px_18px_-12px_rgba(242,76,76,0.45)] ${
              popping ? 'animate-applause-pop' : ''
            }`}
          >
            <span>{applauseLabel}</span>
            <span className="inline-flex items-center justify-center min-w-[28px] px-1.5 py-0.5 rounded-full bg-white/90 text-[#1e242b] text-[11.5px] font-extrabold tabular-nums">
              {count}
            </span>
          </button>
        </div>
      </article>
    </div>
  );
};

export const TeachersSection: React.FC<TeachersSectionProps> = ({
  t,
  onToast,
  onFireworks,
}) => {
  const [counts, setCounts] = useState<Record<string, number>>(() => {
    const defaults: Record<string, number> = {};
    for (const item of t.items) {
      defaults[item.id] = item.initialApplause;
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const obj = parsed as Record<string, unknown>;
          for (const item of t.items) {
            const val = obj[item.id];
            if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
              defaults[item.id] = Math.floor(val);
            }
          }
        }
      }
    } catch {
      // ignore storage errors
    }
    return defaults;
  });

  const [poppingId, setPoppingId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
    } catch {
      // ignore storage errors
    }
  }, [counts]);

  const handleApplaud = (teacher: TeacherItem) => {
    const nextVal = (counts[teacher.id] ?? teacher.initialApplause) + 1;
    setCounts((prev) => ({
      ...prev,
      [teacher.id]: nextVal,
    }));
    setPoppingId(teacher.id);
    window.setTimeout(() => {
      setPoppingId((cur) => (cur === teacher.id ? null : cur));
    }, 300);

    onToast(`${teacher.name} ${t.applauseToast}`);
    if (nextVal % 5 === 0) {
      onFireworks();
    }
  };

  return (
    <section
      id="ustozlar"
      className="relative overflow-hidden bg-[#fffaf5] py-18 lg:py-24 border-y border-[#f5c469]/30"
    >
      {/* Subtle crystalline snowflake background accents */}
      <CrystalSnowflake className="hidden sm:block absolute top-10 left-[4%] w-20 h-20 text-[#d8b16a]/30" />
      <CrystalSnowflake className="hidden md:block absolute top-24 right-[6%] w-14 h-14 text-[#f24c4c]/18" />
      <CrystalSnowflake className="hidden sm:block absolute bottom-12 left-[10%] w-12 h-12 text-[#8cb8d6]/32" />
      <CrystalSnowflake className="hidden md:block bottom-14 right-[4%] absolute w-24 h-24 text-[#d8b16a]/25" />

      {/* Soft warm radial corner glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-[#f5c469]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#f24c4c]/8 blur-3xl"
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Centered Editorial Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-14">
          <p className="text-[11.5px] font-bold tracking-[0.18em] text-[#c93838] mb-3">
            {t.eyebrow}
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.4vw,2.65rem)] leading-[1.14] tracking-tight text-[#1e242b] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#64707d] max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Symmetrical 3-Column Teacher Portrait Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {t.items.map((teacher) => (
            <TeacherCard
              key={teacher.id}
              teacher={teacher}
              count={counts[teacher.id] ?? teacher.initialApplause}
              applauseLabel={t.applauseBtn}
              popping={poppingId === teacher.id}
              onApplaud={() => handleApplaud(teacher)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
