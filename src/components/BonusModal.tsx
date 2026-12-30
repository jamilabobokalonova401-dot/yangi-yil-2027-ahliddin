import React, { useEffect, useState } from 'react';
import { X, Gift, HelpCircle, CheckCircle2, XCircle, RotateCcw, Sparkles } from 'lucide-react';
import { Translations } from '../data/translations';
import { playVictoryChime } from '../utils/audio';

interface BonusModalProps {
  isOpen: boolean;
  t: Translations['bonusModal'];
  onClose: () => void;
  onFireworks: () => void;
  onToast: (msg: string) => void;
}

export const BonusModal: React.FC<BonusModalProps> = ({
  isOpen,
  t,
  onClose,
  onFireworks,
  onToast,
}) => {
  const [tab, setTab] = useState<'chest' | 'quiz'>('chest');

  // Gift chest state
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [prizeIndex, setPrizeIndex] = useState<number>(0);

  // Quiz state
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const openChest = (idx: number) => {
    if (pickedIndex !== null) return;
    const won = Math.floor(Math.random() * t.prizes.length);
    setPickedIndex(idx);
    setPrizeIndex(won);
    playVictoryChime();
    onFireworks();
    onToast(`${t.chestWonTitle} ${t.prizes[won].code}`);
  };

  const resetChest = () => {
    setPickedIndex(null);
  };

  const handleAnswer = (optIdx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    const currentQ = t.questions[qIndex];
    if (optIdx === currentQ.correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 >= t.questions.length) {
      setFinished(true);
      playVictoryChime();
      onFireworks();
      onToast('🎉 QUIZ2027');
    } else {
      setQIndex((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  const resetQuiz = () => {
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  };

  const currentQuestion = t.questions[qIndex];
  const wonPrize = t.prizes[prizeIndex] || t.prizes[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bonus-modal-title"
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#183336] px-6 py-5 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#f24c4c] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <h3 id="bonus-modal-title" className="font-display text-lg sm:text-xl font-bold leading-tight">
                {t.title}
              </h3>
              <p className="text-xs text-white/75">{t.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Switch Tabs */}
        <div className="px-6 pt-5">
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#f7f8f9] p-1.5">
            <button
              type="button"
              onClick={() => setTab('chest')}
              className={`inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs sm:text-sm font-bold transition-all ${
                tab === 'chest'
                  ? 'bg-white text-[#f24c4c] shadow-sm'
                  : 'text-[#64707d] hover:text-[#1e242b]'
              }`}
            >
              <Gift className="w-4 h-4" aria-hidden="true" />
              <span>{t.chestTab}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('quiz')}
              className={`inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs sm:text-sm font-bold transition-all ${
                tab === 'quiz'
                  ? 'bg-white text-[#f24c4c] shadow-sm'
                  : 'text-[#64707d] hover:text-[#1e242b]'
              }`}
            >
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.quizTab}</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {tab === 'chest' ? (
            <div className="space-y-5 text-center">
              <p className="text-sm text-[#64707d] font-medium">{t.chestPrompt}</p>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {[0, 1, 2].map((idx) => {
                  const isPicked = pickedIndex === idx;
                  const isDimmed = pickedIndex !== null && !isPicked;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => openChest(idx)}
                      disabled={pickedIndex !== null}
                      className={`group relative rounded-2xl border-2 p-5 sm:p-6 flex flex-col items-center justify-center gap-2.5 transition-all ${
                        isPicked
                          ? 'border-[#d4a017] bg-gradient-to-b from-amber-50 to-amber-100 scale-105 shadow-md'
                          : isDimmed
                          ? 'border-slate-100 bg-slate-50 opacity-50'
                          : 'border-[#f24c4c]/25 bg-gradient-to-b from-[#fff5f5] to-white hover:border-[#f24c4c] hover:-translate-y-1 hover:shadow-md'
                      }`}
                    >
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform ${
                          isPicked
                            ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-white'
                            : 'bg-[#f24c4c] text-white group-hover:scale-110'
                        }`}
                      >
                        <Gift className="w-7 h-7" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold text-[#1e242b] tabular-nums">
                        {t.chestLabel} #{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {pickedIndex !== null && (
                <div className="rounded-2xl bg-gradient-to-r from-[#183336] to-[#234a4e] text-white p-5 space-y-2.5 shadow-lg">
                  <div className="text-xs font-semibold text-amber-300 tracking-wide">
                    {t.chestWonTitle}
                  </div>
                  <div className="font-display text-xl font-bold">{wonPrize.title}</div>
                  <p className="text-xs text-white/85">{wonPrize.desc}</p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <span className="rounded-full bg-amber-400/20 border border-amber-300/50 px-4 py-1.5 text-xs font-bold text-amber-200 tabular-nums">
                      {t.chestCodeLabel} {wonPrize.code}
                    </span>
                    <button
                      type="button"
                      onClick={resetChest}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#183336] text-xs font-bold px-4 py-1.5 hover:bg-slate-100 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.chestAgain}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : finished ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-100 to-amber-300 text-amber-800 mx-auto flex items-center justify-center shadow-sm">
                <Gift className="w-8 h-8" aria-hidden="true" />
              </div>
              <h4 className="font-display text-2xl font-bold text-[#1e242b]">{t.quizDoneTitle}</h4>
              <div className="font-display text-4xl font-extrabold text-[#f24c4c] tabular-nums">
                {score} / {t.questions.length}
              </div>
              <p className="text-sm text-[#64707d] max-w-sm mx-auto">{t.quizDoneSub}</p>
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#fff4cc] via-[#f5c469]/40 to-[#ffe8a8] border border-[#e3b24c] px-5 py-2 text-xs font-extrabold text-[#5c3d00] tabular-nums">
                <span>{t.chestCodeLabel}</span>
                <span className="font-mono tracking-wider">QUIZ2027</span>
              </div>
              <div>
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-2 rounded-full bg-[#f24c4c] hover:bg-[#dc3b3b] text-white font-bold text-xs tracking-wider px-7 py-3 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{t.quizRestart}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#64707d] tabular-nums">
                <span>
                  {t.quizProgress} {qIndex + 1} / {t.questions.length}
                </span>
                <span className="text-[#f24c4c]">
                  {t.quizScore}: {score}
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#f24c4c] rounded-full transition-all duration-300"
                  style={{ width: `${((qIndex + 1) / t.questions.length) * 100}%` }}
                />
              </div>

              <h4 className="font-display text-lg font-bold text-[#1e242b] pt-1 leading-snug">
                {currentQuestion.q}
              </h4>

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt, idx) => {
                  const isAnswered = selectedOpt !== null;
                  const isSelected = selectedOpt === idx;
                  const isRight = idx === currentQuestion.correct;
                  let style =
                    'border-slate-200 bg-white text-[#1e242b] hover:border-[#f24c4c] hover:bg-[#fff8f8]';
                  if (isAnswered) {
                    if (isRight) {
                      style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                    } else if (isSelected) {
                      style = 'border-red-400 bg-red-50 text-red-900';
                    } else {
                      style = 'border-slate-100 bg-slate-50 text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleAnswer(idx)}
                      disabled={isAnswered}
                      className={`w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium flex items-center justify-between gap-3 transition-all ${style}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isRight && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {isAnswered && isSelected && !isRight && (
                        <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="flex items-center justify-between pt-2">
                  <span
                    className={`text-xs font-bold ${
                      selectedOpt === currentQuestion.correct ? 'text-emerald-600' : 'text-[#dc3b3b]'
                    }`}
                  >
                    {selectedOpt === currentQuestion.correct ? t.quizCorrect : t.quizWrong}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="rounded-full bg-[#183336] hover:bg-[#f24c4c] text-white font-bold text-xs px-6 py-2.5 transition-colors"
                  >
                    {t.quizNext}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
