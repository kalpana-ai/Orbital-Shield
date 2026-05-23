import { TRACKING_INTERVAL_MS } from '../config/tracking.js';
import { generateOrbitalAlerts } from './alertService.js';
import {
  getLiveSatellitePositions,
  initializeSatelliteCatalog,
} from './satelliteService.js';
import {
  cacheSatellitePositions,
  publishAlertUpdate,
  publishSatelliteUpdate,
  storeAlerts,
} from './valkeyService.js';

/**
 * One tracking tick: propagate TLEs, detect conjunctions, cache + publish.
 */
async function runTrackingTick(broadcast) {
  const satellites = getLiveSatellitePositions();
  const satellitePayload = {
    satellites,
    updatedAt: new Date().toISOString(),
  };

  await cacheSatellitePositions(satellitePayload);
  await publishSatelliteUpdate(satellitePayload);
  broadcast?.emitSatellites(satellitePayload);

  const alerts = generateOrbitalAlerts(satellites);
  const alertPayload = {
    alerts,
    updatedAt: new Date().toISOString(),
  };

  await storeAlerts(alertPayload);
  await publishAlertUpdate(alertPayload);
  broadcast?.emitAlerts(alertPayload);
}

/**
 * Start the realtime orbital tracking loop.
 * @param {{ emitSatellites: Function, emitAlerts: Function }} broadcast - direct Socket.io fallback
 */
export async function startTrackingEngine(broadcast) {
  await initializeSatelliteCatalog();

  await runTrackingTick(broadcast);

  setInterval(() => {
    runTrackingTick(broadcast).catch((err) => {
      console.error('[Tracking] Tick failed:', err.message);
    });
  }, TRACKING_INTERVAL_MS);

  console.log(
    `[Tracking] Engine running (interval ${TRACKING_INTERVAL_MS}ms)`,
  );
}
