/**
 * Orbital tracking loop tuning.
 */

export const MAX_TRACKED_SATELLITES = 10;

/** How often the backend propagates TLEs and runs collision checks (ms) */
export const TRACKING_INTERVAL_MS = 3000;

export const EARTH_RADIUS_KM = 6371;

export const COLLISION_THRESHOLDS_KM = {
  HIGH: 20,
  MEDIUM: 50,
  LOW: 100,
};

export const DANGER_PRIORITY = {
  HIGH: 0,
  MEDIUM: 1,
  LOW: 2,
};
