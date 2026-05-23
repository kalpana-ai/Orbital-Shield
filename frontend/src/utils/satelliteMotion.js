/**
 * Globe display helpers for satellites (labels, colors, altitude conversion).
 */

/**
 * Convert satellite altitude (km) to react-globe.gl altitude units (0 = surface, 1 = Earth radius).
 */
export function altitudeToGlobeUnits(altitudeKm, earthRadiusKm = 6371) {
  return altitudeKm / earthRadiusKm;
}

/**
 * HTML tooltip shown when hovering a satellite on the globe.
 */
export function formatSatelliteLabel(satellite) {
  const statusColor =
    satellite.status === 'active'
      ? '#34d399'
      : satellite.status === 'maintenance'
        ? '#fbbf24'
        : '#94a3b8';

  return `
    <div style="
      padding: 10px 12px;
      font-family: 'Inter', system-ui, sans-serif;
      font-size: 12px;
      line-height: 1.5;
      color: #e2e8f0;
      background: rgba(15, 23, 42, 0.95);
      border: 1px solid rgba(34, 211, 238, 0.25);
      border-radius: 8px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      min-width: 180px;
    ">
      <div style="font-weight: 600; font-size: 13px; color: #f8fafc; margin-bottom: 4px;">
        ${satellite.name}
      </div>
      <div style="font-family: monospace; font-size: 11px; color: #22d3ee; margin-bottom: 8px;">
        ${satellite.id}
      </div>
      <div style="color: #94a3b8; font-size: 11px;">
        <div>Lat ${satellite.latitude.toFixed(2)}° · Lng ${satellite.longitude.toFixed(2)}°</div>
        <div style="margin-top: 4px;">Alt ${satellite.altitude} km · ${satellite.speed} km/s</div>
        <div style="margin-top: 6px; color: ${statusColor}; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600; font-size: 10px;">
          ${satellite.status}
        </div>
      </div>
    </div>
  `;
}

/**
 * Point color on the globe based on operational status.
 */
export function getSatelliteColor(status) {
  switch (status) {
    case 'active':
      return '#22c55e';
    case 'maintenance':
      return '#eab308';
    case 'idle':
      return '#94a3b8';
    default:
      return '#38bdf8';
  }
}
