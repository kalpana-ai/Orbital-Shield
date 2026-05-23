/**
 * Parse CelesTrak TLE text into structured satellite records.
 *
 * TLE format (3 lines per satellite):
 *   Line 0: Satellite name
 *   Line 1: 1 NNNNN...
 *   Line 2: 2 NNNNN...
 */

/**
 * @param {string} tleText - Raw TLE file from CelesTrak
 * @returns {Array<{ id: string, name: string, line1: string, line2: string, noradId: string }>}
 */
export function parseTleFile(tleText) {
  const lines = tleText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const satellites = [];

  for (let i = 0; i < lines.length; ) {
    let name;
    let line1;
    let line2;

    if (lines[i].startsWith('1 ') && lines[i + 1]?.startsWith('2 ')) {
      line1 = lines[i];
      line2 = lines[i + 1];
      name = `NORAD ${line1.slice(2, 7).trim()}`;
      i += 2;
    } else if (
      lines[i + 1]?.startsWith('1 ') &&
      lines[i + 2]?.startsWith('2 ')
    ) {
      name = lines[i];
      line1 = lines[i + 1];
      line2 = lines[i + 2];
      i += 3;
    } else {
      i += 1;
      continue;
    }

    const noradId = line1.slice(2, 7).trim();

    satellites.push({
      id: `NORAD-${noradId}`,
      name,
      line1,
      line2,
      noradId,
    });
  }

  return satellites;
}

/**
 * Pick a small starter set — well-known objects first, then fill from the list.
 */
export function selectSatellites(parsedList, limit = 10) {
  const priorityPattern =
    /ISS|ZARYA|STATION|HUBBLE|NOAA|GOES|STARLINK|TIANGONG|COSMOS|GPS/i;

  const prioritized = parsedList.filter((sat) => priorityPattern.test(sat.name));
  const chosen = [];
  const seen = new Set();

  for (const satellite of [...prioritized, ...parsedList]) {
    if (seen.has(satellite.id)) continue;
    seen.add(satellite.id);
    chosen.push(satellite);
    if (chosen.length >= limit) break;
  }

  return chosen;
}
