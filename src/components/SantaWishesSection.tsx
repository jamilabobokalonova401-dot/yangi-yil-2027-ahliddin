import React, { useEffect, useState } from 'react';
import { Copy, Check, Gift, X } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { playOrnamentChime, playVictoryChime } from '../utils/audio';

interface SantaWishesSectionProps {
  onToast: (msg: string) => void;
  onFireworks: () => void;
}

interface SantaWish {
  id: number;
  title: string;
  p1: string;
  p2: string;
  signature: string;
}

const SANTA_ILLUSTRATION_URL = '/src/assets/images/santa_wishes_gifts_1798611263939.jpg';

const SANTA_WISHES: SantaWish[] = [
  {
    id: 1,
    title: 'Kod va Orzular Yili — 2027!',
    p1: 'Aziz do‘stlar, mehribon ota-onalar va Junior IT Academy’ning yorqin yosh dasturchilari! Kirib kelayotgan 2027-yil xonadoningizga tinchlik, cheksiz quvonch, mustahkam sog‘lik va iliq bayram kayfiyatini olib kelsin.',
    p2: 'Yangi yilda har bir yozgan kodingiz xatosiz ishlasin, har bir g‘oyangiz foydali loyihaga aylansin va eng jasur orzularingiz ro‘yobga chiqsin. Bilim, mehnat va mehr-oqibat doimo sizga hamroh bo‘lsin!',
    signature: '— Qorbobo & Shimoliy Ustaxona jamoasi',
  },
  {
    id: 2,
    title: 'Yangi Bilim va Zafarlar Tilagi',
    p1: '2027-yil sizga yangi dasturlash tillarini oson egallash, xalqaro musobaqalarda g‘olib bo‘lish va dunyoni yaxshiroq qiladigan ajoyib ilovalar yaratish kuchini bersin!',
    p2: 'Har qanday qiyinchilik faqat yangi kashfiyot eshigini ochuvchi kalitdir. Bir-biringizga yordam bering, ustozlaringizni qadrlang va hech qachon izlanishdan to‘xtamang.',
    signature: '— Qorbobo, Junior IT Academy do‘sti',
  },
  {
    id: 3,
    title: 'Oila va Do‘stlik Iliqligi',
    p1: 'Yangi yilning eng qimmatbaho sovg‘asi — yaqinlarimizning tabassumi va qo‘llab-quvvatlashidir. 2027-yil dasturxoningiz fayzli, ko‘nglingiz xotirjam va uyingiz doimo quvnoq kulguga to‘lsin.',
    p2: 'Har bir kuningiz yangi imkoniyatlar, samimiy uchrashuvlar va unutilmas xotiralarga boy bo‘lsin. Ota-onangizning duosi va do‘stlaringizning ishonchi sizni katta marralarga yetaklasin!',
    signature: '— Qorbobodan samimiy tabrik',
  },
  {
    id: 4,
    title: 'Ijodkorlik va Katta Startaplar',
    p1: 'Kichik bir satr koddan boshlangan g‘oya ertaga millionlab insonlar hayotini yengillashtiruvchi buyuk loyihaga aylanishi mumkin. Ahliddin kabi yosh ijodkorlar safi yanada kengaysin!',
    p2: '2027-yilda tasavvuringizga chegara qo‘ymang: o‘yinlar, sun’iy intellekt, veb-platformalar va foydali vositalar yarating. Har bir muvaffaqiyatingiz uchun qalbdan faxrlanamiz!',
    signature: '— Qorbobo & 2027 Sehrlari',
  },
  {
    id: 5,
    title: 'Porloq Kelajak va Ishonch',
    p1: 'Yangi yil kechasi soatlar o‘n ikkini urganida qilgan eng ezgu niyatingiz albatta ijobat bo‘lsin. 2027-yil sizga quvvat, sabr, o‘tkir zehn va yorqin g‘alabalar olib kelsin!',
    p2: 'Bayram sehrini yil bo‘yi saqlab qoling: har bir yangi tongni tabassum bilan qarshi oling va o‘z kelajagingizning mohir me’mori bo‘ling. Yangi Yil muborak!',
    signature: '— Qorbobo · 2027',
  },
];

// Crisp crimson-red Snowman / Santa line icon matching the editorial heading
const RedSnowmanIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    {/* Hat */}
    <path
      d="M14 11 L26 11 M16 11 L17 5.5 L23 5.5 L24 11"
      stroke="#dc2626"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Head */}
    <circle cx="20" cy="15.5" r="4.5" stroke="#dc2626" strokeWidth="2" />
    {/* Carrot nose */}
    <path d="M20 15.8 L23.5 16.5" stroke="#dc2626" strokeWidth="1.8" strokeLinecap="round" />
    {/* Scarf */}
    <path
      d="M15.5 20.5 Q20 22.8 24.5 20.5 M22.5 21.4 L23.5 26"
      stroke="#dc2626"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Body */}
    <path
      d="M15.2 21.5 C12.4 23.2 11.4 26.2 12.2 29.3 C13.2 33 16.3 35 20 35 C23.7 35 26.8 33 27.8 29.3 C28.6 26.2 27.6 23.2 24.8 21.5"
      stroke="#dc2626"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Buttons */}
    <circle cx="20" cy="26.5" r="1.1" fill="#dc2626" />
    <circle cx="20" cy="30.5" r="1.1" fill="#dc2626" />
    {/* Twig arms */}
    <path
      d="M12.3 25 L7.5 22 M27.7 25 L32.5 22"
      stroke="#dc2626"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

// Delicate pale crystalline snowflake for quiet corner accents
const SubtleSnowflake: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {[0, 60, 120, 180, 240, 300].map((angle) => (
      <g key={angle} transform={`translate(32 32) rotate(${angle})`}>
        <line x1="0" y1="0" x2="0" y2="-22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <polyline
          points="-5,-12 0,-17 5,-12"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    ))}
  </svg>
);

export const SantaWishesSection: React.FC<SantaWishesSectionProps> = ({
  onToast,
  onFireworks,
}) => {
  const [wishIndex, setWishIndex] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentWish = SANTA_WISHES[wishIndex];

  useEffect(() => {
    if (!letterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLetterOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [letterOpen]);

  const handleNextWish = () => {
    setWishIndex((prev) => (prev + 1) % SANTA_WISHES.length);
    playOrnamentChime(false);
  };

  const handleOpenLetter = () => {
    setLetterOpen(true);
    playVictoryChime();
    onFireworks();
  };

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard.writeText('QORBOBO2027');
      setCopied(true);
      onToast('🎁 QORBOBO2027 promokodi nusxalandi!');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onToast('Promokod: QORBOBO2027');
    }
  };

  return (
    <section
      id="qorbobo-tilaklari"
      aria-labelledby="santa-wishes-heading"
      className="relative bg-gradient-to-b from-white via-[#fffdf8] to-white py-16 lg:py-24 overflow-hidden"
    >
      {/* Subtle crystalline corner snowflakes */}
      <SubtleSnowflake className="hidden md:block absolute top-10 left-8 w-16 h-16 text-[#f24c4c]/12" />
      <SubtleSnowflake className="hidden md:block absolute bottom-12 right-10 w-20 h-20 text-[#e3b24c]/18" />

      <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Large cheerful illustrated Santa Claus with gift sack */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
              {/* Whisper-soft warm ambient oval under Santa */}
              <div
                aria-hidden="true"
                className="absolute inset-x-10 bottom-4 h-12 rounded-full bg-[#e3b24c]/14 blur-xl pointer-events-none"
              />
              <div className="w-full h-full animate-santa-float">
                <SafeImage
                  src={SANTA_ILLUSTRATION_URL}
                  alt="Rang-barang sovg‘alar va shirin tayoqchalar to‘la qizil qop ko‘targan quvnoq Qorbobo"
                  className="w-full h-full object-contain mix-blend-multiply select-none"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Clean editorial Uzbek New Year 2027 wishes */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <RedSnowmanIcon className="w-9 h-9 sm:w-10 sm:h-10" />
              <h2
                id="santa-wishes-heading"
                className="font-display font-extrabold text-[clamp(1.85rem,3.2vw,2.55rem)] leading-[1.15] tracking-tight text-[#1e242b] [text-wrap:balance]"
              >
                Qorbobo Tilaklari 2027
              </h2>
            </div>

            {/* Quiet unboxed metadata indicator */}
            <div className="text-xs font-medium text-[#64707d] tabular-nums">
              <span>Tilak {currentWish.id} / {SANTA_WISHES.length}</span>
              <span aria-hidden="true" className="mx-2 text-slate-300">·</span>
              <span className="text-[#c83333] font-semibold">{currentWish.title}</span>
            </div>

            {/* Animated wish paragraphs */}
            <div key={currentWish.id} className="space-y-4 animate-wish-fade max-w-[60ch]">
              <p className="text-[15.5px] leading-[1.78] text-[#475569]">
                {currentWish.p1}
              </p>
              <p className="text-[15.5px] leading-[1.78] text-[#475569]">
                {currentWish.p2}
              </p>
              <p className="text-[13.5px] font-semibold text-[#1e242b] pt-1">
                {currentWish.signature}
              </p>
            </div>

            {/* Subtle wish stepper dots (functional quick jump) */}
            <div className="flex items-center gap-2 pt-1" role="tablist" aria-label="Qorbobo tilaklari">
              {SANTA_WISHES.map((w, idx) => {
                const active = idx === wishIndex;
                return (
                  <button
                    key={w.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`${w.id}-tilak: ${w.title}`}
                    onClick={() => {
                      setWishIndex(idx);
                      playOrnamentChime(false);
                    }}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      active ? 'w-7 bg-[#dc2626]' : 'w-2 bg-slate-300 hover:bg-[#dc2626]/55'
                    }`}
                  />
                );
              })}
            </div>

            {/* Vibrant crimson-red primary CTA + quiet secondary letter action */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleNextWish}
                className="inline-flex items-center justify-center rounded-full bg-[#dc2626] hover:bg-[#b91c1c] text-white font-bold text-sm tracking-wide px-8 py-3.5 shadow-[0_14px_28px_-10px_rgba(220,38,38,0.52)] transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                Ko‘proq o‘qish
              </button>

              <button
                type="button"
                onClick={handleOpenLetter}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183336] hover:text-[#dc2626] underline underline-offset-4 decoration-[#e3b24c] hover:decoration-[#dc2626] transition-colors whitespace-nowrap"
              >
                <Gift className="w-4 h-4 text-[#dc2626]" aria-hidden="true" />
                <span>To‘liq maktub va sovg‘a</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Festive Letter Modal with 2027 Gift Bonus */}
      {letterOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0f2427]/65 backdrop-blur-xs"
          onClick={() => setLetterOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="santa-letter-modal-title"
        >
          <div
            className="relative w-full max-w-[540px] rounded-[28px] bg-[#fffdf8] border-2 border-[#e3b24c]/70 p-6 sm:p-8 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.45)] animate-wish-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLetterOpen(false)}
              aria-label="Maktubni yopish"
              className="absolute top-4 right-4 w-9 h-9 rounded-full border border-slate-200 bg-white hover:border-[#dc2626] hover:text-[#dc2626] flex items-center justify-center text-[#64707d] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-4 pr-8">
              <RedSnowmanIcon className="w-8 h-8" />
              <div>
                <p className="text-[11px] font-bold tracking-[0.14em] text-[#c83333]">
                  MAXSUS BAYRAM MAKTUBI
                </p>
                <h3
                  id="santa-letter-modal-title"
                  className="font-display font-extrabold text-xl text-[#1e242b]"
                >
                  Qorbobodan 2027 Sovg‘asi
                </h3>
              </div>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[#475569]">
              <p>
                Aziz ishtirokchi! Siz <strong>“Junior IT Academy”</strong> va <strong>Ahliddin — Yosh Ijodkor</strong> yaratgan bayram portalida Qorboboning maxfiy tabrik maktubini ochdingiz!
              </p>
              <p>
                2027-yilda bilim olishga bo‘lgan ishtiyoqingiz hech qachon so‘nmasin. Yangi yil dasturingiz va orzularingiz uchun ushbu maxsus bayram promokodi sizga kichik sovg‘amiz bo‘lsin:
              </p>
            </div>

            <div className="mt-5 rounded-2xl bg-gradient-to-r from-[#fff6df] via-[#fff1cc] to-[#ffe6e6] border border-[#e3b24c]/70 px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold text-[#7d4e00]">
                  2027 Maxsus Promokod
                </div>
                <div className="font-display font-extrabold text-xl tracking-wider text-[#b91c1c] tabular-nums">
                  QORBOBO2027
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPromo}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-bold px-4 py-2.5 transition-colors whitespace-nowrap"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Nusxalandi' : 'Nusxalash'}</span>
              </button>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 text-xs text-[#64707d]">
              <span className="font-semibold text-[#183336]">— Qorbobo · Shimoliy Qutb, 2027</span>
              <button
                type="button"
                onClick={() => setLetterOpen(false)}
                className="font-bold text-[#dc2626] hover:underline"
              >
                Rahmat, yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
