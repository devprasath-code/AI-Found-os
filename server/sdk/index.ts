import { Bus, PlatformEvent } from '../services/event-bus/bus';

/**
 * AI Founder OS Global SDK
 * Allows developers to extend the platform with custom agents and listeners.
 */
export class FounderSDK {
  constructor(private apiKey: string) {}

  /**
   * Listen to platform events
   */
  on(event: PlatformEvent, callback: (data: any) => void) {
    Bus.subscribe(event, callback);
  }

  /**
   * Trigger an autonomous agent run
   */
  triggerAgent(userId: string, businessId: string, agentType: string) {
    Bus.publish('agent.started', {
      userId,
      businessId,
      agentType,
      taskId: `sdk_${Math.random().toString(36).substring(7)}`,
      source: 'sdk'
    });
  }

  /**
   * Create a custom automation hook
   */
  registerAutomation(name: string, config: any) {
    console.log(`[SDK] Registered automation: ${name}`);
    Bus.publish('automation.triggered', { name, config });
  }
}
