import Globe from './Globe';

/**
 * Framed globe container — glow border, vignette, and responsive sizing.
 */
export default function GlobeViewport({ satellites, loading = false }) {
  return (
    <div className="panel relative flex min-h-[320px] flex-1 flex-col overflow-hidden rounded-2xl p-1 sm:min-h-[420px]">
      {/* Decorative corner accents */}
      <span className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-cyan-400/50" />
      <span className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-cyan-400/50" />
      <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-cyan-400/50" />
      <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-cyan-400/50" />

      {loading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-slate-950/70">
          <p className="text-sm text-cyan-300/90">Propagating live orbits…</p>
        </div>
      )}

      <div className="relative min-h-0 flex-1 rounded-xl bg-slate-950/80">
        <Globe satellites={satellites} />

        {/* Soft vignette so the globe blends into the panel */}
        <div
          className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(2,6,23,0.75)_100%)]"
          aria-hidden
        />
      </div>

      <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-[10px] uppercase tracking-[0.2em] text-slate-600">
        Live orbital view
      </p>
    </div>
  );
}
