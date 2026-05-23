import { Router } from 'express';
import { fetchActiveSatelliteTle } from '../services/celestrakService.js';

const router = Router();

/**
 * GET /api/satellites/tle
 * Optional REST access to raw TLE (tracking engine uses the service directly).
 */
router.get('/satellites/tle', async (_req, res) => {
  try {
    const tleText = await fetchActiveSatelliteTle();
    res.type('text/plain').send(tleText);
  } catch (err) {
    res.status(502).json({
      error: 'Failed to fetch TLE data from CelesTrak',
      message: err.message,
    });
  }
});

export default router;
