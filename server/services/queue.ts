import { Tasks, Logs } from '../models/db';
import { runAgent } from './aiProxy'; // A proxy for managing AI calls with rate limiting
import { Server } from 'socket.io';

interface Job {
  id: string;
  type: string;
  payload: any;
  userId: string;
  createdAt: number;
}

class DistributedQueue {
  private queue: Job[] = [];
  private io: Server | null = null;
  private isProcessing = false;

  setIO(io: Server) {
    this.io = io;
  }

  async addJob(type: string, userId: string, payload: any) {
    const job: Job = {
      id: Math.random().toString(36).substring(7),
      type,
      userId,
      payload,
      createdAt: Date.now()
    };
    
    this.queue.push(job);
    console.log(`[Queue] Job added: ${job.id} (${type})`);
    
    // Notify client via WebSocket
    this.io?.to(`user_${userId}`).emit('job:queued', { jobId: job.id, type });
    
    if (!this.isProcessing) {
      this.processNext();
    }
    
    return job.id;
  }

  private async processNext() {
    if (this.queue.length === 0) {
      this.isProcessing = false;
      return;
    }

    this.isProcessing = true;
    const job = this.queue.shift()!;
    
    try {
      console.log(`[Worker] Processing job: ${job.id}`);
      this.io?.to(`user_${job.userId}`).emit('job:started', { jobId: job.id });

      // Simulate worker distribution delay
      await new Promise(r => setTimeout(r, 500));

      const result = await this.executeJob(job);
      
      this.io?.to(`user_${job.userId}`).emit('job:completed', { 
        jobId: job.id, 
        result 
      });

    } catch (error) {
      console.error(`[Worker] Job ${job.id} failed:`, error);
      this.io?.to(`user_${job.userId}`).emit('job:failed', { 
        jobId: job.id, 
        error: "Execution failed" 
      });
    }

    this.processNext();
  }

  private async executeJob(job: Job) {
    if (job.type === 'agent_run') {
      const { agentType, business } = job.payload;
      const result = await runAgent(agentType, business);
      
      // Update Task in DB
      const dbTask = Tasks.findOne(t => t.id === job.payload.taskId);
      if (dbTask) {
        Tasks.update(dbTask.id, { status: 'completed', result });
      }

      return result;
    }
    return null;
  }
}

export const QueueService = new DistributedQueue();
