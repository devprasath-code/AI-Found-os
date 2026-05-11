import express from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { Experiments } from '../models/db';

const router = express.Router();

router.get('/', authenticateToken, (req: AuthRequest, res) => {
  const experiments = Experiments.find(e => e.userId === req.user!.id);
  res.json(experiments);
});

router.post('/create', authenticateToken, (req: AuthRequest, res) => {
  const { name, hypothesis, goals } = req.body;
  const experiment = Experiments.create({
    userId: req.user!.id,
    name,
    hypothesis,
    goals,
    status: 'active',
    metrics: {
      conversions: 0,
      engagement: 0
    },
    createdAt: new Date().toISOString()
  });
  res.json(experiment);
});

export default router;
