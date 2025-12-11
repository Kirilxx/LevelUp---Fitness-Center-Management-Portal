import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Profile = () => {
  const [user, setUser] = useState<any>(null)
  const [bookings, setBookings] = useState<any[]>([])
  const [membership, setMembership] = useState<any>(null)
  const [weather, setWeather] = useState<any>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login')
      return
    }

    fetchProfile()
    fetchBookings()
    fetchMembership()
    fetchWeather()
  }, [])

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/users/profile', {
        headers: { Authorization: `Bearer ${token}` },
      })
      setUser(response.data)
    } catch (error) {
      console.error('Failed to fetch profile:', error)
    }
  }

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/bookings/my-bookings', {
        headers: { Authorization: `Bearer ${token}` },
      })
      setBookings(response.data)
    } catch (error) {
      console.error('Failed to fetch bookings:', error)
    }
  }

  const fetchMembership = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('/api/memberships/my-membership', {
        headers: { Authorization: `Bearer ${token}` },
      })
      setMembership(response.data)
    } catch (error) {
      console.error('Failed to fetch membership:', error)
    }
  }

  const fetchWeather = async () => {
    try {
      const response = await axios.get('/api/weather/current')
      setWeather(response.data)
    } catch (error) {
      console.error('Failed to fetch weather:', error)
    }
  }

  if (!user) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <>
      <Helmet>
        <title>Profile - LevelUp</title>
        <meta name="description" content="Manage your LevelUp profile" />
      </Helmet>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Weather Widget */}
          {weather && (
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 mb-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Weather in {weather.city}</h2>
                  <p className="text-3xl font-bold">{weather.temperature}°C</p>
                  <p className="text-lg capitalize">{weather.description}</p>
                </div>
                <div className="text-right">
                  <img 
                    src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                    alt={weather.description}
                    className="w-24 h-24"
                  />
                  <p className="text-sm">Feels like {weather.feelsLike}°C</p>
                  <p className="text-sm">Humidity: {weather.humidity}%</p>
                  <p className="text-sm">Wind: {weather.windSpeed} m/s</p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">My Profile</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600">First Name</p>
                <p className="font-semibold text-gray-900">{user.firstName}</p>
              </div>
              <div>
                <p className="text-gray-600">Last Name</p>
                <p className="font-semibold text-gray-900">{user.lastName}</p>
              </div>
              <div>
                <p className="text-gray-600">Email</p>
                <p className="font-semibold text-gray-900">{user.email}</p>
              </div>
              <div>
                <p className="text-gray-600">Phone</p>
                <p className="font-semibold text-gray-900">{user.phone || 'Not provided'}</p>
              </div>
            </div>
          </div>

          {membership && (
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-4 text-gray-900">My Membership</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600">Plan</p>
                  <p className="font-semibold text-gray-900">{membership.planName}</p>
                </div>
                <div>
                  <p className="text-gray-600">Status</p>
                  <p className="font-semibold capitalize text-gray-900">{membership.status}</p>
                </div>
                <div>
                  <p className="text-gray-600">Start Date</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(membership.startDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-gray-600">End Date</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(membership.endDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">My Bookings</h2>
            {bookings.length === 0 ? (
              <p className="text-gray-600">No bookings yet.</p>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="border rounded-lg p-4 flex justify-between items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-gray-900">{booking.classId?.name}</h3>
                      <p className="text-sm text-gray-600">
                        {new Date(booking.classId?.schedule).toLocaleString('en-US', {
                          year: 'numeric',
                          month: '2-digit',
                          day: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit',
                          hour12: false
                        })}
                      </p>
                      <p className="text-sm text-gray-700">
                        Status:{' '}
                        <span
                          className={`font-semibold ${
                            booking.status === 'confirmed'
                              ? 'text-green-600'
                              : 'text-red-600'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Profile
