import express from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { Referrals } from '../models/db';
import { trackEvent } from '../services/analytics';

const router = express.Router();

router.get('/', authenticateToken, (req: AuthRequest, res) => {
  const referrals = Referrals.find(r => r.referrerId === req.user!.id);
  res.json(referrals);
});

router.post('/create', authenticateToken, (req: AuthRequest, res) => {
  const referral = Referrals.create({
    referrerId: req.user!.id,
    code: Math.random().toString(36).substring(2, 8).toUpperCase(),
    usageCount: 0,
    createdAt: new Date().toISOString()
  });
  
  trackEvent(req.user!.id, 'goal_created', { type: 'referral_link' });
  res.json(referral);
});

export default router;
