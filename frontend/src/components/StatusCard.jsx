/**
 * Backend connection status with clear visual states.
 */
export default function StatusCard({ loading, error, message }) {
  if (loading) {
    return (
      <div className="panel flex items-center gap-3 rounded-xl px-4 py-4">
        <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-cyan-400" />
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-500">
            Backend
          </p>
          <p className="mt-0.5 text-sm text-slate-300">Connecting…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="panel rounded-xl border-red-500/30 bg-red-950/20 px-4 py-4">
        <div className="flex items-start gap-3">
          <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.6)]" />
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-red-400/90">
              Backend offline
            </p>
            <p className="mt-1 text-sm leading-relaxed text-red-200/90">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="panel rounded-xl border-emerald-500/25 bg-emerald-950/15 px-4 py-4">
      <div className="flex items-start gap-3">
        <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-emerald-400/90">
            Backend online
          </p>
          <p className="mt-1 text-sm text-emerald-100/90">{message}</p>
        </div>
      </div>
    </div>
  );
}
