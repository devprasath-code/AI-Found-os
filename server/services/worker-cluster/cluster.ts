import { Bus } from '../event-bus/bus';
import { Router } from '../ai-router/router';
import { Tasks, Logs } from '../../models/db';

class WorkerCluster {
  private activeWorkers = 0;
  private maxWorkers = 50; // Scalable limit

  init() {
    console.log("[WorkerCluster] Initializing Global Cluster...");
    
    // Subscribe to task events
    Bus.subscribe('agent.started', (event) => this.processAgentTask(event));
    Bus.subscribe('automation.triggered', (event) => this.processAutomation(event));
  }

  private async processAgentTask(payload: any) {
    const { taskId, userId, agentType, business } = payload;
    
    this.activeWorkers++;
    console.log(`[WorkerCluster] Processing Task ${taskId} (Active: ${this.activeWorkers})`);

    try {
      const prompt = `Act as a ${agentType} AI Agent for ${business.name}. Goal: Execute founder task. Context: ${business.description}`;
      const result = await Router.execute(prompt, { tier: 'intelligence' });

      // Update DB
      Tasks.update(taskId, { status: 'completed', result });
      
      Logs.create({
        userId,
        taskId,
        message: `Distributed worker completed ${agentType} execution.`,
        level: 'info',
        timestamp: new Date().toISOString()
      });

      Bus.publish('agent.completed', { taskId, userId, success: true, result });
    } catch (err) {
      console.error("[WorkerCluster] Task failed:", err);
      Tasks.update(taskId, { status: 'failed' });
      Bus.publish('agent.completed', { taskId, userId, success: false, error: "Execution failed" });
    } finally {
      this.activeWorkers--;
    }
  }

  private async processAutomation(payload: any) {
    // Distribution and background logic
    console.log("[WorkerCluster] Processing Automation Pipeline");
  }

  getStatus() {
    return {
      activeWorkers: this.activeWorkers,
      clusterHealth: this.activeWorkers > this.maxWorkers * 0.9 ? 'warning' : 'healthy',
      throughput: 1000 + Math.random() * 500, // Simulated req/s
      latency: 450 + Math.random() * 100
    };
  }
}

export const Cluster = new WorkerCluster();
