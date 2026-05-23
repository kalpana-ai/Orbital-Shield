/**
 * Globe texture and appearance settings.
 * Centralized here so URLs and tuning are easy to find and change later.
 */

export const GLOBE_TEXTURES = {
  // Earth surface image (NASA Blue Marble style)
  earth:
    'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg',
  // Starfield background for the dark space look
  background:
    'https://unpkg.com/three-globe/example/img/night-sky.png',
};

/** OrbitControls auto-rotate speed (lower = slower, smoother spin) */
export const AUTO_ROTATE_SPEED = 0.35;

/** Deep space fallback color while textures load */
export const SPACE_BACKGROUND_COLOR = '#000011';
