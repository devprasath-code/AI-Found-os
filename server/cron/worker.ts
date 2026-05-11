import cron from 'node-cron';
import { Businesses, Tasks, Logs, Users } from '../models/db';
import { processDistributionQueue } from '../automation/distributionEngine';
import { checkUserRetention } from '../services/retentionEngine';
import { Bus } from '../services/event-bus/bus';

export const setupCronJobs = () => {
  // Every 15 minutes: Autonomous Content Planning and Distribution Check
  cron.schedule('*/15 * * * *', () => {
    console.log('🤖 Running Autonomous Content Planner & Distribution...');
    processDistributionQueue();
    
    const allBusinesses = Businesses.getAll();
    if (allBusinesses.length === 0) return;

    allBusinesses.forEach(biz => {
      const userId = biz.userId;
      const user = Users.getById(userId);
      
      // Only execute for premium users with autopilot enabled
      if (!user?.isPremium || !user?.autopilotEnabled) return;
      
      const task = Tasks.create({
        userId,
        businessId: biz.id,
        type: 'content',
        status: 'queued',
        result: null,
        isAutopilot: true,
        createdAt: new Date().toISOString()
      });

      // Hyperscale Orchestration for Autopilot
      Bus.publish('agent.started', {
        taskId: task.id,
        userId,
        agentType: 'content',
        business: biz
      });

      Logs.create({
        userId,
        taskId: task.id,
        message: `Autopilot triggered: Distributed content task for ${biz.name}`,
        level: 'info',
        timestamp: new Date().toISOString()
      });
    });
  });

  // Every 1 hour: User Retention & Market Pulse Check
  cron.schedule('0 * * * *', () => {
    console.log('🔍 Running Retention & Market Pulse Check...');
    checkUserRetention();
  });
};
