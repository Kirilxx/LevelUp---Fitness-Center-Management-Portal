import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">LevelUp</h3>
            <p className="text-gray-400">
              Your ultimate fitness center management portal. Achieve your fitness goals with us.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/classes" className="hover:text-primary">Classes</Link></li>
              <li><Link to="/trainers" className="hover:text-primary">Trainers</Link></li>
              <li><Link to="/memberships" className="hover:text-primary">Memberships</Link></li>
              <li><Link to="/nutrition" className="hover:text-primary">Nutrition</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>✉ info@levelup.lv</li>
              <li>☎ +371 2345 6789</li>
              <li>⌘ Brīvības iela 45, Rīga, LV-1010</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2025 LevelUp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
