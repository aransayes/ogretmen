import React from 'react';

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
      message: error?.message || 'Beklenmeyen bir hata oluştu.',
    };
  }

  componentDidCatch(error: Error): void {
    console.error('Portal hata sınırı yakaladı:', error);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  handleResetStorage = (): void => {
    try {
      window.localStorage.removeItem('ibrahim_zorlu_portal_v1');
    } catch {
      // ignore
    }
    window.location.reload();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F1F5F9] px-6 py-12">
          <div className="max-w-md w-full bg-white border border-[#E2E8F0] rounded-lg p-8 text-center">
            <h1 className="font-display text-2xl font-semibold text-[#0F2547] mb-3">
              Sayfa yüklenirken bir sorun oluştu
            </h1>
            <p className="text-sm text-[#475569] leading-relaxed mb-6">
              {this.state.message}
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-4 py-2 text-sm font-medium bg-[#1D4ED8] text-white rounded-md hover:bg-[#1E40AF] transition-colors cursor-pointer"
              >
                Sayfayı Yenile
              </button>
              <button
                type="button"
                onClick={this.handleResetStorage}
                className="px-4 py-2 text-sm font-medium border border-[#CBD5E1] text-[#334155] rounded-md hover:bg-[#F1F5F9] transition-colors cursor-pointer"
              >
                Varsayılana Dön
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
