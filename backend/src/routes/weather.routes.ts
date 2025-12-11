import { Router, Request, Response } from 'express';
import axios from 'axios';

const router = Router();

// Get weather data for Riga, Latvia
router.get('/current', async (req: Request, res: Response): Promise<void> => {
  try {
    const API_KEY = process.env.OPENWEATHER_API_KEY || 'demo_key';
    const city = 'Riga';
    const country = 'LV';
    
    // Call OpenWeather API
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&units=metric&appid=${API_KEY}`
    );
    
    const weatherData = {
      temperature: Math.round(response.data.main.temp),
      feelsLike: Math.round(response.data.main.feels_like),
      description: response.data.weather[0].description,
      icon: response.data.weather[0].icon,
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind.speed,
      city: response.data.name
    };
    
    res.json(weatherData);
  } catch (error) {
    console.error('Weather API error:', error);
    
    // Fallback mock data if API fails
    res.json({
      temperature: 5,
      feelsLike: 2,
      description: 'cloudy',
      icon: '04d',
      humidity: 75,
      windSpeed: 4.5,
      city: 'Riga'
    });
  }
});

export default router;
