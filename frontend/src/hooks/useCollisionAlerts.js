import { useEffect, useRef, useState } from 'react';
import { COLLISION_CHECK_INTERVAL_MS } from '../config/collision';
import { detectCloseApproaches } from '../utils/collisionDetection';
import { playHighAlertSound } from '../utils/alertSound';

/**
 * Continuously checks satellite pairs for close approaches and builds alert state.
 * Plays a sound when a new HIGH danger pair is detected.
 */
export function useCollisionAlerts(satellites) {
  const [alerts, setAlerts] = useState([]);
  const knownHighAlertIds = useRef(new Set());
  const satellitesRef = useRef(satellites);

  satellitesRef.current = satellites;

  useEffect(() => {
    if (satellites.length < 2) {
      setAlerts([]);
      knownHighAlertIds.current = new Set();
      return;
    }

    const runCheck = () => {
      const currentSatellites = satellitesRef.current;
      if (currentSatellites.length < 2) return;

      const found = detectCloseApproaches(currentSatellites);
      setAlerts(found);

      const currentHighIds = new Set(
        found
          .filter((alert) => alert.dangerLevel === 'HIGH')
          .map((alert) => alert.id),
      );

      for (const id of currentHighIds) {
        if (!knownHighAlertIds.current.has(id)) {
          playHighAlertSound();
        }
      }

      knownHighAlertIds.current = currentHighIds;
    };

    runCheck();

    const intervalId = setInterval(runCheck, COLLISION_CHECK_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [satellites.length]);

  return alerts;
}
