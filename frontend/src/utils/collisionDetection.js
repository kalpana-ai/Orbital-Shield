import {
  COLLISION_THRESHOLDS_KM,
  DANGER_PRIORITY,
} from '../config/collision';
import { EARTH_RADIUS_KM } from '../config/satellites';

/**
 * Convert geodetic coordinates (lat/lng/alt km) to Earth-centered Cartesian (km).
 */
export function geodeticToEcef(latitude, longitude, altitudeKm) {
  const latRad = (latitude * Math.PI) / 180;
  const lonRad = (longitude * Math.PI) / 180;
  const radiusKm = EARTH_RADIUS_KM + altitudeKm;

  return {
    x: radiusKm * Math.cos(latRad) * Math.cos(lonRad),
    y: radiusKm * Math.cos(latRad) * Math.sin(lonRad),
    z: radiusKm * Math.sin(latRad),
  };
}

/**
 * 3D distance between two satellites in kilometers.
 */
export function calculateDistanceKm(satelliteA, satelliteB) {
  const a = geodeticToEcef(
    satelliteA.latitude,
    satelliteA.longitude,
    satelliteA.altitude,
  );
  const b = geodeticToEcef(
    satelliteB.latitude,
    satelliteB.longitude,
    satelliteB.altitude,
  );

  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;

  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

/**
 * Map separation distance to a danger level, or null if safe.
 */
export function getDangerLevel(distanceKm) {
  if (distanceKm <= COLLISION_THRESHOLDS_KM.HIGH) return 'HIGH';
  if (distanceKm <= COLLISION_THRESHOLDS_KM.MEDIUM) return 'MEDIUM';
  if (distanceKm <= COLLISION_THRESHOLDS_KM.LOW) return 'LOW';
  return null;
}

/**
 * Stable alert id for a satellite pair (order-independent).
 */
export function buildPairId(idA, idB) {
  return [idA, idB].sort().join('__');
}

/**
 * Build one collision alert object for a close pair.
 */
export function createCollisionAlert(satelliteA, satelliteB, distanceKm, dangerLevel) {
  return {
    id: buildPairId(satelliteA.id, satelliteB.id),
    satelliteA: { id: satelliteA.id, name: satelliteA.name },
    satelliteB: { id: satelliteB.id, name: satelliteB.name },
    distanceKm: Math.round(distanceKm * 100) / 100,
    dangerLevel,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Check every satellite pair and return alerts for close approaches.
 */
export function detectCloseApproaches(satellites) {
  const alerts = [];

  for (let i = 0; i < satellites.length; i++) {
    for (let j = i + 1; j < satellites.length; j++) {
      const distanceKm = calculateDistanceKm(satellites[i], satellites[j]);
      const dangerLevel = getDangerLevel(distanceKm);

      if (dangerLevel) {
        alerts.push(
          createCollisionAlert(
            satellites[i],
            satellites[j],
            distanceKm,
            dangerLevel,
          ),
        );
      }
    }
  }

  return alerts.sort(
    (a, b) =>
      DANGER_PRIORITY[a.dangerLevel] - DANGER_PRIORITY[b.dangerLevel] ||
      a.distanceKm - b.distanceKm,
  );
}
