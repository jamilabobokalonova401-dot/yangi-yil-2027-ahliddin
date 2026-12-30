import React, { useEffect, useRef, useState } from 'react';
import {
  Gift,
  Music,
  VolumeX,
  Sparkles,
  MapPin,
  Calendar,
  Users,
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Check,
  User,
  UsersRound,
  Smile,
  Mail,
  Phone,
  Send,
  Instagram,
  Youtube,
  Menu,
  X,
  Play,
} from 'lucide-react';
import {
  ABOUT_SLIDES,
  EVENT_IMAGES,
  GALLERY_PHOTOS,
  GalleryPhoto,
  SCHEDULE_DAYS,
  TESTIMONIALS,
} from './data/eventData';
import { Lang, TRANSLATIONS } from './data/translations';
import { CanvasEffects, CanvasEffectsHandle } from './components/CanvasEffects';
import { SafeImage } from './components/SafeImage';
import { TicketModal } from './components/TicketModal';
import { InfoModal, InfoModalMode } from './components/InfoModal';
import { BonusModal } from './components/BonusModal';
import { WishesWall } from './components/WishesWall';
import { TeachersSection } from './components/TeachersSection';
import { TreeDecoratorSection } from './components/TreeDecoratorSection';
import { SantaWishesSection } from './components/SantaWishesSection';
import { AuthorSection } from './components/AuthorSection';
import { Toast } from './components/Toast';
import { QorboboWidget } from './components/QorboboWidget';
import { GiftBoxPreloader } from './components/GiftBoxPreloader';
import { jingleBellsPlayer } from './utils/audio';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  celebrated: boolean;
}

function calculateCountdown(): CountdownState {
  const now = new Date();
  const target = new Date(2027, 0, 1, 0, 0, 0);
  if (now.getTime() >= target.getTime()) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, celebrated: true };
  }
  const diff = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, celebrated: false };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export default function App() {
  const effectsRef = useRef<CanvasEffectsHandle | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('yy2027_lang') as Lang | null;
      if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved;
    } catch {
      // ignore storage errors
    }
    return 'uz';
  });

  const t = TRANSLATIONS[lang];

  const [countdown, setCountdown] = useState<CountdownState>(() => calculateCountdown());
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutSlide, setAboutSlide] = useState(0);
  const [activeDayId, setActiveDayId] = useState('dec-31');
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // Modals
  const [ticketOpen, setTicketOpen] = useState(false);
  const [selectedTierId, setSelectedTierId] = useState('kattalar');
  const [infoModalMode, setInfoModalMode] = useState<InfoModalMode>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [bonusOpen, setBonusOpen] = useState(false);

  // Toast
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Register Now Banner Form
  const [regName, setRegName] = useState('');
  const [regContact, setRegContact] = useState('');

  // Bottom Contact Form
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    try {
      localStorage.setItem('yy2027_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, t.pageTitle]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 4200);
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(calculateCountdown());
    }, 1000);
    return () => {
      window.clearInterval(id);
      jingleBellsPlayer.stop();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleToggleMusic = () => {
    const playing = jingleBellsPlayer.toggle();
    setMusicPlaying(playing);
    showToast(playing ? t.toasts.musicOn : t.toasts.musicOff);
  };

  const handleFireworks = () => {
    effectsRef.current?.launchFireworks(7);
    showToast(t.toasts.fireworks);
  };

  const openBooking = (tierId = 'kattalar') => {
    setSelectedTierId(tierId);
    setTicketOpen(true);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (regName.trim().length < 2 || regContact.trim().length < 4) {
      showToast(t.register.errorToast);
      return;
    }
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem('yy2027_registrations') || '[]');
      const existing = Array.isArray(parsed) ? parsed : [];
      localStorage.setItem(
        'yy2027_registrations',
        JSON.stringify([
          { name: regName.trim(), contact: regContact.trim(), date: new Date().toISOString() },
          ...existing,
        ])
      );
    } catch {
      // ignore storage errors
    }
    setRegName('');
    setRegContact('');
    effectsRef.current?.launchFireworks(4);
    showToast(t.register.successToast);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      contactName.trim().length < 2 ||
      !contactEmail.includes('@') ||
      contactMessage.trim().length < 4
    ) {
      showToast(t.footer.errorToast);
      return;
    }
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem('yy2027_messages') || '[]');
      const existing = Array.isArray(parsed) ? parsed : [];
      localStorage.setItem(
        'yy2027_messages',
        JSON.stringify([
          {
            name: contactName.trim(),
            email: contactEmail.trim(),
            message: contactMessage.trim(),
            date: new Date().toISOString(),
          },
          ...existing,
        ])
      );
    } catch {
      // ignore storage errors
    }
    setContactName('');
    setContactEmail('');
    setContactMessage('');
    showToast(t.footer.successToast);
  };

  const activeDayIdx = Math.max(
    0,
    t.schedule.days.findIndex((d) => d.id === activeDayId)
  );
  const activeDay = t.schedule.days[activeDayIdx] || t.schedule.days[0];
  const baseDay = SCHEDULE_DAYS[activeDayIdx] || SCHEDULE_DAYS[0];

  const currentAboutImg = ABOUT_SLIDES[aboutSlide] || ABOUT_SLIDES[0];
  const currentAboutText = t.about.slides[aboutSlide] || t.about.slides[0];
  const currentTestimonialText = t.testimonials.items[testimonialIdx] || t.testimonials.items[0];
  const currentTestimonialImg = TESTIMONIALS[testimonialIdx] || TESTIMONIALS[0];

  const navLinks = [
    { label: t.nav.home, href: '#bosh-sahifa' },
    { label: t.nav.about, href: '#tadbir-haqida' },
    { label: t.nav.schedule, href: '#jadval' },
    { label: t.nav.tickets, href: '#chiptalar' },
    { label: t.nav.reviews, href: '#fikrlar' },
  ];

  return (
    <div className="min-h-screen bg-white text-[#1e242b] relative">
      {/* Luxurious 2.8s opening gift box preloader curtain */}
      <GiftBoxPreloader />

      {/* Gentle falling snow & interactive fireworks canvas */}
      <CanvasEffects ref={effectsRef} snowEnabled={snowEnabled} />

      {/* 1. TOP CLEAN WHITE NAVBAR */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-100">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-3 lg:gap-5">
          <a
            href="#bosh-sahifa"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <span className="w-9 h-9 rounded-full bg-[#f24c4c] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Gift className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-display font-extrabold text-[17px] tracking-tight text-[#1e242b]">
              {t.brandName} <span className="text-[#f24c4c]">2027</span>
            </span>
          </a>

          <nav
            aria-label="Asosiy menyu"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13.5px] font-medium text-[#4a5562]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#f24c4c] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            {/* Language Switcher UZ / RU / EN */}
            <div
              className="flex items-center rounded-full bg-[#f7f8f9] p-0.5 border border-slate-200"
              role="group"
              aria-label="Language switcher"
            >
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    aria-pressed={active}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-[#f24c4c] text-white shadow-xs'
                        : 'text-[#64707d] hover:text-[#1e242b]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleToggleMusic}
              aria-pressed={musicPlaying}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors border ${
                musicPlaying
                  ? 'bg-[#f24c4c] border-[#f24c4c] text-white'
                  : 'bg-white border-slate-200 text-[#1e242b] hover:border-[#f24c4c] hover:text-[#f24c4c]'
              }`}
              title={t.nav.musicTitle}
            >
              {musicPlaying ? (
                <Music className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{musicPlaying ? t.nav.musicOn : t.nav.musicOff}</span>
            </button>
            <button
              type="button"
              onClick={() => setBonusOpen(true)}
              title={t.nav.quizTitle}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-gradient-to-r from-[#fff4d6] to-[#ffe4b5] hover:from-[#f5c469] hover:to-[#f24c4c] hover:text-white border border-[#e3b24c]/70 text-[#7d4e00] text-xs font-bold whitespace-nowrap shrink-0 transition-all"
            >
              <span>{t.nav.quizBtn}</span>
            </button>
            <button
              type="button"
              onClick={handleFireworks}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#183336] hover:bg-[#f24c4c] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.nav.fireworks}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Menyuni ochish"
            className="lg:hidden w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-[#1e242b]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3 shadow-lg">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-1.5 bg-[#f7f8f9] rounded-full p-1">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                      lang === opt.code ? 'bg-[#f24c4c] text-white' : 'text-[#64707d]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleFireworks();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#183336] text-white text-xs font-semibold"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.nav.fireworks}</span>
              </button>
            </div>
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#1e242b] hover:bg-[#f7f8f9] hover:text-[#f24c4c]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleToggleMusic}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full text-xs font-semibold border transition-colors ${
                  musicPlaying
                    ? 'bg-[#f24c4c] border-[#f24c4c] text-white'
                    : 'bg-white border-slate-200 text-[#1e242b]'
                }`}
              >
                {musicPlaying ? <Music className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                <span>{musicPlaying ? t.nav.musicOn : t.nav.musicOff}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setBonusOpen(true);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full bg-gradient-to-r from-[#fff4d6] to-[#ffe4b5] border border-[#e3b24c]/70 text-[#7d4e00] text-xs font-bold whitespace-nowrap"
              >
                <span>{t.nav.quizBtn}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 2. HERO BANNER — EXACT DIAGONAL SPLIT CORAL-RED & PHOTO LAYOUT */}
        <section
          id="bosh-sahifa"
          className="relative bg-white overflow-hidden pt-2 pb-10 lg:pb-14"
        >
          <div className="relative min-h-[460px] lg:min-h-[540px] flex flex-col lg:flex-row items-stretch">
            {/* Left Coral-Red Angled Block */}
            <div className="relative lg:w-[54%] z-10 flex items-center">
              <div
                className="hero-coral-shape absolute inset-y-0 -left-16 right-0 lg:right-4 bg-[#f24c4c] festive-dots rounded-br-[42px] shadow-[0_20px_50px_-20px_rgba(242,76,76,0.45)] overflow-hidden"
                aria-hidden="true"
              >
                <div className="absolute -top-16 -right-12 w-56 h-56 rounded-full bg-white/10" />
                <div className="absolute bottom-10 left-24 w-36 h-36 rounded-full bg-white/8" />
                <div className="absolute top-1/2 left-10 w-16 h-16 rounded-full border-2 border-white/15" />
                <div className="absolute top-16 right-28 w-10 h-10 rounded-full border border-white/20" />
              </div>

              <svg
                aria-hidden="true"
                viewBox="0 0 380 96"
                className="hidden sm:block absolute bottom-0 left-[12%] lg:left-[10%] w-[320px] lg:w-[360px] z-10 pointer-events-none select-none"
              >
                <g transform="translate(18, 22) rotate(12)">
                  <rect width="150" height="90" rx="6" fill="#d9a66c" />
                  <rect width="150" height="90" rx="6" fill="url(#kraftShade)" opacity="0.25" />
                  <rect x="66" y="0" width="18" height="90" fill="#c89255" opacity="0.6" />
                  <line
                    x1="0"
                    y1="36"
                    x2="150"
                    y2="36"
                    stroke="#a66f38"
                    strokeWidth="2.5"
                    strokeDasharray="5 3"
                  />
                </g>
                <g transform="translate(215, 28) rotate(-20)">
                  <path
                    d="M20,85 L20,26 C20,10 46,10 46,26"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="18"
                    strokeLinecap="round"
                  />
                  <path
                    d="M20,85 L20,26 C20,10 46,10 46,26"
                    fill="none"
                    stroke="#d42b2b"
                    strokeWidth="18"
                    strokeLinecap="round"
                    strokeDasharray="10 12"
                  />
                </g>
                <defs>
                  <linearGradient id="kraftShade" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#4a2c0a" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="relative z-20 w-full max-w-[610px] ml-auto mr-auto lg:mr-14 px-6 sm:px-10 py-14 lg:py-16 text-white">
                <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-white/90 mb-3">
                  {t.hero.eyebrow}
                </p>
                <h1 className="font-display font-extrabold text-[clamp(2.35rem,4.4vw,3.8rem)] leading-[1.06] tracking-tight text-white [text-wrap:balance]">
                  {t.hero.title}
                </h1>

                {countdown.celebrated ? (
                  <div className="mt-6 text-2xl sm:text-3xl font-display font-bold text-white">
                    {t.hero.celebrated}
                  </div>
                ) : (
                  <div
                    className="mt-7 inline-flex items-center gap-3 sm:gap-5 tabular-nums"
                    aria-label="Yangi yilgacha qolgan vaqt"
                  >
                    <div className="text-center">
                      <div className="font-display font-bold text-3xl sm:text-[42px] leading-none">
                        {pad2(countdown.days)}
                      </div>
                      <div className="text-[11px] sm:text-xs font-medium text-white/85 mt-1.5">
                        {t.hero.days}
                      </div>
                    </div>
                    <span className="text-2xl sm:text-3xl font-light text-white/60 -mt-5">:</span>
                    <div className="text-center">
                      <div className="font-display font-bold text-3xl sm:text-[42px] leading-none">
                        {pad2(countdown.hours)}
                      </div>
                      <div className="text-[11px] sm:text-xs font-medium text-white/85 mt-1.5">
                        {t.hero.hours}
                      </div>
                    </div>
                    <span className="text-2xl sm:text-3xl font-light text-white/60 -mt-5">:</span>
                    <div className="text-center">
                      <div className="font-display font-bold text-3xl sm:text-[42px] leading-none">
                        {pad2(countdown.minutes)}
                      </div>
                      <div className="text-[11px] sm:text-xs font-medium text-white/85 mt-1.5">
                        {t.hero.minutes}
                      </div>
                    </div>
                    <span className="text-2xl sm:text-3xl font-light text-white/60 -mt-5">:</span>
                    <div className="text-center">
                      <div className="font-display font-bold text-3xl sm:text-[42px] leading-none">
                        {pad2(countdown.seconds)}
                      </div>
                      <div className="text-[11px] sm:text-xs font-medium text-white/85 mt-1.5">
                        {t.hero.seconds}
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openBooking('kattalar')}
                    className="rounded-full bg-white hover:bg-slate-50 text-[#f24c4c] font-bold text-xs tracking-wider px-7 py-3.5 shadow-md transition-all hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    {t.hero.buyTicket}
                  </button>
                  <button
                    type="button"
                    onClick={() => setInfoModalMode('about')}
                    className="rounded-full border-2 border-white/80 hover:bg-white/15 text-white font-bold text-xs tracking-wider px-7 py-3 transition-colors whitespace-nowrap"
                  >
                    {t.hero.details}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Diagonal Rounded Photo Window */}
            <div className="relative lg:w-[46%] min-h-[300px] lg:min-h-[540px] flex items-center pl-4 sm:pl-6 lg:pl-8 pr-4 sm:pr-6 lg:pr-0 mt-6 lg:mt-0">
              <div className="relative w-full h-full lg:h-[520px] rounded-[28px] lg:rounded-l-[42px] lg:rounded-r-none overflow-hidden shadow-[0_24px_50px_-22px_rgba(0,0,0,0.22)] hero-coral-shape lg:-mr-16">
                <div className="w-full h-full lg:w-[132%] lg:-ml-[16%] hero-coral-inner">
                  <SafeImage
                    src={EVENT_IMAGES.heroGift}
                    alt={t.about.slides[0].alt}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              <button
                type="button"
                onClick={handleFireworks}
                aria-label={t.hero.fireworksBtnLabel}
                title={t.hero.fireworksBtnLabel}
                className="absolute bottom-6 right-8 lg:bottom-20 lg:left-1/2 lg:-translate-x-1/2 z-20 w-16 h-16 rounded-full bg-white text-[#f24c4c] shadow-[0_14px_30px_rgba(0,0,0,0.2)] hover:scale-110 transition-transform flex items-center justify-center"
              >
                <Play className="w-6 h-6 fill-[#f24c4c] ml-0.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* 3. "TADBIR HAQIDA" — 3-COLUMN CLEAN LAYOUT */}
        <section id="tadbir-haqida" className="bg-white py-16 lg:py-24">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              <div className="lg:col-span-4 space-y-5">
                <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1e242b] tracking-tight">
                  {t.about.title}
                </h2>
                <p className="text-[14.5px] leading-[1.75] text-[#64707d]">
                  {t.about.description}
                </p>
                <button
                  type="button"
                  onClick={() => setInfoModalMode('about')}
                  className="inline-flex items-center justify-center rounded-full bg-[#f24c4c] hover:bg-[#dc3b3b] text-white font-bold text-xs tracking-wider px-8 py-3.5 shadow-[0_10px_24px_-8px_rgba(242,76,76,0.6)] transition-all hover:-translate-y-0.5"
                >
                  {t.about.button}
                </button>
              </div>

              <div className="lg:col-span-4 flex flex-col items-center">
                <div className="w-full max-w-[330px] aspect-square rounded-2xl overflow-hidden shadow-[0_20px_40px_-18px_rgba(0,0,0,0.22)] relative">
                  <SafeImage
                    src={currentAboutImg.image}
                    alt={currentAboutText.alt}
                    className="w-full h-full object-cover transition-transform duration-300"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent px-4 py-3">
                    <p className="text-xs font-medium text-white">{currentAboutText.caption}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Prev"
                    onClick={() =>
                      setAboutSlide((i) => (i - 1 + ABOUT_SLIDES.length) % ABOUT_SLIDES.length)
                    }
                    className="w-9 h-9 rounded-full border border-slate-200 hover:border-[#f24c4c] hover:text-[#f24c4c] flex items-center justify-center transition-colors text-[#64707d]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-medium text-[#64707d] tabular-nums">
                    {aboutSlide + 1} / {ABOUT_SLIDES.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next"
                    onClick={() => setAboutSlide((i) => (i + 1) % ABOUT_SLIDES.length)}
                    className="w-9 h-9 rounded-full border border-slate-200 hover:border-[#f24c4c] hover:text-[#f24c4c] flex items-center justify-center transition-colors text-[#64707d]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-3xl bg-[#f7f8f9] p-7 sm:p-8 grid grid-cols-2 gap-x-6 gap-y-8">
                <div>
                  <MapPin className="w-5 h-5 text-[#f24c4c] mb-3" aria-hidden="true" />
                  <div className="font-display font-bold text-[15px] text-[#1e242b] leading-snug">
                    {t.about.info.locationValue}
                  </div>
                  <div className="text-xs text-[#64707d] mt-1">{t.about.info.locationLabel}</div>
                </div>
                <div>
                  <Calendar className="w-5 h-5 text-[#f24c4c] mb-3" aria-hidden="true" />
                  <div className="font-display font-bold text-[15px] text-[#1e242b] leading-snug tabular-nums">
                    {t.about.info.dateValue}
                  </div>
                  <div className="text-xs text-[#64707d] mt-1">{t.about.info.dateLabel}</div>
                </div>
                <div>
                  <Users className="w-5 h-5 text-[#f24c4c] mb-3" aria-hidden="true" />
                  <div className="font-display font-bold text-[15px] text-[#1e242b] leading-snug tabular-nums">
                    {t.about.info.guestsValue}
                  </div>
                  <div className="text-xs text-[#64707d] mt-1">{t.about.info.guestsLabel}</div>
                </div>
                <div>
                  <Award className="w-5 h-5 text-[#f24c4c] mb-3" aria-hidden="true" />
                  <div className="font-display font-bold text-[15px] text-[#1e242b] leading-snug tabular-nums">
                    {t.about.info.giftsValue}
                  </div>
                  <div className="text-xs text-[#64707d] mt-1">{t.about.info.giftsLabel}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. "TADBIR JADVALI" — INTERACTIVE EVENT SCHEDULE */}
        <section id="jadval" className="bg-[#f7f8f9] py-16 lg:py-24">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-9">
              <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1e242b] tracking-tight">
                {t.schedule.title}
              </h2>
              <button
                type="button"
                onClick={() => setInfoModalMode('schedule')}
                className="rounded-full border border-slate-300 hover:border-[#f24c4c] hover:text-[#f24c4c] bg-white text-[#1e242b] font-bold text-xs tracking-wider px-6 py-2.5 transition-colors whitespace-nowrap"
              >
                {t.schedule.viewAll}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[26px] bg-white shadow-[0_18px_46px_-22px_rgba(0,0,0,0.12)] overflow-hidden">
              <div className="lg:col-span-3 bg-[#f24c4c] festive-dots p-7 lg:py-10 lg:pr-0 flex flex-col justify-center relative overflow-hidden">
                <div
                  className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-white/10 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="mb-6 pr-4 relative z-10">
                  <div className="text-white/95 font-display font-bold text-lg">
                    {t.schedule.daysTitle}
                  </div>
                  <p className="text-xs text-white/80 mt-1 leading-relaxed">
                    {t.schedule.daysHint}
                  </p>
                </div>

                <div
                  className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-1 lg:pb-0 relative z-10"
                  role="tablist"
                  aria-label={t.schedule.daysTitle}
                >
                  {t.schedule.days.map((day) => {
                    const isActive = day.id === activeDayId;
                    return (
                      <button
                        key={day.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveDayId(day.id)}
                        className={`text-left px-5 py-3 text-sm font-bold transition-all whitespace-nowrap shrink-0 rounded-full lg:rounded-r-none ${
                          isActive
                            ? 'bg-white text-[#f24c4c] shadow-sm'
                            : 'text-white/90 hover:bg-white/15'
                        }`}
                      >
                        {day.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-9 p-6 sm:p-8 flex flex-col justify-center divide-y divide-slate-100">
                {activeDay.items.map((item, idx) => {
                  const baseItem = baseDay.items[idx];
                  return (
                    <article
                      key={item.id}
                      className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-5 items-start sm:items-center group"
                    >
                      <div className="w-full sm:w-[116px] h-[160px] sm:h-[96px] rounded-2xl overflow-hidden shrink-0">
                        <SafeImage
                          src={baseItem?.image || EVENT_IMAGES.heroGift}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display font-bold text-[19px] text-[#1e242b] group-hover:text-[#f24c4c] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-[13.5px] leading-relaxed text-[#64707d] mt-1.5 max-w-2xl">
                          {item.description}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-[#64707d]">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#f24c4c]" aria-hidden="true" />
                            {item.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5 tabular-nums">
                            <Clock className="w-3.5 h-3.5 text-[#f24c4c]" aria-hidden="true" />
                            {activeDay.shortDate} · {item.time}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. DARK PINE-TEAL REGISTER NOW BANNER */}
        <section className="relative bg-[#183336] overflow-hidden py-16 sm:py-20">
          <SafeImage
            src={EVENT_IMAGES.registerDark}
            alt={t.register.title}
            className="absolute inset-0 w-full h-full object-cover object-bottom opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#183336]/90 via-[#183336]/65 to-[#183336]/30 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1040px] mx-auto px-4 sm:px-6 pb-10 sm:pb-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
              <h2 className="font-display font-bold text-3xl sm:text-[34px] text-white tracking-tight">
                {t.register.title}
              </h2>
              <p className="text-sm font-medium text-white/90">{t.register.subtitle}</p>
            </div>

            <form
              onSubmit={handleRegisterSubmit}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-center"
            >
              <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder={t.register.namePlaceholder}
                aria-label={t.register.namePlaceholder}
                className="sm:col-span-4 rounded-full border border-white/45 bg-[#183336]/45 backdrop-blur-xs px-5 py-3 text-sm text-white placeholder:text-white/75 focus:border-white focus:outline-none"
              />
              <input
                type="text"
                value={regContact}
                onChange={(e) => setRegContact(e.target.value)}
                placeholder={t.register.contactPlaceholder}
                aria-label={t.register.contactPlaceholder}
                className="sm:col-span-5 rounded-full border border-white/45 bg-[#183336]/45 backdrop-blur-xs px-5 py-3 text-sm text-white placeholder:text-white/75 focus:border-white focus:outline-none"
              />
              <button
                type="submit"
                className="sm:col-span-3 rounded-full bg-[#f24c4c] hover:bg-[#dc3b3b] text-white font-bold text-xs tracking-wider py-3.5 px-6 shadow-lg transition-colors whitespace-nowrap"
              >
                {t.register.submit}
              </button>
            </form>
          </div>
        </section>

        {/* 6. "BAYRAM CHIPTALARI" (PRICING CARDS + SANTA HAT WOMAN) */}
        <section id="chiptalar" className="bg-white py-16 lg:py-24 overflow-hidden">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-12">
              <div className="md:col-span-5">
                <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1e242b] tracking-tight">
                  {t.pricing.title}
                </h2>
              </div>
              <div className="md:col-span-7 flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl leading-none text-[#f24c4c]/70 -mt-2 select-none"
                >
                  “
                </span>
                <p className="text-sm text-[#64707d] leading-relaxed">{t.pricing.quote}</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-6 bottom-6 left-0 w-[62%] bg-[#f24c4c] festive-dots rounded-r-[32px]"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-[1180px] mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-5 items-center">
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5 bg-[#f24c4c] lg:bg-transparent p-5 sm:p-6 lg:p-0 rounded-[28px]">
                  {t.pricing.tiers.map((tier, idx) => (
                    <div
                      key={tier.id}
                      className="rounded-2xl bg-white p-6 flex flex-col items-center text-center shadow-[0_20px_42px_-16px_rgba(0,0,0,0.16)] transition-transform duration-200 hover:-translate-y-1"
                    >
                      <div className="w-11 h-11 rounded-full bg-[#f7f8f9] text-[#1e242b] flex items-center justify-center mb-3">
                        {idx === 0 ? (
                          <Smile className="w-5 h-5 text-[#f24c4c]" aria-hidden="true" />
                        ) : idx === 1 ? (
                          <User className="w-5 h-5 text-[#f24c4c]" aria-hidden="true" />
                        ) : (
                          <UsersRound className="w-5 h-5 text-[#f24c4c]" aria-hidden="true" />
                        )}
                      </div>

                      <h3 className="font-display font-bold text-xl text-[#1e242b]">
                        {tier.name}
                      </h3>
                      <p className="text-[11.5px] text-[#64707d] mt-0.5">{tier.subtitle}</p>

                      <ul className="w-full mt-5 pt-4 border-t border-slate-100 space-y-2.5 text-left text-xs text-[#4a5562]">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check
                              className="w-3.5 h-3.5 text-[#f24c4c] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 mb-1">
                        <div className="font-display font-extrabold text-[22px] text-[#1e242b] tabular-nums leading-tight">
                          {tier.priceLabel}
                        </div>
                        <div className="text-[11px] font-medium text-[#f24c4c] mt-1">
                          {tier.note}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => openBooking(tier.id)}
                        className="mt-5 w-full rounded-full bg-[#262b31] hover:bg-[#f24c4c] text-white font-bold text-[11px] tracking-wider py-3 px-4 transition-colors whitespace-nowrap"
                      >
                        {t.pricing.bookNow}
                      </button>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                  <div className="w-full max-w-[330px] aspect-[3/4] rounded-3xl overflow-hidden bg-white">
                    <SafeImage
                      src={EVENT_IMAGES.santaWoman}
                      alt={t.pricing.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BRIGHT TWO-COLUMN EDITORIAL "QORBOBO TILAKLARI 2027" SECTION */}
        <SantaWishesSection
          onToast={showToast}
          onFireworks={() => effectsRef.current?.launchFireworks(5)}
        />

        {/* 7. "MEHMONLAR FIKRI" + 4-PHOTO COLLAGE */}
        <section id="fikrlar" className="bg-white py-14 lg:py-20">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1e242b] tracking-tight mb-7">
                  {t.testimonials.title}
                </h2>

                <div className="flex items-start gap-4">
                  <SafeImage
                    src={currentTestimonialImg.avatar}
                    alt={currentTestimonialText.name}
                    className="w-12 h-12 rounded-full object-cover shrink-0 ring-2 ring-[#f24c4c]/20"
                  />
                  <div>
                    <p className="text-[14.5px] leading-[1.75] text-[#4a5562] italic">
                      “{currentTestimonialText.quote}”
                    </p>
                    <div className="mt-4">
                      <div className="font-display font-bold text-sm text-[#1e242b]">
                        {currentTestimonialText.name}
                      </div>
                      <div className="text-xs text-[#64707d]">{currentTestimonialText.role}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 pl-16 flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Prev"
                    onClick={() =>
                      setTestimonialIdx(
                        (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    className="w-9 h-9 rounded-full border border-slate-200 hover:border-[#f24c4c] hover:text-[#f24c4c] flex items-center justify-center transition-colors text-[#64707d]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-medium text-[#64707d] tabular-nums">
                    {testimonialIdx + 1} / {TESTIMONIALS.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next"
                    onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                    className="w-9 h-9 rounded-full border border-slate-200 hover:border-[#f24c4c] hover:text-[#f24c4c] flex items-center justify-center transition-colors text-[#64707d]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                {GALLERY_PHOTOS.map((photo, idx) => {
                  const localizedTitle = t.testimonials.galleryTitles[idx] || photo.title;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => {
                        setLightboxPhoto({ ...photo, title: localizedTitle });
                        setInfoModalMode('photo');
                      }}
                      className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm text-left focus-visible:ring-2 focus-visible:ring-[#f24c4c]"
                    >
                      <SafeImage
                        src={photo.image}
                        alt={localizedTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <span className="text-xs font-semibold text-white">{localizedTitle}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* DEDICATED 3-COLUMN "JUNIOR IT ACADEMY — USTOZLARIMIZ TABRIGI 2027" SECTION */}
        <TeachersSection
          t={t.teachers}
          onToast={showToast}
          onFireworks={() => effectsRef.current?.launchFireworks(4)}
        />

        {/* NEW: INTERACTIVE "YANGI YIL TILAKLAR DEVORI" + BONUS CHEST/QUIZ TRIGGER */}
        <WishesWall
          t={t.wishes}
          onOpenBonus={() => setBonusOpen(true)}
          onToast={showToast}
          onFireworks={() => effectsRef.current?.launchFireworks(4)}
        />

        {/* INTERACTIVE "🎄 SEHRLI ARCHANI O‘ZING BEZAT & TABRIKNOMA YARAT" STUDIO */}
        <TreeDecoratorSection
          onToast={showToast}
          onFireworks={() => effectsRef.current?.launchFireworks(6)}
        />

        {/* DEDICATED EMERALD-GREEN INTERACTIVE "MUALLIF HAQIDA — AHLIDDIN (YOSH IJODKOR)" SECTION */}
        <AuthorSection
          t={t.author}
          snowEnabled={snowEnabled}
          onToggleSnow={() => setSnowEnabled((prev) => !prev)}
          onToast={showToast}
        />

        {/* 8. BOTTOM CORAL-RED ROUNDED CONTACT & FOOTER CARD */}
        <footer id="boglanish" className="bg-white pt-10 pb-10">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 relative">
            <svg
              aria-hidden="true"
              viewBox="0 0 360 44"
              className="w-[260px] sm:w-[320px] ml-6 -mb-2 pointer-events-none select-none"
            >
              <g fill="#d6ad60">
                <polygon points="35,4 40,16 53,16 42,24 46,37 35,29 24,37 28,24 17,16 30,16" />
                <polygon points="150,12 154,21 164,21 156,27 159,36 150,30 141,36 144,27 136,21 146,21" />
                <polygon points="278,6 283,18 296,18 286,26 290,39 278,31 266,39 270,26 260,18 273,18" />
              </g>
              <g stroke="#2d5a43" strokeWidth="3" strokeLinecap="round" fill="none">
                <path d="M68,40 Q95,18 122,38" />
                <path d="M188,38 Q218,16 244,40" />
                <path d="M312,40 Q332,24 348,38" />
              </g>
              <circle cx="95" cy="28" r="4" fill="#f24c4c" />
              <circle cx="215" cy="27" r="4" fill="#f24c4c" />
              <circle cx="330" cy="30" r="3.5" fill="#d6ad60" />
            </svg>

            <div className="rounded-[28px] bg-[#f24c4c] festive-dots text-white px-6 sm:px-10 lg:px-12 py-12 lg:py-14 shadow-[0_24px_54px_-24px_rgba(242,76,76,0.55)]">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-3 space-y-5">
                  <h3 className="font-display font-bold text-lg text-white">
                    {t.footer.addressTitle}
                  </h3>
                  <div className="space-y-3 text-sm text-white/90">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 shrink-0 mt-1" aria-hidden="true" />
                      <span>{t.footer.addressText}</span>
                    </div>
                    <a
                      href="tel:+998901234567"
                      className="flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>+998 90 123 45 67</span>
                    </a>
                    <a
                      href="mailto:bayram@yangiyil2027.uz"
                      className="flex items-center gap-2.5 hover:text-white transition-colors"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>bayram@yangiyil2027.uz</span>
                    </a>
                  </div>
                </div>

                <div className="md:col-span-4 space-y-5">
                  <h3 className="font-display font-bold text-lg text-white">
                    {t.footer.aboutTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/90">{t.footer.aboutText}</p>
                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => showToast('Telegram: @yangiyil2027_portal')}
                      aria-label="Telegram"
                      className="w-9 h-9 rounded-full bg-white text-[#f24c4c] hover:scale-110 transition-transform flex items-center justify-center"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('Instagram: @yangiyil2027.uz')}
                      aria-label="Instagram"
                      className="w-9 h-9 rounded-full bg-white text-[#f24c4c] hover:scale-110 transition-transform flex items-center justify-center"
                    >
                      <Instagram className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('YouTube: Junior IT Academy Bayram')}
                      aria-label="YouTube"
                      className="w-9 h-9 rounded-full bg-white text-[#f24c4c] hover:scale-110 transition-transform flex items-center justify-center"
                    >
                      <Youtube className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="md:col-span-5">
                  <h3 className="font-display font-bold text-lg text-white mb-4">
                    {t.footer.contactTitle}
                  </h3>
                  <form onSubmit={handleContactSubmit} className="space-y-3">
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={t.footer.namePlaceholder}
                      aria-label={t.footer.namePlaceholder}
                      className="w-full rounded-xl border border-white/45 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/75 focus:border-white focus:outline-none"
                    />
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder={t.footer.emailPlaceholder}
                      aria-label={t.footer.emailPlaceholder}
                      className="w-full rounded-xl border border-white/45 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/75 focus:border-white focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder={t.footer.messagePlaceholder}
                      aria-label={t.footer.messagePlaceholder}
                      className="w-full rounded-xl border border-white/45 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/75 focus:border-white focus:outline-none resize-none"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-white hover:bg-slate-50 text-[#f24c4c] font-bold text-xs tracking-wider px-9 py-3 shadow-md transition-transform hover:-translate-y-0.5"
                    >
                      {t.footer.submit}
                    </button>
                  </form>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center text-xs text-[#64707d]">
              <span>{t.footer.copyright}</span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                |
              </span>
              <span className="font-semibold text-[#1e242b]">{t.footer.creator}</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Modals & Toast */}
      <TicketModal
        isOpen={ticketOpen}
        initialTierId={selectedTierId}
        t={t.ticketModal}
        localizedTiers={t.pricing.tiers}
        onClose={() => setTicketOpen(false)}
        onSuccess={showToast}
        onFireworks={() => effectsRef.current?.launchFireworks(6)}
      />
      <InfoModal
        mode={infoModalMode}
        photo={lightboxPhoto}
        tInfo={t.infoModal}
        tAboutInfo={t.about.info}
        tScheduleDays={t.schedule.days}
        onClose={() => setInfoModalMode(null)}
        onBookClick={() => openBooking('kattalar')}
      />
      <BonusModal
        isOpen={bonusOpen}
        t={t.bonusModal}
        onClose={() => setBonusOpen(false)}
        onFireworks={() => effectsRef.current?.launchFireworks(6)}
        onToast={showToast}
      />
      <Toast message={toastMsg} onClose={() => setToastMsg(null)} />
      <QorboboWidget
        lang={lang}
        t={t.qorbobo}
        onFireworks={() => effectsRef.current?.launchFireworks(5)}
      />
    </div>
  );
}
