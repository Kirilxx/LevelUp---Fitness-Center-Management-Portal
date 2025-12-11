import { Router, Request, Response } from 'express';
import Class from '../models/Class.model';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// Get all classes
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const classes = await Class.find().populate('trainerId', 'firstName lastName');
    res.json(classes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch classes' });
  }
});

// Get single class
router.get('/:id', async (req: Request, res: Response): Promise<void> => {
  try {
    const classItem = await Class.findById(req.params.id).populate('trainerId');
    if (!classItem) {
      res.status(404).json({ error: 'Class not found' });
      return;
    }
    res.json(classItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch class' });
  }
});

// Create class (admin only)
router.post('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const classItem = new Class(req.body);
    await classItem.save();
    res.status(201).json(classItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create class' });
  }
});

// Update class
router.put('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const classItem = await Class.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!classItem) {
      res.status(404).json({ error: 'Class not found' });
      return;
    }
    res.json(classItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update class' });
  }
});

// Delete class
router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const classItem = await Class.findByIdAndDelete(req.params.id);
    if (!classItem) {
      res.status(404).json({ error: 'Class not found' });
      return;
    }
    res.json({ message: 'Class deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete class' });
  }
});

export default router;
