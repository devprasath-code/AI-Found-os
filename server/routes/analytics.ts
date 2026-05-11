import express from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { getAggregatedMetrics, trackEvent } from '../services/analytics';

const router = express.Router();

router.get('/metrics', authenticateToken, (req: AuthRequest, res) => {
  const metrics = getAggregatedMetrics(req.user!.id);
  res.json(metrics);
});

router.post('/track', authenticateToken, (req: AuthRequest, res) => {
  const { event, metadata } = req.body;
  const loggedEvent = trackEvent(req.user!.id, event, metadata);
  res.json(loggedEvent);
});

export default router;
