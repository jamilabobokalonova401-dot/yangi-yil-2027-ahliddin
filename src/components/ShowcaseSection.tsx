import React from 'react';
import { MapPin, Clock } from 'lucide-react';
import { Translations } from '../data/translations';
import { SafeImage } from './SafeImage';

interface ShowcaseSectionProps {
  t: Translations['showcase'];
}

const CARD_IMAGES = [
  '/src/assets/images/event_fireworks_night_1798567313571.jpg',
  '/src/assets/images/hero_gift_wrapping_1798567312088.jpg',
  '/src/assets/images/event_winter_guest_1798567313099.jpg',
  '/src/assets/images/event_feast_table_1798567314248.jpg',
];

const CARD_ACCENTS = ['#c81d25', '#b8860b', '#1f5d3d', '#1e3a5f'];

// Four large cards that stack over each other while scrolling (position: sticky)
export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({ t }) => {
  return (
    <section id="maskanlar" className="bg-[#f7f6f2] py-16 lg:py-24">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-12 lg:mb-16">
          <p className="text-[11.5px] font-bold tracking-[0.18em] text-[#c81d25] mb-3">
            {t.eyebrow}
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.85rem,3.4vw,2.65rem)] leading-[1.14] tracking-tight text-[#1e242b] [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#64707d] max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        <div className="relative">
          {t.cards.map((card, idx) => {
            const accent = CARD_ACCENTS[idx] || '#c81d25';
            return (
              <div
                key={card.tag}
                className="sticky mb-8 last:mb-0"
                style={{ top: '90px' }}
              >
                <article className="grid grid-cols-1 md:grid-cols-12 items-stretch gap-0 overflow-hidden rounded-[28px] bg-white shadow-[0_24px_60px_-30px_rgba(30,36,43,0.35)] ring-1 ring-slate-100">
                  <div className="md:col-span-5 relative min-h-[220px] md:min-h-[300px]">
                    <SafeImage
                      src={CARD_IMAGES[idx]}
                      alt={card.title}
                      fallbackTitle={card.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                    />
                    <span
                      className="absolute top-5 left-5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.14em] text-white shadow-md tabular-nums"
                      style={{ backgroundColor: accent }}
                    >
                      {card.tag}
                    </span>
                  </div>

                  <div className="md:col-span-7 flex flex-col justify-center px-6 sm:px-9 py-8 lg:py-10">
                    <h3 className="font-display font-extrabold text-[22px] sm:text-[26px] leading-[1.2] tracking-tight text-[#1e242b]">
                      {card.title}
                    </h3>
                    <p className="mt-3.5 text-[14px] sm:text-[14.5px] leading-[1.75] text-[#55616e]">
                      {card.desc}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#64707d]">
                      <span
                        className="inline-flex items-center gap-1.5"
                        style={{ color: accent }}
                      >
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        {card.title.split(' ')[0]}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {card.meta}
                      </span>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
