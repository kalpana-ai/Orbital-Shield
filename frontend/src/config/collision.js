/**
 * Collision detection tuning — distance thresholds in kilometers.
 */

/** How often to re-check all satellite pairs (ms) */
export const COLLISION_CHECK_INTERVAL_MS = 3000;

/** Distance thresholds (km) — below these values triggers an alert */
export const COLLISION_THRESHOLDS_KM = {
  HIGH: 20,
  MEDIUM: 50,
  LOW: 100,
};

/** Sort priority (lower = shown first) */
export const DANGER_PRIORITY = {
  HIGH: 0,
  MEDIUM: 1,
  LOW: 2,
};
