import { Router, Request, Response } from 'express';
import Trainer from '../models/Trainer.model';

const router = Router();

// Get all trainers
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const trainers = await Trainer.find().populate('userId', 'firstName lastName email');
    res.json(trainers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trainers' });
  }
});

// Get single trainer
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const trainer = await Trainer.findById(req.params.id).populate('userId');
    if (!trainer) {
      res.status(404).json({ error: 'Trainer not found' });
      return;
    }
    res.json(trainer);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trainer' });
  }
});

export default router;
