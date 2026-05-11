import express from 'express';
import { Tasks, Logs, Content } from '../models/db';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { QueueService } from '../services/queue';
import { Bus } from '../services/event-bus/bus';

const router = express.Router();

// Tasks
router.get('/tasks', authenticateToken, (req: AuthRequest, res) => {
  const tasks = Tasks.find(t => t.userId === req.user!.id);
  res.json(tasks);
});

router.post('/tasks', authenticateToken, async (req: AuthRequest, res) => {
  const { businessId, type, business } = req.body;
  
  // Create task persistence record
  const task = Tasks.create({
    userId: req.user!.id,
    businessId,
    type,
    status: 'queued',
    result: null,
    createdAt: new Date().toISOString()
  });

  // Hyperscale Event Distribution
  Bus.publish('agent.started', { 
    taskId: task.id, 
    userId: req.user!.id,
    agentType: type,
    business 
  });

  res.status(202).json({ ...task, message: "Task distributed to agent cluster" });
});

router.patch('/tasks/:id', authenticateToken, (req: AuthRequest, res) => {
  const task = Tasks.update(req.params.id, req.body);
  res.json(task);
});

// Logs
router.get('/logs', authenticateToken, (req: AuthRequest, res) => {
  const logs = Logs.find(l => l.userId === req.user!.id);
  res.json(logs);
});

router.post('/logs', authenticateToken, (req: AuthRequest, res) => {
  const { taskId, message, level } = req.body;
  const log = Logs.create({
    userId: req.user!.id,
    taskId,
    message,
    level: level || 'info',
    timestamp: new Date().toISOString()
  });
  res.status(201).json(log);
});

// Content
router.get('/content', authenticateToken, (req: AuthRequest, res) => {
  const content = Content.find(c => c.userId === req.user!.id);
  res.json(content);
});

router.post('/content', authenticateToken, (req: AuthRequest, res) => {
  const { businessId, title, content, hashtags, status } = req.body;
  const newContent = Content.create({
    userId: req.user!.id,
    businessId,
    title,
    content,
    hashtags,
    status: status || 'draft',
    createdAt: new Date().toISOString()
  });
  res.status(201).json(newContent);
});

export default router;
