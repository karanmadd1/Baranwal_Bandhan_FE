import { Routes, Route } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'
import DashboardLayout from './components/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import { Login, Register } from './pages/Auth'
import Dashboard from './pages/Dashboard'
import { ProfileSearch, ProfileDetail, MyProfile } from './pages/Profiles'
import Subscription from './pages/Subscription'
import Notifications from './pages/Notifications'
import Admin from './pages/Admin'

export default function App() {
  return <Routes>
    <Route element={<SiteLayout/>}>
      <Route index element={<Home/>}/>
      <Route path="login" element={<Login/>}/>
      <Route path="register" element={<Register/>}/>
      <Route element={<ProtectedRoute/>}>
        <Route element={<DashboardLayout/>}>
          <Route path="dashboard" element={<Dashboard/>}/>
          <Route path="profiles" element={<ProfileSearch/>}/>
          <Route path="profiles/:id" element={<ProfileDetail/>}/>
          <Route path="my-profile" element={<MyProfile/>}/>
          <Route path="subscription" element={<Subscription/>}/>
          <Route path="notifications" element={<Notifications/>}/>
          <Route element={<ProtectedRoute adminOnly/>}>
            <Route path="admin" element={<Admin/>}/>
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<div className="not-found"><h1>404</h1><p>Page not found.</p><a href="/">Return home</a></div>}/>
    </Route>
  </Routes>
}
