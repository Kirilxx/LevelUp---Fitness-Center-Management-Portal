import { Router, Response } from 'express';
import Booking from '../models/Booking.model';
import Class from '../models/Class.model';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// Get user bookings
router.get('/my-bookings', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const bookings = await Booking.find({ userId: req.userId })
      .populate('classId')
      .sort({ bookingDate: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// Create booking
router.post('/', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { classId } = req.body;

    const classItem = await Class.findById(classId);
    if (!classItem) {
      res.status(404).json({ error: 'Class not found' });
      return;
    }

    if (classItem.enrolledUsers.length >= classItem.capacity) {
      res.status(400).json({ error: 'Class is full' });
      return;
    }

    const booking = new Booking({
      userId: req.userId,
      classId,
      status: 'confirmed'
    });

    await booking.save();

    classItem.enrolledUsers.push(req.userId as any);
    await classItem.save();

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// Cancel booking
router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      res.status(404).json({ error: 'Booking not found' });
      return;
    }

    if (booking.userId.toString() !== req.userId) {
      res.status(403).json({ error: 'Unauthorized' });
      return;
    }

    booking.status = 'cancelled';
    await booking.save();

    await Class.findByIdAndUpdate(booking.classId, {
      $pull: { enrolledUsers: req.userId }
    });

    res.json({ message: 'Booking cancelled successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
});

export default router;
