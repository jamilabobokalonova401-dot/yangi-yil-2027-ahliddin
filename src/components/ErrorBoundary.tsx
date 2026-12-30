import React from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Kutilmagan texnik xatolik yuz berdi.',
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('Ilova xatosi:', error, errorInfo);
  }

  private handleReload = () => {
    try {
      window.location.reload();
    } catch {
      this.setState({ hasError: false, message: '' });
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#fffaf5] text-[#1e242b] flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 shadow-[0_24px_60px_-24px_rgba(24,51,54,0.2)] p-7 text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#f24c4c]/12 text-[#f24c4c] mx-auto flex items-center justify-center">
              <AlertTriangle className="w-7 h-7" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-extrabold text-[#183336]">
              Sahifa yuklanishida xatolik
            </h1>
            <p className="text-sm text-[#64707d] leading-relaxed">
              Saytni ochishda kutilmagan xatolik yuz berdi. Quyidagi tugma orqali sahifani qayta
              yuklab ko‘ring.
            </p>
            {this.state.message && (
              <div className="rounded-xl bg-[#f7f8f9] border border-slate-200 px-3.5 py-2.5 text-xs font-mono text-[#dc3b3b] break-words text-left">
                {this.state.message}
              </div>
            )}
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f24c4c] hover:bg-[#dc3b3b] text-white font-bold text-xs tracking-wider px-7 py-3.5 shadow-md transition-colors"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              <span>Sahifani qayta yuklash</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
