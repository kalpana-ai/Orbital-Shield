/**
 * Live conjunction alerts — collision warnings with danger-level styling.
 */

const DANGER_STYLES = {
  HIGH: {
    label: 'HIGH',
    card: 'alert-glow-high border-red-500/60 bg-red-950/40',
    badge: 'bg-red-500/25 text-red-200 border-red-400/50',
    dot: 'bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.8)]',
  },
  MEDIUM: {
    label: 'MEDIUM',
    card: 'alert-glow-medium border-amber-500/50 bg-amber-950/30',
    badge: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
    dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]',
  },
  LOW: {
    label: 'LOW',
    card: 'alert-glow-low border-yellow-500/30 bg-yellow-950/20',
    badge: 'bg-yellow-500/15 text-yellow-200 border-yellow-400/30',
    dot: 'bg-yellow-400 shadow-[0_0_6px_rgba(250,204,21,0.5)]',
  },
};

function formatTime(isoString) {
  return new Date(isoString).toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function AlertPanel({ alerts, loading = false }) {
  const highCount = alerts.filter((a) => a.dangerLevel === 'HIGH').length;

  return (
    <div className="panel flex max-h-56 flex-col rounded-2xl sm:max-h-64">
      <div className="flex items-center justify-between border-b border-slate-700/60 px-4 py-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">
            Orbital alerts
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Checked every 3s · sound on new HIGH alerts
          </p>
        </div>
        {highCount > 0 && (
          <span className="alert-glow-high rounded-full border border-red-500/50 bg-red-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-200">
            {highCount} critical
          </span>
        )}
      </div>

      <ul className="custom-scrollbar flex-1 space-y-2 overflow-y-auto p-2">
        {loading && (
          <li className="px-3 py-6 text-center text-xs text-slate-500">
            Waiting for satellite positions…
          </li>
        )}

        {!loading && alerts.length === 0 && (
          <li className="rounded-lg border border-emerald-500/20 bg-emerald-950/15 px-3 py-6 text-center">
            <p className="text-sm text-emerald-300/90">All clear</p>
            <p className="mt-1 text-xs text-slate-500">
              No conjunction threats within thresholds
            </p>
          </li>
        )}

        {alerts.map((alert) => {
          const style = DANGER_STYLES[alert.dangerLevel];

          return (
            <li
              key={alert.id}
              className={`rounded-lg border px-3 py-2.5 ${style.card}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`}
                  />
                  <span
                    className={`rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${style.badge}`}
                  >
                    {style.label}
                  </span>
                </div>
                <time className="font-mono text-[10px] text-slate-500">
                  {formatTime(alert.timestamp)}
                </time>
              </div>

              <p className="mt-2 text-xs leading-snug text-slate-200">
                <span className="font-medium">{alert.satelliteA.name}</span>
                <span className="text-slate-500"> ↔ </span>
                <span className="font-medium">{alert.satelliteB.name}</span>
              </p>

              <p className="mt-1.5 font-mono text-[11px] text-cyan-400/90">
                Separation: {alert.distanceKm} km
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
