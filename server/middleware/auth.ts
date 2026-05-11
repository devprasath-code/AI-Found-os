import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

const JWT_SECRET = process.env.JWT_SECRET || 'ai-founder-os-secret-key-123';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    isPremium: boolean;
  };
}

export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access denied. No token provided.' });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ message: 'Invalid or expired token.' });
    req.user = user;
    next();
  });
};

export const generateToken = (user: { id: string; email: string; isPremium: boolean }) => {
  return jwt.sign(user, JWT_SECRET, { expiresIn: '24h' });
};
