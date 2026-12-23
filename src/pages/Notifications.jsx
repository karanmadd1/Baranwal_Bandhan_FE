import { useEffect, useState } from 'react'
import { Bell, CheckCheck } from 'lucide-react'
import api from '../services/api'

export default function Notifications(){
 const [items,setItems]=useState([]),[error,setError]=useState('')
 const load=()=>api.get('/api/notifications').then(r=>setItems(Array.isArray(r.data)?r.data:[])).catch(()=>setError('Unable to load notifications.'))
 useEffect(()=>{load()},[])
 const mark=async id=>{try{await api.put(`/api/notifications/${id}/read`);setItems(old=>old.map(n=>n.id===id?{...n,read:true,isRead:true}:n))}catch{setError('Could not mark notification as read.')}}
 return <><div className="page-title-row"><div><span className="eyebrow">UPDATES</span><h1>Notifications</h1><p className="muted">Important updates about your account.</p></div></div>{error&&<div className="alert error">{error}</div>}<div className="panel notification-list">{items.length===0?<div className="empty-state"><Bell/><h3>You're all caught up</h3><p>New notifications will appear here.</p></div>:items.map(n=><div className="notification-item" key={n.id}><div className="notification-icon"><Bell/></div><div className="notification-copy"><b>{n.message}</b><small>{n.createdAt?new Date(n.createdAt).toLocaleString():'Recently'}</small></div>{!(n.read||n.isRead)&&<button className="icon-button" title="Mark as read" onClick={()=>mark(n.id)}><CheckCheck/></button>}</div>)}</div></>
}
