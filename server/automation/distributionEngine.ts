import { Campaigns, Content } from '../models/db';

export const scheduleDistribution = (businessId: string, userId: string, contentId: string, platforms: string[]) => {
  const contentItem = Content.getById(contentId);
  if (!contentItem) return null;

  const campaign = Campaigns.create({
    businessId,
    userId,
    contentId,
    platforms,
    status: 'scheduled',
    scheduledAt: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
    createdAt: new Date().toISOString()
  });

  return campaign;
};

export const getDistributionHistory = (userId: string) => {
  return Campaigns.find(c => c.userId === userId);
};

export const processDistributionQueue = () => {
  const now = new Date();
  const pendingCampaigns = Campaigns.find(c => c.status === 'scheduled' && new Date(c.scheduledAt) <= now);

  pendingCampaigns.forEach(campaign => {
    // In a real app, this would integrate with 3rd party APIs (X, LinkedIn, etc.)
    console.log(`[Distribution] Publishing content ${campaign.contentId} to platforms: ${campaign.platforms.join(', ')}`);
    
    Campaigns.update(campaign.id, { 
      status: 'published',
      publishedAt: now.toISOString()
    });
  });
};
