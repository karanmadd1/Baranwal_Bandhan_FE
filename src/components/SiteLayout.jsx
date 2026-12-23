import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { Heart, Menu, UserRound, LogOut, Bell } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

export function SiteLayout() {
  const { isAuthenticated, user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const leave = () => { logout(); navigate('/') }
  return <div className="site-shell">
    <header className="topbar">
      <Link className="brand" to="/"><span className="brand-mark"><Heart size={19} fill="currentColor" /></span><span>Baranwal <b>Bandhan</b><small> रिश्तों की एक खूबसूरत शुरुआत</small></span></Link>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu"><Menu /></button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        {isAuthenticated && <><NavLink to="/profiles">Find Matches</NavLink><NavLink to="/subscription">Membership</NavLink><NavLink to="/notifications"><Bell size={16}/> Notifications</NavLink></>}
        {isAuthenticated ? <><NavLink to="/dashboard"><UserRound size={16}/> {user?.name || 'My Account'}</NavLink><button className="nav-logout" onClick={leave}><LogOut size={15}/> Logout</button></> : <><NavLink to="/login">Login</NavLink><Link className="btn btn-small" to="/register">Create Account</Link></>}
      </nav>
    </header>
    <main><Outlet /></main>
    <footer className="footer"><div className="brand footer-brand"><span className="brand-mark"><Heart size={17} fill="currentColor"/></span> Baranwal Bandhan</div><p>Meaningful connections. Beautiful beginnings.</p><span>© {new Date().getFullYear()} Baranwal Bandhan</span></footer>
  </div>
}
