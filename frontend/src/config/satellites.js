/**
 * Satellite tracking tuning — adjust intervals here without touching logic.
 */

/** Number of real satellites to track from CelesTrak (start small) */
export const MAX_TRACKED_SATELLITES = 10;

/** How often (ms) we re-propagate TLE positions */
export const SATELLITE_UPDATE_INTERVAL_MS = 3000;

/** Globe.gl animation duration when points move to new coordinates */
export const SATELLITE_TRANSITION_MS = 2500;

/** Earth radius in km — used to convert altitude to globe.gl units */
export const EARTH_RADIUS_KM = 6371;
