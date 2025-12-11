import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem('token')
      setIsLoggedIn(!!token)
    }

    checkAuth()

    // Listen for storage changes (login/logout events)
    window.addEventListener('storage', checkAuth)
    window.addEventListener('auth-change', checkAuth)

    return () => {
      window.removeEventListener('storage', checkAuth)
      window.removeEventListener('auth-change', checkAuth)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setIsLoggedIn(false)
    
    // Trigger auth change event
    window.dispatchEvent(new Event('auth-change'))
    
    navigate('/')
  }

  return (
    <header className="bg-secondary text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-primary">
            LevelUp
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Desktop menu - centered navigation */}
          <div className="hidden md:flex items-center justify-center flex-1 space-x-2">
            <Link to="/" className="px-4 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition">
              Home
            </Link>
            <Link to="/classes" className="px-4 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition">
              Classes
            </Link>
            <Link to="/trainers" className="px-4 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition">
              Trainers
            </Link>
            <Link to="/memberships" className="px-4 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition">
              Memberships
            </Link>
            <Link to="/nutrition" className="px-4 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition">
              Nutrition
            </Link>
            <Link to="/profile" className="px-4 py-2 rounded-lg font-semibold hover:bg-primary hover:text-white transition">
              Profile
            </Link>
          </div>

          {/* Login/Logout button - right aligned */}
          <div className="hidden md:block">
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="bg-primary px-4 py-2 rounded hover:bg-accent transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-2">
            <Link
              to="/"
              className="block py-2 hover:text-primary transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/classes"
              className="block py-2 hover:text-primary transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Classes
            </Link>
            <Link
              to="/trainers"
              className="block py-2 hover:text-primary transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Trainers
            </Link>
            <Link
              to="/memberships"
              className="block py-2 hover:text-primary transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Memberships
            </Link>
            <Link
              to="/nutrition"
              className="block py-2 hover:text-primary transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Nutrition
            </Link>
            <Link
              to="/profile"
              className="block py-2 hover:text-primary transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Profile
            </Link>
            {isLoggedIn ? (
              <button
                onClick={() => {
                  handleLogout()
                  setIsMenuOpen(false)
                }}
                className="block py-2 bg-red-600 px-4 rounded hover:bg-red-700 transition text-left w-full"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="block py-2 bg-primary px-4 rounded hover:bg-accent transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header
