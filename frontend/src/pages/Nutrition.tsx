import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Nutrition = () => {
  const navigate = useNavigate()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [bmiData, setBmiData] = useState({
    weight: '',
    height: '',
  })
  const [bmiResult, setBmiResult] = useState<any>(null)

  const [calorieData, setCalorieData] = useState({
    weight: '',
    height: '',
    age: '',
    gender: 'male',
    activityLevel: 'moderate',
  })
  const [calorieResult, setCalorieResult] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login', { replace: true })
    } else {
      setIsAuthorized(true)
    }
  }, [navigate])
  
  if (!isAuthorized) {
    return null
  }

  const handleBmiCalculate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await axios.post('/api/nutrition/bmi', {
        weight: parseFloat(bmiData.weight),
        height: parseFloat(bmiData.height),
      })
      setBmiResult(response.data)
    } catch (error) {
      alert('Failed to calculate BMI')
    }
  }

  const handleCalorieCalculate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await axios.post('/api/nutrition/calories', {
        weight: parseFloat(calorieData.weight),
        height: parseFloat(calorieData.height),
        age: parseInt(calorieData.age),
        gender: calorieData.gender,
        activityLevel: calorieData.activityLevel,
      })
      setCalorieResult(response.data)
    } catch (error) {
      alert('Failed to calculate calories')
    }
  }

  return (
    <>
      <Helmet>
        <title>Nutrition - LevelUp</title>
        <meta
          name="description"
          content="Calculate your BMI and daily calorie needs. Get personalized nutrition advice."
        />
      </Helmet>

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Nutrition Calculator
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* BMI Calculator */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">BMI Calculator</h2>
            <form onSubmit={handleBmiCalculate}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={bmiData.weight}
                  onChange={(e) =>
                    setBmiData({ ...bmiData, weight: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  Height (cm)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={bmiData.height}
                  onChange={(e) =>
                    setBmiData({ ...bmiData, height: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white py-2 rounded-lg hover:bg-accent transition"
              >
                Calculate BMI
              </button>
            </form>

            {bmiResult && (
              <div className="mt-6 p-4 bg-gray-100 rounded-lg">
                <p className="text-lg text-gray-900">
                  Your BMI: <strong>{bmiResult.bmi}</strong>
                </p>
                <p className="text-lg text-gray-900">
                  Category: <strong>{bmiResult.category}</strong>
                </p>
              </div>
            )}
          </div>

          {/* Calorie Calculator */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Calorie Calculator</h2>
            <form onSubmit={handleCalorieCalculate}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  Weight (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={calorieData.weight}
                  onChange={(e) =>
                    setCalorieData({ ...calorieData, weight: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  Height (cm)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={calorieData.height}
                  onChange={(e) =>
                    setCalorieData({ ...calorieData, height: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Age</label>
                <input
                  type="number"
                  value={calorieData.age}
                  onChange={(e) =>
                    setCalorieData({ ...calorieData, age: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Gender</label>
                <select
                  value={calorieData.gender}
                  onChange={(e) =>
                    setCalorieData({ ...calorieData, gender: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">
                  Activity Level
                </label>
                <select
                  value={calorieData.activityLevel}
                  onChange={(e) =>
                    setCalorieData({
                      ...calorieData,
                      activityLevel: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="sedentary">Sedentary</option>
                  <option value="light">Light Exercise</option>
                  <option value="moderate">Moderate Exercise</option>
                  <option value="active">Active</option>
                  <option value="veryActive">Very Active</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white py-2 rounded-lg hover:bg-accent transition"
              >
                Calculate Calories
              </button>
            </form>

            {calorieResult && (
              <div className="mt-6 p-4 bg-gray-100 rounded-lg space-y-2 text-gray-900">
                <p>
                  BMR: <strong>{calorieResult.bmr} cal/day</strong>
                </p>
                <p>
                  Maintain Weight:{' '}
                  <strong>{calorieResult.dailyCalories} cal/day</strong>
                </p>
                <p>
                  Weight Loss:{' '}
                  <strong>{calorieResult.weightLoss} cal/day</strong>
                </p>
                <p>
                  Weight Gain:{' '}
                  <strong>{calorieResult.weightGain} cal/day</strong>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Nutrition
