import { detectCloseApproaches } from '../utils/collisionDetection.js';

/**
 * Run conjunction screening on the latest propagated positions.
 */
export function generateOrbitalAlerts(satellites) {
  if (satellites.length < 2) {
    return [];
  }
  return detectCloseApproaches(satellites);
}
