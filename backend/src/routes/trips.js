import { Router } from 'express';
import { Trip } from '../models/Trip.js';
import { User } from '../models/User.js';

const router = Router();

// List trips for a user (userId query)
router.get('/', async (req, res) => {
  try {
    const userId = req.query.userId;
    if (!userId) return res.status(400).json({ error: 'userId is required' });
    const trips = await Trip.find({ userId }).sort({ createdAt: -1 }).lean();
    res.json({ trips });
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch trips' });
  }
});

// Create a trip
router.post('/', async (req, res) => {
  try {
    const { userId, destination, duration, budget, interests, itinerary } = req.body || {};
    if (!userId || !destination || !duration) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    // Ensure user exists
    const exists = await User.exists({ _id: userId });
    if (!exists) return res.status(404).json({ error: 'User not found' });

    const trip = await Trip.create({ userId, destination, duration, budget, interests, itinerary });
    res.status(201).json({ id: trip._id });
  } catch (e) {
    res.status(500).json({ error: 'Failed to create trip' });
  }
});

export default router;


