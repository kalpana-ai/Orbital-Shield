import { useEffect, useRef, useState } from 'react';
import {
  MAX_TRACKED_SATELLITES,
  SATELLITE_UPDATE_INTERVAL_MS,
} from '../config/satellites';
import { fetchActiveSatelliteTle } from '../services/celestrak';
import {
  buildSatelliteCatalog,
  catalogToDisplayList,
} from '../utils/orbitalCalculations';
import { parseTleFile, selectSatellites } from '../utils/tleParser';

/**
 * Loads real TLE data from CelesTrak and updates live positions on an interval.
 * Catalog (with satrec models) stays in a ref; React state holds display positions.
 */
export function useRealSatellites() {
  const [satellites, setSatellites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const catalogRef = useRef([]);

  // One-time TLE fetch and catalog build
  useEffect(() => {
    let cancelled = false;

    async function loadTleCatalog() {
      try {
        const tleText = await fetchActiveSatelliteTle();
        const parsed = parseTleFile(tleText);
        const selected = selectSatellites(parsed, MAX_TRACKED_SATELLITES);
        const catalog = buildSatelliteCatalog(selected);

        if (cancelled) return;

        catalogRef.current = catalog;
        setSatellites(catalogToDisplayList(catalog));
        setError(null);
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load satellite data');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadTleCatalog();

    return () => {
      cancelled = true;
    };
  }, []);

  // Refresh lat/lng/alt/speed every few seconds from the TLE models
  useEffect(() => {
    if (loading || catalogRef.current.length === 0) return;

    const intervalId = setInterval(() => {
      setSatellites(catalogToDisplayList(catalogRef.current));
    }, SATELLITE_UPDATE_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [loading]);

  return { satellites, loading, error };
}
