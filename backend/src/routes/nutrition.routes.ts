import { Router, Request, Response } from 'express';
import axios from 'axios';

const router = Router();

// Get nutrition info for food item (External API integration example)
router.get('/search', async (req: Request, res: Response): Promise<void> => {
  try {
    const { query } = req.query;
    
    if (!query) {
      res.status(400).json({ error: 'Query parameter is required' });
      return;
    }

    // Example using a nutrition API (you'll need to sign up for an API key)
    // This is a placeholder - replace with actual API call
    const mockData = {
      foods: [
        {
          name: query,
          calories: 250,
          protein: 20,
          carbs: 30,
          fat: 8,
          servingSize: '100g'
        }
      ]
    };

    res.json(mockData);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch nutrition data' });
  }
});

// Calculate BMI
router.post('/bmi', (req: Request, res: Response): void => {
  try {
    const { weight, height } = req.body; // weight in kg, height in cm

    if (!weight || !height) {
      res.status(400).json({ error: 'Weight and height are required' });
      return;
    }

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    
    let category = '';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 25) category = 'Normal weight';
    else if (bmi < 30) category = 'Overweight';
    else category = 'Obese';

    res.json({
      bmi: bmi.toFixed(2),
      category
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to calculate BMI' });
  }
});

// Calculate daily calorie needs
router.post('/calories', (req: Request, res: Response): void => {
  try {
    const { weight, height, age, gender, activityLevel } = req.body;

    if (!weight || !height || !age || !gender) {
      res.status(400).json({ error: 'All parameters are required' });
      return;
    }

    // Harris-Benedict equation
    let bmr = 0;
    if (gender === 'male') {
      bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }

    const activityMultipliers: { [key: string]: number } = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9
    };

    const multiplier = activityMultipliers[activityLevel] || 1.2;
    const dailyCalories = Math.round(bmr * multiplier);

    res.json({
      bmr: Math.round(bmr),
      dailyCalories,
      weightLoss: Math.round(dailyCalories - 500),
      weightGain: Math.round(dailyCalories + 500)
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to calculate calories' });
  }
});

export default router;
