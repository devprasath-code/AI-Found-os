import express from 'express';
import bcrypt from 'bcryptjs';
import { Users } from '../models/db';
import { generateToken, authenticateToken, AuthRequest } from '../middleware/auth';
import { activateNewUser } from '../agents/activationAgent';
import { trackEvent } from '../services/analytics';

const router = express.Router();

router.post('/register', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const existingUser = Users.findOne(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = Users.create({
    email,
    password: hashedPassword,
    isPremium: false,
    dailyUsage: 0,
    autopilotEnabled: false,
    createdAt: new Date().toISOString()
  });

  const token = generateToken({ id: user.id, email: user.email, isPremium: user.isPremium });
  
  // Trigger Activation & Tracking
  activateNewUser(user.id);
  trackEvent(user.id, 'user_signup');
  
  res.status(201).json({ token, user: { id: user.id, email: user.email, isPremium: user.isPremium } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = Users.findOne(u => u.email === email);
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }

  const token = generateToken({ id: user.id, email: user.email, isPremium: user.isPremium });
  res.json({ token, user: { id: user.id, email: user.email, isPremium: user.isPremium } });
});

router.get('/profile', authenticateToken, (req: AuthRequest, res) => {
  const user = Users.getById(req.user!.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  
  const { password, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

router.patch('/profile', authenticateToken, (req: AuthRequest, res) => {
  const user = Users.update(req.user!.id, req.body);
  if (!user) return res.status(404).json({ message: 'User not found' });
  
  const { password, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

export default router;
