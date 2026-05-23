/**
 * Top metrics row — quick fleet overview numbers.
 */
export default function StatsBar({ satellites, loading = false }) {
  const active = satellites.filter((s) => s.status === 'active').length;
  const maintenance = satellites.filter((s) => s.status === 'maintenance').length;
  const idle = satellites.filter((s) => s.status === 'idle').length;

  const stats = [
    { label: 'Total assets', value: satellites.length, accent: 'text-cyan-300' },
    { label: 'Active', value: active, accent: 'text-emerald-400' },
    { label: 'Maintenance', value: maintenance, accent: 'text-amber-400' },
    { label: 'Idle', value: idle, accent: 'text-slate-400' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="panel rounded-xl px-4 py-3"
        >
          <p className="text-[11px] font-medium uppercase tracking-widest text-slate-500">
            {stat.label}
          </p>
          <p className={`mt-1 font-mono text-2xl font-semibold ${stat.accent}`}>
            {loading ? '—' : stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
