import { Bus } from './bus';
import { Server } from 'socket.io';

class SocketBridge {
  private io: Server | null = null;

  init(io: Server) {
    this.io = io;
    console.log("[SocketBridge] Initializing Hyperscale Event Bridge...");

    // Bridge Platform Events to WebSockets for real-time UI updates
    Bus.subscribe('agent.started', (payload) => {
      this.io?.to(`user_${payload.userId}`).emit('job:started', { jobId: payload.taskId });
    });

    Bus.subscribe('agent.completed', (payload) => {
      // Find the task for result
      // Actually, we should include the result in the event if we want real-time UI updates with result
      // Or the UI can refetch. But the prompt says agents not working, which usually means they don't see progress.
      
      this.io?.to(`user_${payload.userId}`).emit('job:completed', { 
        jobId: payload.taskId,
        result: payload.result 
      });
    });

    Bus.subscribe('automation.triggered', (payload) => {
      this.io?.to(`user_${payload.userId}`).emit('notification:new', { 
        title: 'Automation Triggered',
        message: `Pipeline ${payload.pipelineId} started.`
      });
    });
  }
}

export const Bridge = new SocketBridge();
