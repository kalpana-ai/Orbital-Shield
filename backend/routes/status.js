import { Router } from 'express';

const router = Router();

/**
 * GET /api/status
 * Health check endpoint used by the dashboard to verify backend connectivity.
 */
router.get('/status', (_req, res) => {
  res.json({
    status: 'Orbital Shield Backend Running',
  });
});

export default router;
