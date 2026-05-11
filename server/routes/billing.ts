import express from 'express';
import { Users } from '../models/db';
import { authenticateToken, AuthRequest } from '../middleware/auth';

const router = express.Router();

router.post('/upgrade', authenticateToken, (req: AuthRequest, res) => {
  const user = Users.update(req.user!.id, { isPremium: true });
  res.json({ message: 'Successfully upgraded to Premium!', user: { id: user?.id, email: user?.email, isPremium: user?.isPremium } });
});

router.post('/reset-usage', authenticateToken, (req: AuthRequest, res) => {
  // For demo purposes, allow resetting usage
  const user = Users.update(req.user!.id, { dailyUsage: 0 });
  res.json({ message: 'Usage reset successfully', user });
});

export default router;
