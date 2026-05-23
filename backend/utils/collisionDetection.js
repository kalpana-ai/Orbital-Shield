/**
 * Conjunction screening — 3D distance between propagated satellites.
 */
import {
  COLLISION_THRESHOLDS_KM,
  DANGER_PRIORITY,
  EARTH_RADIUS_KM,
} from '../config/tracking.js';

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

export function getDangerLevel(distanceKm) {
  if (distanceKm <= COLLISION_THRESHOLDS_KM.HIGH) return 'HIGH';
  if (distanceKm <= COLLISION_THRESHOLDS_KM.MEDIUM) return 'MEDIUM';
  if (distanceKm <= COLLISION_THRESHOLDS_KM.LOW) return 'LOW';
  return null;
}

export function buildPairId(idA, idB) {
  return [idA, idB].sort().join('__');
}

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
