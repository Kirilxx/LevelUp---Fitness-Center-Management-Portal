import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import axios from 'axios'

interface Trainer {
  _id: string
  userId: {
    firstName: string
    lastName: string
    email: string
  }
  specialization: string[]
  bio: string
  experience: number
  certifications: string[]
  rating: number
  avatar?: string
}

const Trainers = () => {
  const [trainers, setTrainers] = useState<Trainer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTrainers()
  }, [])

  const fetchTrainers = async () => {
    try {
      const response = await axios.get('/api/trainers')
      setTrainers(response.data)
    } catch (error) {
      console.error('Failed to fetch trainers:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>Trainers - LevelUp</title>
        <meta
          name="description"
          content="Meet our expert trainers with years of experience in fitness and wellness."
        />
      </Helmet>

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Our Trainers</h1>

        {loading ? (
          <div className="text-center">Loading trainers...</div>
        ) : trainers.length === 0 ? (
          <div className="text-center text-gray-600">
            No trainers available at the moment.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainers.map((trainer) => (
              <div
                key={trainer._id}
                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition"
              >
                <div className="text-center mb-4">
                  {trainer.avatar ? (
                    <img
                      src={trainer.avatar}
                      alt={`${trainer.userId.firstName} ${trainer.userId.lastName}`}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                  ) : (
                    <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold">
                      {trainer.userId.firstName[0]}
                      {trainer.userId.lastName[0]}
                    </div>
                  )}
                  <h3 className="text-xl font-semibold text-gray-900">
                    {trainer.userId.firstName} {trainer.userId.lastName}
                  </h3>
                  <div className="flex justify-center items-center mt-2">
                    <span className="text-yellow-500">★</span>
                    <span className="ml-1 text-gray-700">{trainer.rating.toFixed(1)}</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4 text-sm">{trainer.bio}</p>
                <div className="space-y-2 text-sm text-gray-700">
                  <div>
                    <strong className="text-gray-900">Experience:</strong> {trainer.experience} years
                  </div>
                  <div>
                    <strong className="text-gray-900">Specialization:</strong>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {trainer.specialization.map((spec, index) => (
                        <span
                          key={index}
                          className="bg-secondary text-white text-xs px-2 py-1 rounded"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                  {trainer.certifications.length > 0 && (
                    <div>
                      <strong className="text-gray-900">Certifications:</strong>
                      <ul className="list-disc list-inside text-gray-600 mt-1">
                        {trainer.certifications.map((cert, index) => (
                          <li key={index}>{cert}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default Trainers
