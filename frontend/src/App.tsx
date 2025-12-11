import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Classes from './pages/Classes'
import Trainers from './pages/Trainers'
import Memberships from './pages/Memberships'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'
import Nutrition from './pages/Nutrition'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="classes" element={<Classes />} />
        <Route path="trainers" element={<Trainers />} />
        <Route path="memberships" element={<Memberships />} />
        <Route path="nutrition" element={<Nutrition />} />
        <Route path="profile" element={<Profile />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
    </Routes>
  )
}

export default App
