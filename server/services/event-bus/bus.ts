import { EventEmitter } from 'events';

export type PlatformEvent = 
  | 'user.created'
  | 'goal.submitted'
  | 'agent.started'
  | 'agent.completed'
  | 'automation.triggered'
  | 'billing.updated'
  | 'notification.sent'
  | 'system.scale_up'
  | 'system.scale_down';

class EventBus extends EventEmitter {
  private static instance: EventBus;

  private constructor() {
    super();
    this.setMaxListeners(100);
  }

  public static getInstance(): EventBus {
    if (!EventBus.instance) {
      EventBus.instance = new EventBus();
    }
    return EventBus.instance;
  }

  public publish(event: PlatformEvent, payload: any) {
    console.log(`[EventBus] ${event}:`, JSON.stringify(payload).slice(0, 100));
    this.emit(event, {
      ...payload,
      _metadata: {
        timestamp: Date.now(),
        eventId: Math.random().toString(36).substring(7)
      }
    });
  }

  public subscribe(event: PlatformEvent, handler: (payload: any) => void) {
    this.on(event, handler);
  }
}

export const Bus = EventBus.getInstance();
