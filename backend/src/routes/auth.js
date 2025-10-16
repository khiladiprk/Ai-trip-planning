import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';

const router = Router();

router.post('/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body || {};
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, passwordHash, name });
    return res.status(201).json({ id: user._id, email: user.email, name: user.name, avatarUrl: user.avatarUrl });
  } catch (e) {
    return res.status(500).json({ error: 'Failed to create user' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Missing credentials' });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    return res.json({ id: user._id, email: user.email, name: user.name, avatarUrl: user.avatarUrl });
  } catch (e) {
    return res.status(500).json({ error: 'Login failed' });
  }
});

router.get('/users', async (_req, res) => {
  try {
    const users = await User.find({}, { email: 1, name: 1, avatarUrl: 1, createdAt: 1 }).sort({ createdAt: -1 }).lean();
    return res.json({ users });
  } catch (e) {
    return res.status(500).json({ error: 'Failed to fetch users' });
  }
});

export default router;


