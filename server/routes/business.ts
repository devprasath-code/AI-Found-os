import express from 'express';
import { Businesses, Tasks } from '../models/db';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { usageLimiter, incrementUsage } from '../middleware/usageLimiter';

const router = express.Router();

router.get('/', authenticateToken, (req: AuthRequest, res) => {
  const businesses = Businesses.find(b => b.userId === req.user!.id);
  res.json(businesses);
});

router.post('/save', authenticateToken, (req: AuthRequest, res) => {
  const { idea, name, description, targetAudience, monetizationPlan, marketingStrategy } = req.body;
  
  const business = Businesses.create({
    userId: req.user!.id,
    idea,
    name,
    description,
    targetAudience,
    monetizationPlan,
    marketingStrategy,
    createdAt: new Date().toISOString()
  });

  res.status(201).json(business);
});

router.post('/generate-request', authenticateToken, usageLimiter, (req: AuthRequest, res) => {
  // This route just increments usage and returns success
  // The actual AI call happens on the frontend as per guidelines
  incrementUsage(req.user!.id);
  res.json({ success: true, message: 'Usage incremented. Proceed with AI generation on client.' });
});

export default router;
