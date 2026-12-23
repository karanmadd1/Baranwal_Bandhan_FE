import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, UserRound, Crown, Bell, ArrowUpRight, Sparkles } from 'lucide-react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const {user} = useAuth()
  const [profile,setProfile]=useState(null), [error,setError]=useState('')
  useEffect(()=>{api.get('/api/profiles/me').then(r=>setProfile(r.data)).catch(e=>{if(e.response?.status!==404)setError('Profile details are not available yet.')})},[])
  const cards=[{icon:Search,title:'Discover profiles',desc:'Explore people and find a meaningful connection.',to:'/profiles',action:'Find matches'},{icon:UserRound,title:'Complete your profile',desc:'Help others get to know you better.',to:'/my-profile',action:'View profile'},{icon:Crown,title:'Premium membership',desc:'Unlock premium member benefits.',to:'/subscription',action:'Explore plans'},{icon:Bell,title:'Notifications',desc:'Stay up to date with your account.',to:'/notifications',action:'View notifications'}]
  return <><div className="page-title-row"><div><span className="eyebrow">MEMBER SPACE</span><h1>Your dashboard</h1><p className="muted">A little step today can lead to a beautiful tomorrow.</p></div><span className="welcome-pill"><Sparkles size={15}/> Welcome, {user?.name?.split(' ')[0] || 'Member'}</span></div>
    {error && <div className="alert info">{error}</div>}
    <div className="stats-grid"><div className="stat-card"><span>Account status</span><b>{user?.active?'Active':'Pending / Inactive'}</b><small>Based on your account</small></div><div className="stat-card"><span>Membership</span><b>{user?.premium?'Premium':'Free member'}</b><small>Your current plan</small></div><div className="stat-card"><span>Profile</span><b>{profile?'Created':'Not completed'}</b><small>{profile?'Your profile is available':'Create your profile to get started'}</small></div></div>
    <h2 className="subheading">Quick actions</h2><div className="action-grid">{cards.map(c=><Link className="action-card" to={c.to} key={c.title}><div className="action-icon"><c.icon/></div><h3>{c.title}</h3><p>{c.desc}</p><span>{c.action} <ArrowUpRight size={15}/></span></Link>)}</div>
  </>
}
