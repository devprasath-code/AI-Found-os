import { Analytics } from '../models/db';

export type EventType = 
  | 'user_signup' 
  | 'goal_created' 
  | 'agent_run' 
  | 'automation_success' 
  | 'subscription_upgrade' 
  | 'referral_signup'
  | 'content_view'
  | 'activation_milestone';

export const trackEvent = (userId: string | null, event: EventType, metadata: any = {}) => {
  return Analytics.create({
    userId,
    event,
    metadata,
    timestamp: new Date().toISOString()
  });
};

export const getAggregatedMetrics = (userId?: string) => {
  const allEvents = Analytics.getAll();
  const filteredEvents = userId ? allEvents.filter(e => e.userId === userId) : allEvents;

  // Simple aggregation for dashboard
  const metrics = {
    totalSignups: allEvents.filter(e => e.event === 'user_signup').length,
    activationRate: 0,
    retentionRate: 85, // Mock baseline
    revenueGrowth: 15, // Mock baseline
    agentExecutions: filteredEvents.filter(e => e.event === 'agent_run').length,
    conversions: filteredEvents.filter(e => e.event === 'subscription_upgrade').length
  };

  const totalUsers = allEvents.filter(e => e.event === 'user_signup').length;
  const activatedUsers = allEvents.filter(e => e.event === 'activation_milestone').length;
  metrics.activationRate = totalUsers > 0 ? (activatedUsers / totalUsers) * 100 : 0;

  return metrics;
};
