import { MAX_TRACKED_SATELLITES } from '../config/tracking.js';
import {
  buildSatelliteCatalog,
  catalogToDisplayList,
} from '../utils/orbitalCalculations.js';
import { parseTleFile, selectSatellites } from '../utils/tleParser.js';
import { fetchActiveSatelliteTle } from './celestrakService.js';

/** In-memory TLE catalog with satellite.js satrec models */
let catalog = [];

/**
 * Fetch TLEs from CelesTrak and build the propagation catalog.
 */
export async function initializeSatelliteCatalog() {
  const tleText = await fetchActiveSatelliteTle();
  const parsed = parseTleFile(tleText);
  const selected = selectSatellites(parsed, MAX_TRACKED_SATELLITES);
  catalog = buildSatelliteCatalog(selected);
  console.log(`[Satellites] Tracking ${catalog.length} objects`);
  return catalog;
}

/**
 * Propagate all catalog entries to the current time.
 */
export function getLiveSatellitePositions(date = new Date()) {
  return catalogToDisplayList(catalog, date);
}

export function getCatalogSize() {
  return catalog.length;
}
