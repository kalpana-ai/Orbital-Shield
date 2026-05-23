/**
 * Live position math using satellite.js (SGP4 propagation from TLE).
 */
import {
  degreesLat,
  degreesLong,
  eciToGeodetic,
  gstime,
  propagate,
  twoline2satrec,
} from 'satellite.js';

/**
 * Build a satellite.js orbit model (satrec) from a TLE pair.
 */
export function createSatrecFromTle(line1, line2) {
  return twoline2satrec(line1, line2);
}

/**
 * Propagate a satrec to a date and return geodetic coordinates + speed.
 *
 * @param {object} satrec - satellite.js satrec from twoline2satrec
 * @param {Date} [date] - Defaults to current time
 * @returns {{ latitude: number, longitude: number, altitude: number, speed: number } | null}
 */
export function propagateToGeodetic(satrec, date = new Date()) {
  const result = propagate(satrec, date);

  if (!result.position || !result.velocity) {
    return null;
  }

  const gmst = gstime(date);
  const geodetic = eciToGeodetic(result.position, gmst);
  const { x, y, z } = result.velocity;

  const speed = Math.sqrt(x * x + y * y + z * z);

  return {
    latitude: degreesLat(geodetic.latitude),
    longitude: degreesLong(geodetic.longitude),
    altitude: Math.round(geodetic.height * 10) / 10,
    speed: Math.round(speed * 100) / 100,
  };
}

/**
 * Turn TLE catalog entries into trackable objects with satrec attached.
 */
export function buildSatelliteCatalog(tleEntries) {
  return tleEntries.map((entry) => ({
    id: entry.id,
    name: entry.name,
    noradId: entry.noradId,
    satrec: createSatrecFromTle(entry.line1, entry.line2),
  }));
}

/**
 * Convert internal catalog item to the shape used by the globe and UI panels.
 */
export function toDisplaySatellite(catalogItem, date = new Date()) {
  const position = propagateToGeodetic(catalogItem.satrec, date);

  if (!position) {
    return {
      id: catalogItem.id,
      name: catalogItem.name,
      latitude: 0,
      longitude: 0,
      altitude: 0,
      speed: 0,
      status: 'idle',
    };
  }

  return {
    id: catalogItem.id,
    name: catalogItem.name,
    latitude: position.latitude,
    longitude: position.longitude,
    altitude: position.altitude,
    speed: position.speed,
    status: 'active',
  };
}

/**
 * Map an entire catalog to display-ready satellites at one moment in time.
 */
export function catalogToDisplayList(catalog, date = new Date()) {
  return catalog.map((item) => toDisplaySatellite(item, date));
}
