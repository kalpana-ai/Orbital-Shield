/**
 * Shared status colors for panels, badges, and the globe.
 */
export const STATUS_STYLES = {
  active: {
    label: 'Active',
    dot: 'bg-emerald-400',
    badge:
      'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    glow: 'shadow-[0_0_8px_rgba(52,211,153,0.5)]',
  },
  maintenance: {
    label: 'Maintenance',
    dot: 'bg-amber-400',
    badge: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    glow: 'shadow-[0_0_8px_rgba(251,191,36,0.4)]',
  },
  idle: {
    label: 'Idle',
    dot: 'bg-slate-400',
    badge: 'border-slate-500/40 bg-slate-500/10 text-slate-300',
    glow: '',
  },
};

export function getStatusStyle(status) {
  return STATUS_STYLES[status] ?? STATUS_STYLES.idle;
}
