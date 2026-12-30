import React, { useEffect, useRef, useState } from 'react';
import { Send, X, RotateCcw, Loader2, AlertCircle } from 'lucide-react';
import { Lang, Translations } from '../data/translations';

interface QorboboWidgetProps {
  lang: Lang;
  t: Translations['qorbobo'];
  onFireworks?: () => void;
}

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export const QorboboWidget: React.FC<QorboboWidgetProps> = ({
  lang,
  t,
  onFireworks,
}) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 'greeting', role: 'model', text: t.greeting },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Sync the initial greeting when the user switches languages (if no user turns yet)
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'greeting') {
        return [{ id: 'greeting', role: 'model', text: t.greeting }];
      }
      return prev;
    });
  }, [t.greeting]);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [open, messages, loading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForApi = messages
      .filter((m) => m.id !== 'greeting' && !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/qorbobo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: historyForApi,
        }),
      });

      let data: { reply?: string; error?: string } = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'model',
            text: data.error || t.errorFallback,
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.reply || t.errorFallback,
        },
      ]);

      // Gentle celebration sparkle when visitor asks for 2027 forecast
      if (
        onFireworks &&
        /2027|bashorat|прогноз|forecast/i.test(trimmed)
      ) {
        onFireworks();
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'model',
          text: t.errorFallback,
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    if (loading) return;
    setMessages([{ id: 'greeting', role: 'model', text: t.greeting }]);
    setInput('');
  };

  return (
    <div className="no-print fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Chat Popup Window */}
      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label={t.title}
          className="w-[calc(100vw-2.5rem)] max-w-[380px] h-[510px] max-h-[75vh] rounded-3xl bg-white shadow-[0_24px_60px_-18px_rgba(24,51,54,0.38)] border border-[#f5c469]/55 overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#7d1626] via-[#f24c4c] to-[#e3a83c] px-4 py-3.5 text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                aria-hidden="true"
                className="w-10 h-10 rounded-full bg-white/20 border border-white/45 flex items-center justify-center text-xl shrink-0"
              >
                🎅
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-[15px] leading-tight truncate">
                  {t.title}
                </h3>
                <p className="text-[11px] text-white/90 truncate">{t.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title={t.clearLabel}
                aria-label={t.clearLabel}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title={t.closeLabel}
                aria-label={t.closeLabel}
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#faf9f7]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-wrap break-words ${
                      isUser
                        ? 'bg-[#183336] text-white rounded-br-sm'
                        : msg.isError
                        ? 'bg-red-50 text-[#9f1d1d] border border-red-200 rounded-bl-sm flex items-start gap-2'
                        : 'bg-white text-[#1e242b] border border-[#f5c469]/40 shadow-[0_6px_18px_-12px_rgba(0,0,0,0.18)] rounded-bl-sm'
                    }`}
                  >
                    {msg.isError && (
                      <AlertCircle
                        className="w-4 h-4 text-[#dc3b3b] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <span>{msg.text}</span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white border border-[#f5c469]/40 px-3.5 py-2.5 text-xs font-medium text-[#64707d] shadow-xs">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#f24c4c]" aria-hidden="true" />
                  <span>{t.typingText}</span>
                </div>
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-3.5 pt-2.5 pb-1.5 bg-white border-t border-slate-100 flex flex-wrap gap-1.5 shrink-0">
            {t.chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                disabled={loading}
                onClick={() => void sendMessage(chip.prompt)}
                className="rounded-full border border-[#f24c4c]/30 bg-[#fff7ed] hover:bg-[#f24c4c] hover:text-white hover:border-[#f24c4c] disabled:opacity-50 text-[#7d1626] px-3 py-1.5 text-[11.5px] font-semibold transition-colors whitespace-nowrap"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Message Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.inputPlaceholder}
              aria-label={t.inputPlaceholder}
              disabled={loading}
              className="flex-1 min-w-0 rounded-full border border-slate-200 bg-[#f7f8f9] px-4 py-2.5 text-[13px] text-[#1e242b] placeholder:text-[#64707d] focus:border-[#f24c4c] focus:bg-white focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={t.sendLabel}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-[#f24c4c] to-[#e3a83c] hover:brightness-105 disabled:opacity-45 text-white flex items-center justify-center shadow-sm transition-all shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Sleek Floating Coral-Gold Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={t.buttonLabel}
        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f24c4c] via-[#e26338] to-[#f5c469] hover:brightness-105 text-white font-display font-extrabold text-sm tracking-tight px-5 py-3.5 shadow-[0_14px_34px_-10px_rgba(242,76,76,0.68)] border border-[#fff0b8]/70 transition-all hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
      >
        <span>{t.buttonLabel}</span>
      </button>
    </div>
  );
};
