import React, { useEffect, useRef, useState } from 'react';
import { Gift, Music, VolumeX, Menu, X, Ticket, Mail, Phone, Send, Instagram, Youtube } from 'lucide-react';
import { Lang, TRANSLATIONS } from './data/translations';
import { CanvasEffects, CanvasEffectsHandle } from './components/CanvasEffects';
import { TicketModal } from './components/TicketModal';
import { WishesWall } from './components/WishesWall';
import { TeachersSection } from './components/TeachersSection';
import { TreeDecoratorSection } from './components/TreeDecoratorSection';
import { AuthorSection } from './components/AuthorSection';
import { ShowcaseSection } from './components/ShowcaseSection';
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

  const [ticketOpen, setTicketOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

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

  const navLinks = [
    { label: t.nav.home, href: '#bosh-sahifa' },
    { label: t.nav.events, href: '#maskanlar' },
    { label: t.nav.archa, href: '#archa-bezatish' },
    { label: t.nav.wishes, href: '#tilaklar' },
    { label: t.nav.author, href: '#muallif' },
  ];

  const countdownCells = [
    { value: countdown.days, label: t.hero.days },
    { value: countdown.hours, label: t.hero.hours },
    { value: countdown.minutes, label: t.hero.minutes },
    { value: countdown.seconds, label: t.hero.seconds },
  ];

  return (
    <div className="min-h-screen bg-[#fbfaf7] text-[#1e242b] relative">
      {/* 2.5s opening gift box preloader */}
      <GiftBoxPreloader />

      {/* Crystalline falling snowflakes canvas */}
      <CanvasEffects ref={effectsRef} snowEnabled={snowEnabled} />

      {/* Sticky minimal navbar */}
      <header className="sticky top-0 z-30 bg-[#fbfaf7]/95 backdrop-blur-xs border-b border-[#1e242b]/8">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-3 lg:gap-6">
          <a
            href="#bosh-sahifa"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <span className="w-9 h-9 rounded-full bg-[#c81d25] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Gift className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-display font-extrabold text-[17px] tracking-tight text-[#1e242b]">
              YANGI YIL <span className="text-[#c81d25]">2027</span>
            </span>
          </a>

          <nav
            aria-label="Asosiy menyu"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13.5px] font-medium text-[#4a5562]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#c81d25] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            {/* Language switcher UZ / RU / EN */}
            <div
              className="flex items-center rounded-full bg-white p-0.5 border border-slate-200"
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
                        ? 'bg-[#c81d25] text-white shadow-xs'
                        : 'text-[#64707d] hover:text-[#1e242b]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Music toggle */}
            <button
              type="button"
              onClick={handleToggleMusic}
              aria-pressed={musicPlaying}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors border ${
                musicPlaying
                  ? 'bg-[#c81d25] border-[#c81d25] text-white'
                  : 'bg-white border-slate-200 text-[#1e242b] hover:border-[#c81d25] hover:text-[#c81d25]'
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

            {/* Ticket pill */}
            <button
              type="button"
              onClick={() => setTicketOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1e242b] hover:bg-[#c81d25] text-white text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
            >
              <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Chipta Olish</span>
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

        {/* Mobile drawer */}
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
                      lang === opt.code ? 'bg-[#c81d25] text-white' : 'text-[#64707d]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleToggleMusic}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors ${
                  musicPlaying
                    ? 'bg-[#c81d25] border-[#c81d25] text-white'
                    : 'bg-white border-slate-200 text-[#1e242b]'
                }`}
              >
                {musicPlaying ? <Music className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                <span>{musicPlaying ? t.nav.musicOn : t.nav.musicOff}</span>
              </button>
            </div>
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#1e242b] hover:bg-[#f7f8f9] hover:text-[#c81d25]"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setTicketOpen(true);
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-[#c81d25] text-white text-xs font-bold"
            >
              <Ticket className="w-4 h-4" aria-hidden="true" />
              <span>Chipta Olish</span>
            </button>
          </div>
        )}
      </header>

      <main>
        {/* Grand editorial hero */}
        <section
          id="bosh-sahifa"
          className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28"
        >
          <div className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-6 text-center">
            <p className="text-[11.5px] sm:text-[13px] font-bold tracking-[0.22em] text-[#c81d25] mb-5">
              {t.hero.eyebrow}
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.05] tracking-tight text-[#1e242b] [text-wrap:balance]">
              {t.hero.title}
            </h1>
            <p className="mt-6 text-[15px] sm:text-[16.5px] leading-[1.75] text-[#64707d] max-w-2xl mx-auto">
              {t.hero.subtitle}
            </p>

            {/* Live countdown to Jan 1, 2027 */}
            {countdown.celebrated ? (
              <div className="mt-10 font-display font-bold text-2xl sm:text-3xl text-[#c81d25]">
                {t.hero.celebrated}
              </div>
            ) : (
              <div
                className="mt-10 inline-flex items-stretch rounded-[24px] bg-white ring-1 ring-slate-100 shadow-[0_24px_60px_-32px_rgba(30,36,43,0.35)] px-6 sm:px-10 py-6 sm:py-7 gap-6 sm:gap-9 tabular-nums"
                aria-label="Yangi yilgacha qolgan vaqt"
              >
                {countdownCells.map((cell, idx) => (
                  <React.Fragment key={cell.label}>
                    {idx > 0 && <span aria-hidden="true" className="w-px bg-slate-100" />}
                    <div className="text-center min-w-[58px] sm:min-w-[76px]">
                      <div className="font-display font-extrabold text-3xl sm:text-[44px] leading-none text-[#1e242b]">
                        {pad2(cell.value)}
                      </div>
                      <div className="text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-[#c81d25] mt-2">
                        {cell.label}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            )}

            <div className="mt-10">
              <button
                type="button"
                onClick={() => setTicketOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#c81d25] hover:bg-[#a3121a] text-white font-bold text-xs tracking-[0.14em] px-9 py-4 shadow-[0_14px_34px_-12px_rgba(200,29,37,0.55)] transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Ticket className="w-4 h-4" aria-hidden="true" />
                <span>{t.hero.ctaTicket}</span>
              </button>
            </div>
          </div>
        </section>

        {/* 4-card sticky scroll stacking showcase */}
        <ShowcaseSection t={t.showcase} />

        {/* Interactive tree decorating studio with PNG greeting card export */}
        <TreeDecoratorSection
          onToast={showToast}
          onFireworks={() => effectsRef.current?.launchFireworks(6)}
        />

        {/* Junior IT Academy teachers tribute */}
        <TeachersSection
          t={t.teachers}
          onToast={showToast}
          onFireworks={() => effectsRef.current?.launchFireworks(4)}
        />

        {/* Live wishes wall (saved in localStorage) */}
        <WishesWall t={t.wishes} onToast={showToast} onFireworks={() => effectsRef.current?.launchFireworks(4)} />

        {/* Emerald-green interactive author section */}
        <AuthorSection
          t={t.author}
          snowEnabled={snowEnabled}
          onToggleSnow={() => setSnowEnabled((prev) => !prev)}
          onToast={showToast}
        />

        {/* Clean editorial footer */}
        <footer id="boglanish" className="bg-white border-t border-[#1e242b]/8 pt-16 pb-10">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8">
              <div className="md:col-span-5 space-y-4">
                <a href="#bosh-sahifa" className="flex items-center gap-2.5 w-fit group">
                  <span className="w-9 h-9 rounded-full bg-[#c81d25] text-white flex items-center justify-center">
                    <Gift className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-display font-extrabold text-[17px] tracking-tight text-[#1e242b]">
                    YANGI YIL <span className="text-[#c81d25]">2027</span>
                  </span>
                </a>
                <p className="text-[13.5px] leading-[1.75] text-[#64707d] max-w-sm">
                  {t.footer.tagline}
                </p>
                <div className="flex items-center gap-3 pt-1">
                  {[
                    { icon: Send, label: 'Telegram', msg: 'Telegram: @yangiyil2027_portal' },
                    { icon: Instagram, label: 'Instagram', msg: 'Instagram: @yangiyil2027.uz' },
                    { icon: Youtube, label: 'YouTube', msg: 'YouTube: Junior IT Academy Bayram' },
                  ].map(({ icon: Icon, label, msg }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => showToast(msg)}
                      aria-label={label}
                      className="w-9 h-9 rounded-full bg-[#f7f6f2] text-[#4a5562] hover:bg-[#c81d25] hover:text-white transition-colors flex items-center justify-center"
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-3">
                <h3 className="font-display font-bold text-sm uppercase tracking-[0.12em] text-[#1e242b] mb-4">
                  {t.footer.linksTitle}
                </h3>
                <nav className="flex flex-col gap-2.5">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-[13.5px] text-[#64707d] hover:text-[#c81d25] transition-colors w-fit"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display font-bold text-sm uppercase tracking-[0.12em] text-[#1e242b] mb-4">
                  {t.footer.contactTitle}
                </h3>
                <div className="space-y-3 text-[13.5px] text-[#64707d]">
                  <a
                    href="tel:+998901234567"
                    className="flex items-center gap-2.5 hover:text-[#c81d25] transition-colors tabular-nums w-fit"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>+998 90 123 45 67</span>
                  </a>
                  <a
                    href="mailto:bayram@yangiyil2027.uz"
                    className="flex items-center gap-2.5 hover:text-[#c81d25] transition-colors w-fit"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>bayram@yangiyil2027.uz</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center text-xs text-[#64707d]">
              <span>{t.footer.copyright}</span>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300">
                |
              </span>
              <span className="font-semibold text-[#1e242b]">{t.footer.creator}</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Modals & floating widgets */}
      <TicketModal
        isOpen={ticketOpen}
        initialTierId="kattalar"
        t={t.ticketModal}
        localizedTiers={t.pricing.tiers}
        onClose={() => setTicketOpen(false)}
        onSuccess={showToast}
        onFireworks={() => effectsRef.current?.launchFireworks(6)}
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
