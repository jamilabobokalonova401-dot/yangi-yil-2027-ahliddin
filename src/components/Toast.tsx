import React from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div
      className="fixed bottom-20 right-5 z-50 max-w-sm flex items-center gap-3 rounded-2xl bg-[#183336] text-white px-4 py-3.5 shadow-xl border border-white/10"
      role="status"
      aria-live="polite"
    >
      <CheckCircle2 className="w-5 h-5 text-[#f24c4c] shrink-0" aria-hidden="true" />
      <p className="text-sm font-medium leading-snug">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Xabarni yopish"
        className="ml-1 text-white/70 hover:text-white transition-colors shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
