import { Component, type ErrorInfo, type ReactNode } from 'react';
import { getPrimaryPhone } from '@/config/site';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Handled cleanly in fallback UI
  }

  render() {
    if (this.state.hasError) {
      const phone = getPrimaryPhone();
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center text-ink-navy">
          <h1 className="font-serif text-3xl">Something went wrong</h1>
          <p className="mt-3 max-w-md text-charcoal">
            Please refresh the page or call our 24/7 dispatch line directly for immediate support.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={`tel:${phone.e164}`}
              className="rounded-full bg-red-soft px-6 py-3 text-sm font-semibold text-white"
            >
              Call {phone.display}
            </a>
            <a
              href="/"
              className="rounded-xl border border-ink-navy/20 bg-white px-6 py-3 text-sm font-semibold text-ink-navy"
            >
              Return Home
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
