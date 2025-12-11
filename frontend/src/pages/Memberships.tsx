import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

interface Plan {
  name: string
  price: number
  duration: number
  features: string[]
}

interface Membership {
  planName: string
  status: string
}

const Memberships = () => {
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(true)
  const [currentMembership, setCurrentMembership] = useState<Membership | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchPlans()
    fetchCurrentMembership()
  }, [])

  const fetchPlans = async () => {
    try {
      const response = await axios.get('/api/memberships/plans')
      setPlans(response.data)
    } catch (error) {
      console.error('Failed to fetch plans:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCurrentMembership = async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) return

      const response = await axios.get('/api/memberships/my-membership', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setCurrentMembership(response.data)
    } catch (error) {
      // User might not have a membership yet
      setCurrentMembership(null)
    }
  }

  const handleSubscribe = async (plan: Plan) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('Please login first to subscribe to a membership plan.')
        return
      }

      await axios.post('/api/memberships', {
        planName: plan.name,
        price: plan.price,
        features: plan.features,
        duration: plan.duration,
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      alert('Membership subscribed successfully! Redirecting to profile...')
      setTimeout(() => {
        navigate('/profile')
      }, 1000)
    } catch (error) {
      alert('Failed to subscribe. Please login first.')
    }
  }

  return (
    <>
      <Helmet>
        <title>Memberships - LevelUp</title>
        <meta
          name="description"
          content="Choose from our flexible membership plans. Find the perfect plan for your fitness journey."
        />
      </Helmet>

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Membership Plans
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Choose the perfect plan that fits your fitness goals and lifestyle.
          All plans include access to our world-class facilities.
        </p>

        {loading ? (
          <div className="text-center">Loading plans...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition ${
                  index === 1 ? 'border-4 border-primary transform md:scale-105' : ''
                }`}
              >
                {index === 1 && (
                  <div className="bg-primary text-white text-center py-2 -mx-8 -mt-8 mb-6 rounded-t-lg font-semibold">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold text-center mb-4 text-gray-900">
                  {plan.name}
                </h3>
                <div className="text-center mb-6">
                  <span className="text-4xl font-bold text-primary">
                    ${plan.price}
                  </span>
                  <span className="text-gray-600">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                {currentMembership?.planName === plan.name && currentMembership?.status === 'active' ? (
                  <div className="w-full py-3 rounded-lg font-semibold text-center bg-green-100 text-green-700 border-2 border-green-500">
                    Active Plan
                  </div>
                ) : (
                  <button
                    onClick={() => handleSubscribe(plan)}
                    className={`w-full py-3 rounded-lg font-semibold transition ${
                      currentMembership ? 'bg-blue-600 text-white hover:bg-blue-700' :
                      index === 1
                        ? 'bg-primary text-white hover:bg-accent'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }`}
                  >
                    {currentMembership ? 'Change Plan' : 'Subscribe Now'}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default Memberships
