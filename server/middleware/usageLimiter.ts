import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';
import { Users } from '../models/db';

export const usageLimiter = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) return res.status(401).json({ message: 'Unauthorized' });

  const user = Users.getById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  if (!user.isPremium && user.dailyUsage >= 5) {
    return res.status(403).json({ 
      message: 'Daily limit reached. Upgrade to Premium for unlimited access.',
      limitReached: true
    });
  }

  next();
};

export const incrementUsage = (userId: string) => {
  const user = Users.getById(userId);
  if (user) {
    Users.update(userId, { dailyUsage: (user.dailyUsage || 0) + 1 });
  }
};
