import { getStatusStyle } from '../utils/statusStyles';

/**
 * Scrollable fleet list — complements the 3D globe view.
 */
export default function SatellitePanel({ satellites, loading = false }) {
  return (
    <div className="panel flex h-full min-h-0 flex-col rounded-2xl">
      <div className="border-b border-slate-700/60 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-100">Fleet registry</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Live positions from CelesTrak TLE · hover globe for details
        </p>
      </div>

      <ul className="flex-1 space-y-1 overflow-y-auto p-2 custom-scrollbar">
        {loading && (
          <li className="px-3 py-8 text-center text-sm text-slate-500">
            Loading TLE data from CelesTrak…
          </li>
        )}

        {!loading && satellites.length === 0 && (
          <li className="px-3 py-8 text-center text-sm text-slate-500">
            No satellites loaded
          </li>
        )}

        {satellites.map((satellite) => {
          const style = getStatusStyle(satellite.status);

          return (
            <li
              key={satellite.id}
              className="group rounded-lg border border-transparent px-3 py-2.5 transition-colors hover:border-slate-600/50 hover:bg-slate-800/50"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-100">
                    {satellite.name}
                  </p>
                  <p className="font-mono text-[11px] text-cyan-500/80">
                    {satellite.id}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${style.badge}`}
                >
                  {style.label}
                </span>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-slate-500">
                <span>
                  Alt{' '}
                  <span className="font-mono text-slate-400">
                    {satellite.altitude} km
                  </span>
                </span>
                <span>
                  Spd{' '}
                  <span className="font-mono text-slate-400">
                    {satellite.speed} km/s
                  </span>
                </span>
                <span className="col-span-2 truncate font-mono text-slate-500">
                  {satellite.latitude.toFixed(1)}°, {satellite.longitude.toFixed(1)}°
                </span>
              </div>

              <div className="mt-2 flex items-center gap-1.5">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${style.dot} ${style.glow}`}
                />
                <span className="text-[10px] uppercase tracking-wider text-slate-600 group-hover:text-slate-500">
                  Tracking
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
