import { Helmet } from 'react-helmet-async'
import { useState, useEffect } from 'react'

const Home = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsLoggedIn(!!token)

    // Listen for auth changes
    const checkAuth = () => {
      const token = localStorage.getItem('token')
      setIsLoggedIn(!!token)
    }

    window.addEventListener('auth-change', checkAuth)
    return () => window.removeEventListener('auth-change', checkAuth)
  }, [])
  return (
    <>
      <Helmet>
        <title>LevelUp - Your Ultimate Fitness Center</title>
        <meta
          name="description"
          content="Join LevelUp, the ultimate fitness center. Access world-class facilities, expert trainers, and diverse workout classes."
        />
      </Helmet>

      <div className="bg-gradient-to-r from-secondary to-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Welcome to LevelUp
          </h1>
          <p className="text-2xl mb-8 font-semibold">
            Raise Your Level. Every Day.
          </p>
          <div className="space-x-4">
            {!isLoggedIn && (
              <a
                href="/register"
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
              >
                Get Started
              </a>
            )}
            <a
              href="/classes"
              className="bg-transparent border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition inline-block"
            >
              View Classes
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose LevelUp?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-yellow-300 text-3xl font-bold shadow-lg">⚡</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Expert Trainers</h3>
            <p className="text-gray-600">
              Work with certified professionals who care about your success
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">⚙</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Modern Equipment</h3>
            <p className="text-gray-600">
              State-of-the-art facilities for all your fitness needs
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">◷</div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Flexible Schedule</h3>
            <p className="text-gray-600">
              Classes available throughout the day to fit your lifestyle
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            Ready to Transform Your Life?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of members achieving their fitness goals
          </p>
          <a
            href="/memberships"
            className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent transition inline-block"
          >
            View Membership Plans
          </a>
        </div>
      </div>
    </>
  )
}

export default Home
