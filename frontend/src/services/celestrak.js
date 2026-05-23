/**
 * Fetch TLE data via our backend proxy (avoids browser CORS blocks on CelesTrak).
 */

/**
 * @returns {Promise<string>} Raw TLE text from CelesTrak active satellite group
 */
export async function fetchActiveSatelliteTle() {
  const response = await fetch('/api/satellites/tle');

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `TLE fetch failed (${response.status})`);
  }

  return response.text();
}
