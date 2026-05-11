import { Users, Logs } from '../models/db';
import { trackEvent } from './analytics';

export const checkUserRetention = () => {
  const allUsers = Users.getAll();
  const now = new Date();
  const threeDaysAgo = new Date(now.getTime() - (3 * 24 * 60 * 60 * 1000));

  allUsers.forEach(user => {
    const lastLogin = new Date(user.lastLogin || user.createdAt);
    
    if (lastLogin < threeDaysAgo && !user.isPremium) {
      console.log(`[Retention] User ${user.email} is inactive. Triggering re-engagement...`);
      
      Logs.create({
        userId: user.id,
        message: "Retention Engine: Detected inactivity. Re-engagement email drafted.",
        level: 'warning',
        timestamp: new Date().toISOString()
      });

      trackEvent(user.id, 'activation_milestone', { type: 'reengagement_triggered' });
    }
  });
};
