/**
 * App shell — mission control header and full-height main area.
 */
export default function Layout({ children }) {
  return (
    <div className="app-shell flex min-h-screen flex-col text-slate-100">
      <header className="relative z-10 shrink-0 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 ring-1 ring-cyan-500/30">
              <svg
                className="h-5 w-5 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0v-2.25M12 3v2.25m0 13.5V21M3 12h2.25M18.75 12H21"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight sm:text-xl">
                Orbital Shield
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Space situational awareness
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-cyan-300">
              Live
            </span>
            <span className="rounded-full border border-slate-700 px-3 py-1 text-[11px] text-slate-500">
              Socket.io · Valkey
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-5 sm:px-6 sm:py-6">
        {children}
      </main>
    </div>
  );
}
