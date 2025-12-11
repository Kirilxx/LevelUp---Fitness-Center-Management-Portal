import { Router, Response } from 'express';
import Membership from '../models/Membership.model';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// Get membership plans
router.get('/plans', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const plans = [
      {
        name: 'Basic',
        price: 29.99,
        duration: 30,
        features: ['Access to gym', 'Locker room access']
      },
      {
        name: 'Standard',
        price: 49.99,
        duration: 30,
        features: ['Access to gym', 'Group classes', 'Locker room access', 'Nutrition consultation']
      },
      {
        name: 'Premium',
        price: 79.99,
        duration: 30,
        features: ['Access to gym', 'All group classes', 'Personal trainer sessions', 'Locker room access', 'Nutrition consultation', 'Sauna and spa']
      }
    ];
    res.json(plans);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch plans' });
  }
});

// Get user membership
router.get('/my-membership', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const membership = await Membership.findOne({ userId: req.userId });
    if (!membership) {
      res.status(404).json({ error: 'No active membership' });
      return;
    }
    res.json(membership);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch membership' });
  }
});

// Create or update membership
router.post('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { planName, price, features, duration } = req.body;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + duration);

    // Check if user already has a membership
    const existingMembership = await Membership.findOne({ userId: req.userId });

    if (existingMembership) {
      // Update existing membership
      existingMembership.planName = planName;
      existingMembership.startDate = startDate;
      existingMembership.endDate = endDate;
      existingMembership.price = price;
      existingMembership.features = features;
      existingMembership.status = 'active';
      
      await existingMembership.save();
      res.json(existingMembership);
    } else {
      // Create new membership
      const membership = new Membership({
        userId: req.userId,
        planName,
        startDate,
        endDate,
        price,
        features,
        status: 'active'
      });

      await membership.save();
      res.status(201).json(membership);
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to create membership' });
  }
});

export default router;
