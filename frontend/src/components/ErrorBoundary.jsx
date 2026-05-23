import { Component } from 'react';

/**
 * Catches React errors so the page is not a blank white screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unknown error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-6 text-center text-slate-200">
          <h1 className="text-lg font-semibold text-red-300">
            Dashboard failed to load
          </h1>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            {this.state.message}
          </p>
          <button
            type="button"
            className="mt-4 rounded-lg bg-cyan-600 px-4 py-2 text-sm text-white"
            onClick={() => window.location.reload()}
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
