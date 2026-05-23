import { CELESTRAK_ACTIVE_TLE_URL } from '../config/celestrak.js';

const CELESTRAK_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (compatible; OrbitalShield/1.0; +https://celestrak.org)',
  Accept: 'text/plain',
};

const FALLBACK_GROUPS = ['stations', 'weather', 'noaa'];

async function fetchTleFromUrl(url) {
  const response = await fetch(url, { headers: CELESTRAK_HEADERS });
  if (!response.ok) {
    return { ok: false, status: response.status, text: null };
  }
  return { ok: true, text: await response.text() };
}

/**
 * Download TLE data from CelesTrak (active group, with fallbacks).
 */
export async function fetchActiveSatelliteTle() {
  let result = await fetchTleFromUrl(CELESTRAK_ACTIVE_TLE_URL);

  if (!result.ok && result.status === 403) {
    const chunks = [];
    for (const group of FALLBACK_GROUPS) {
      const url = `https://celestrak.org/NORAD/elements/gp.php?GROUP=${group}&FORMAT=tle`;
      const fallback = await fetchTleFromUrl(url);
      if (fallback.ok && fallback.text) {
        chunks.push(fallback.text);
      }
    }
    if (chunks.length > 0) {
      result = { ok: true, text: chunks.join('\n') };
    }
  }

  if (!result.ok || !result.text) {
    throw new Error(`CelesTrak TLE fetch failed (status ${result.status})`);
  }

  return result.text;
}
