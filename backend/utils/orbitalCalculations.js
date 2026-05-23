/**
 * SGP4 propagation via satellite.js (server-side).
 */
import {
  degreesLat,
  degreesLong,
  eciToGeodetic,
  gstime,
  propagate,
  twoline2satrec,
} from 'satellite.js';

export function createSatrecFromTle(line1, line2) {
  return twoline2satrec(line1, line2);
}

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

export function buildSatelliteCatalog(tleEntries) {
  return tleEntries.map((entry) => ({
    id: entry.id,
    name: entry.name,
    noradId: entry.noradId,
    satrec: createSatrecFromTle(entry.line1, entry.line2),
  }));
}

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

export function catalogToDisplayList(catalog, date = new Date()) {
  return catalog.map((item) => toDisplaySatellite(item, date));
}
