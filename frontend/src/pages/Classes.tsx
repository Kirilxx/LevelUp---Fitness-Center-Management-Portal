import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import axios from 'axios'

interface Class {
  _id: string
  name: string
  description: string
  schedule: string
  duration: number
  capacity: number
  enrolledUsers: string[]
  category: string
  difficulty: string
}

const Classes = () => {
  const [classes, setClasses] = useState<Class[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchClasses()
  }, [])

  const fetchClasses = async () => {
    try {
      const response = await axios.get('/api/classes')
      setClasses(response.data)
    } catch (error) {
      console.error('Failed to fetch classes:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBookClass = async (classId: string) => {
    try {
      const token = localStorage.getItem('token')
      if (!token) {
        alert('Please login first.')
        return
      }
      await axios.post(
        '/api/bookings',
        { classId },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )
      alert('Class booked successfully!')
      fetchClasses()
    } catch (error) {
      alert('Failed to book class. Please try again.')
      console.error(error)
    }
  }

  return (
    <>
      <Helmet>
        <title>Classes - LevelUp</title>
        <meta
          name="description"
          content="Browse our diverse range of fitness classes including yoga, HIIT, spinning, and more."
        />
      </Helmet>

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Our Classes</h1>

        {loading ? (
          <div className="text-center">Loading classes...</div>
        ) : classes.length === 0 ? (
          <div className="text-center text-gray-600">
            No classes available at the moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((classItem) => (
              <div
                key={classItem._id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{classItem.name}</h3>
                  <span className="bg-primary text-white text-xs px-2 py-1 rounded">
                    {classItem.difficulty}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{classItem.description}</p>
                <div className="space-y-2 text-sm text-gray-500 mb-4">
                  <div>{new Date(classItem.schedule).toLocaleString('ru-RU', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</div>
                  <div>{classItem.duration} minutes</div>
                  <div>
                    👥 {classItem.enrolledUsers.length}/{classItem.capacity}{' '}
                    enrolled
                  </div>
                  <div>{classItem.category}</div>
                </div>
                <button
                  onClick={() => handleBookClass(classItem._id)}
                  disabled={
                    classItem.enrolledUsers.length >= classItem.capacity
                  }
                  className="w-full bg-primary text-white py-2 rounded hover:bg-accent transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {classItem.enrolledUsers.length >= classItem.capacity
                    ? 'Class Full'
                    : 'Book Now'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default Classes
