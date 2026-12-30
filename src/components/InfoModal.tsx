import React, { useEffect } from 'react';
import { X, Calendar, MapPin, Users, Gift, Clock } from 'lucide-react';
import { GalleryPhoto, SCHEDULE_DAYS } from '../data/eventData';
import { Translations } from '../data/translations';
import { SafeImage } from './SafeImage';

export type InfoModalMode = 'about' | 'schedule' | 'photo' | null;

interface InfoModalProps {
  mode: InfoModalMode;
  photo: GalleryPhoto | null;
  tInfo: Translations['infoModal'];
  tAboutInfo: Translations['about']['info'];
  tScheduleDays: Translations['schedule']['days'];
  onClose: () => void;
  onBookClick: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  mode,
  photo,
  tInfo,
  tAboutInfo,
  tScheduleDays,
  onClose,
  onBookClick,
}) => {
  useEffect(() => {
    if (!mode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      {mode === 'photo' && photo ? (
        <div
          className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-white shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={tInfo.close}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <SafeImage
            src={photo.image}
            alt={photo.alt}
            className="w-full max-h-[75vh] object-cover"
          />
          <div className="px-6 py-4 flex items-center justify-between bg-white">
            <div>
              <h4 className="font-bold text-[#1e242b]">{photo.title}</h4>
              <p className="text-xs text-[#64707d]">{photo.alt}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[#f7f8f9] hover:bg-slate-200 text-[#1e242b] text-xs font-semibold px-4 py-2 transition-colors"
            >
              {tInfo.close}
            </button>
          </div>
        </div>
      ) : mode === 'about' ? (
        <div
          className="w-full max-w-xl rounded-3xl bg-white shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-[#183336] px-6 py-5 flex items-center justify-between text-white">
            <div>
              <h3 className="font-display text-xl font-bold">{tInfo.aboutTitle}</h3>
              <p className="text-xs text-white/75">{tInfo.aboutSub}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={tInfo.close}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 space-y-5">
            <p className="text-sm leading-relaxed text-[#64707d]">{tInfo.aboutDesc}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-[#f7f8f9] p-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#f24c4c] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#1e242b]">{tAboutInfo.locationLabel}</div>
                  <div className="text-xs text-[#64707d]">{tAboutInfo.locationValue}</div>
                </div>
              </div>
              <div className="rounded-2xl bg-[#f7f8f9] p-4 flex items-start gap-3">
                <Calendar className="w-5 h-5 text-[#f24c4c] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#1e242b]">{tAboutInfo.dateLabel}</div>
                  <div className="text-xs text-[#64707d] tabular-nums">{tAboutInfo.dateValue}</div>
                </div>
              </div>
              <div className="rounded-2xl bg-[#f7f8f9] p-4 flex items-start gap-3">
                <Users className="w-5 h-5 text-[#f24c4c] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#1e242b]">{tAboutInfo.guestsLabel}</div>
                  <div className="text-xs text-[#64707d] tabular-nums">{tAboutInfo.guestsValue}</div>
                </div>
              </div>
              <div className="rounded-2xl bg-[#f7f8f9] p-4 flex items-start gap-3">
                <Gift className="w-5 h-5 text-[#f24c4c] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#1e242b]">{tAboutInfo.giftsLabel}</div>
                  <div className="text-xs text-[#64707d] tabular-nums">{tAboutInfo.giftsValue}</div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookClick();
                }}
                className="flex-1 rounded-full bg-[#f24c4c] hover:bg-[#dc3b3b] text-white font-semibold py-3 text-sm transition-colors"
              >
                {tInfo.buyTicket}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-slate-200 hover:bg-[#f7f8f9] text-[#1e242b] font-semibold px-6 py-3 text-sm transition-colors"
              >
                {tInfo.close}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="w-full max-w-3xl max-h-[85vh] flex flex-col rounded-3xl bg-white shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="bg-[#f24c4c] px-6 py-5 flex items-center justify-between text-white shrink-0">
            <div>
              <h3 className="font-display text-xl font-bold">{tInfo.fullScheduleTitle}</h3>
              <p className="text-xs text-white/85">{tInfo.fullScheduleSub}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={tInfo.close}
              className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 overflow-y-auto space-y-6">
            {tScheduleDays.map((day, dIdx) => (
              <div key={day.id} className="space-y-3">
                <div className="flex items-baseline justify-between border-b border-slate-100 pb-2 gap-3">
                  <h4 className="font-display text-lg font-bold text-[#1e242b]">{day.label}</h4>
                  <span className="text-xs text-[#f24c4c] font-semibold">{day.subtitle}</span>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {day.items.map((item, iIdx) => {
                    const imgRef = SCHEDULE_DAYS[dIdx]?.items[iIdx];
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col sm:flex-row gap-4 rounded-2xl bg-[#f7f8f9] p-3"
                      >
                        <SafeImage
                          src={imgRef?.image || ''}
                          alt={item.title}
                          className="w-full sm:w-24 h-24 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1 flex flex-col justify-center">
                          <h5 className="font-bold text-[#1e242b]">{item.title}</h5>
                          <p className="text-xs text-[#64707d] mt-1 leading-relaxed">
                            {item.description}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#64707d] mt-2">
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Clock className="w-3.5 h-3.5 text-[#f24c4c]" />
                              {item.time}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-[#f24c4c]" />
                              {item.location}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
