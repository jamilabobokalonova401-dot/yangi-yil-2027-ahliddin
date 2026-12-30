import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, Trash2, Send } from 'lucide-react';
import { Translations } from '../data/translations';

interface WishRecord {
  id: string;
  name: string;
  text: string;
  likes: number;
  createdAt: string;
  isUser?: boolean;
  likedByMe?: boolean;
}

interface WishesWallProps {
  t: Translations['wishes'];
  onOpenBonus: () => void;
  onToast: (msg: string) => void;
  onFireworks: () => void;
}

const STORAGE_KEY = 'yy2027_wishes_v1';

function isValidWish(value: unknown): value is WishRecord {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    typeof item.name === 'string' &&
    typeof item.text === 'string' &&
    typeof item.likes === 'number' &&
    Number.isFinite(item.likes) &&
    typeof item.createdAt === 'string'
  );
}

export const WishesWall: React.FC<WishesWallProps> = ({
  t,
  onOpenBonus,
  onToast,
  onFireworks,
}) => {
  const [wishes, setWishes] = useState<WishRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(isValidWish);
          if (valid.length > 0) return valid;
        }
      }
    } catch {
      // ignore storage errors or malformed JSON
    }
    return t.seedWishes;
  });

  const [name, setName] = useState('');
  const [text, setText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore storage errors
    }
  }, [wishes]);

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || text.trim().length < 4) {
      onToast(t.errorToast);
      return;
    }
    const now = new Date();
    const formattedDate = now.toLocaleDateString('uz-UZ', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const next: WishRecord = {
      id: `wish-${Date.now()}`,
      name: name.trim(),
      text: text.trim(),
      likes: 1,
      createdAt: formattedDate,
      isUser: true,
      likedByMe: true,
    };
    setWishes((prev) => [next, ...prev]);
    setName('');
    setText('');
    onFireworks();
    onToast(t.successToast);
  };

  const handleToggleLike = (id: string) => {
    setWishes((prev) =>
      prev.map((w) =>
        w.id === id
          ? {
              ...w,
              likedByMe: !w.likedByMe,
              likes: w.likedByMe ? Math.max(0, w.likes - 1) : w.likes + 1,
            }
          : w
      )
    );
  };

  const handleDelete = (id: string) => {
    setWishes((prev) => prev.filter((w) => w.id !== id));
  };

  return (
    <section id="tilaklar" className="bg-[#f7f8f9] py-16 lg:py-20">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-[34px] text-[#1e242b] tracking-tight">
              {t.title}
            </h2>
            <p className="text-sm text-[#64707d] mt-1.5">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onOpenBonus}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#183336] hover:bg-[#f24c4c] text-white font-bold text-xs tracking-wide px-6 py-3 shadow-md transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>{t.bonusBtn}</span>
          </button>
        </div>

        {/* Inline Wish Form */}
        <form
          onSubmit={handleAddWish}
          className="rounded-3xl bg-white p-5 sm:p-6 shadow-[0_14px_34px_-18px_rgba(0,0,0,0.1)] grid grid-cols-1 md:grid-cols-12 gap-3.5 items-center mb-8"
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            aria-label={t.namePlaceholder}
            className="md:col-span-3 rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-[#f24c4c] focus:outline-none"
          />
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.wishPlaceholder}
            aria-label={t.wishPlaceholder}
            className="md:col-span-6 rounded-2xl border border-slate-200 px-4 py-3 text-sm focus:border-[#f24c4c] focus:outline-none"
          />
          <button
            type="submit"
            className="md:col-span-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#f24c4c] hover:bg-[#dc3b3b] text-white font-bold text-xs tracking-wider py-3.5 px-5 transition-colors whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.submit}</span>
          </button>
        </form>

        {/* Wishes Grid */}
        {wishes.length === 0 ? (
          <div className="rounded-3xl bg-white p-10 text-center text-sm text-[#64707d]">
            {t.emptyState}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {wishes.map((w) => (
              <article
                key={w.id}
                className="rounded-2xl bg-white p-5 shadow-[0_12px_28px_-16px_rgba(0,0,0,0.09)] flex flex-col justify-between gap-4 border border-slate-100"
              >
                <p className="text-sm leading-relaxed text-[#4a5562]">“{w.text}”</p>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 gap-2">
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-[#1e242b] truncate">
                      {w.name}
                    </div>
                    <div className="text-[11px] text-[#64707d] tabular-nums">{w.createdAt}</div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleLike(w.id)}
                      aria-label={t.likesLabel}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors tabular-nums ${
                        w.likedByMe
                          ? 'bg-[#f24c4c]/12 text-[#f24c4c]'
                          : 'bg-[#f7f8f9] text-[#64707d] hover:text-[#f24c4c]'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${w.likedByMe ? 'fill-[#f24c4c]' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{w.likes}</span>
                    </button>
                    {w.isUser && (
                      <button
                        type="button"
                        onClick={() => handleDelete(w.id)}
                        aria-label={t.deleteLabel}
                        className="w-7 h-7 rounded-full bg-[#f7f8f9] hover:bg-red-50 text-[#64707d] hover:text-[#dc3b3b] flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
