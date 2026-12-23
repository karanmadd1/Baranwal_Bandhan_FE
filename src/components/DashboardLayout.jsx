import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom'
import { Heart, LayoutDashboard, Search, UserRound, Crown, Bell, Shield, LogOut, Menu } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const [menu, setMenu] = useState(false)
  const navigate = useNavigate()
  const admin = user?.email === 'admin@gmail.com'
  const close = () => setMenu(false)
  return <div className="app-layout">
    <aside className={menu ? 'sidebar show' : 'sidebar'}>
      <Link to="/" className="brand side-brand"><span className="brand-mark"><Heart fill="currentColor" size={18}/></span> <b>Bandhan</b></Link>
      <div className="side-label">MENU</div>
      <NavLink end to="/dashboard" onClick={close}><LayoutDashboard/> Overview</NavLink>
      <NavLink to="/profiles" onClick={close}><Search/> Find Matches</NavLink>
      <NavLink to="/my-profile" onClick={close}><UserRound/> My Profile</NavLink>
      <NavLink to="/subscription" onClick={close}><Crown/> Membership</NavLink>
      <NavLink to="/notifications" onClick={close}><Bell/> Notifications</NavLink>
      {admin && <><div className="side-label">MANAGEMENT</div><NavLink to="/admin" onClick={close}><Shield/> Admin Panel</NavLink></>}
      <div className="sidebar-bottom"><div className="mini-user"><div className="avatar">{(user?.name || 'U').charAt(0).toUpperCase()}</div><div><b>{user?.name || 'Member'}</b><small>{user?.email}</small></div></div><button className="side-logout" onClick={() => {logout(); navigate('/')}}><LogOut size={17}/> Sign out</button></div>
    </aside>
    <section className="dashboard-main"><header className="dash-top"><button className="mobile-menu" onClick={() => setMenu(!menu)}><Menu/></button><div><span className="muted">Welcome back,</span> <b>{user?.name || 'Member'}</b></div><Link to="/notifications" className="icon-button"><Bell/></Link></header><div className="dash-content"><Outlet/></div></section>
  </div>
}
