import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export function Login() {
  const { login } = useAuth(), navigate = useNavigate()
  const [form,setForm] = useState({email:'',password:''}), [show,setShow] = useState(false), [error,setError] = useState(''), [busy,setBusy] = useState(false)
  const change = e => setForm({...form,[e.target.name]:e.target.value})
  const submit = async e => { e.preventDefault(); setError(''); setBusy(true); try { await login(form); navigate('/dashboard') } catch(err) { setError(err.response?.data?.message || err.message || 'Unable to login. Check your credentials and backend.')} finally {setBusy(false)} }
  return <AuthShell title="Welcome back" subtitle="Sign in to continue your journey."><form onSubmit={submit} className="form-stack"><Field label="Email address"><input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required /></Field><Field label="Password"><div className="password-wrap"><input name="password" type={show?'text':'password'} value={form.password} onChange={change} placeholder="Enter your password" required/><button type="button" onClick={()=>setShow(!show)}>{show?<EyeOff/>:<Eye/>}</button></div></Field>{error && <div className="alert error">{error}</div>}<button className="btn btn-full" disabled={busy}>{busy?'Signing in...':'Sign in'} <ArrowRight size={17}/></button></form><p className="auth-bottom">New to Baranwal Bandhan? <Link to="/register">Create an account</Link></p></AuthShell>
}

export function Register() {
  const { register } = useAuth(), navigate = useNavigate()
  const [form,setForm] = useState({name:'',email:'',phone:'',password:''}), [error,setError] = useState(''), [success,setSuccess] = useState(''), [busy,setBusy] = useState(false)
  const change = e => setForm({...form,[e.target.name]:e.target.value})
  const submit = async e => { e.preventDefault(); setError('');setSuccess('');setBusy(true); try { const r=await register(form); setSuccess(typeof r.data==='string'?r.data:'Registration successful. Please sign in.'); setTimeout(()=>navigate('/login'),1200) } catch(err) {setError(err.response?.data?.message || err.response?.data || 'Registration failed. Please verify backend is running.')} finally {setBusy(false)} }
  return <AuthShell title="Create your account" subtitle="Your beautiful beginning starts with a few details."><form onSubmit={submit} className="form-stack"><Field label="Full name"><input name="name" value={form.name} onChange={change} placeholder="Your full name" required/></Field><Field label="Email address"><input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required/></Field><Field label="Phone number"><input name="phone" type="tel" value={form.phone} onChange={change} placeholder="10-digit mobile number" required/></Field><Field label="Password"><input name="password" type="password" minLength="6" value={form.password} onChange={change} placeholder="At least 6 characters" required/></Field>{error && <div className="alert error">{String(error)}</div>}{success && <div className="alert success">{success}</div>}<button className="btn btn-full" disabled={busy}>{busy?'Creating account...':'Create account'} <ArrowRight size={17}/></button></form><p className="auth-bottom">Already registered? <Link to="/login">Sign in</Link></p></AuthShell>
}
function Field({label,children}) { return <label className="field"><span>{label}</span>{children}</label> }
function AuthShell({title,subtitle,children}) { return <section className="auth-page"><div className="auth-decoration"><div className="auth-heart"><Heart size={62} fill="currentColor"/></div><h2>Every great story begins with a hello.</h2><p>Make room for a connection that feels like home.</p></div><div className="auth-panel"><div className="auth-brand"><span className="brand-mark"><Heart fill="currentColor"/></span> Baranwal Bandhan</div><div className="auth-card"><span className="eyebrow">WELCOME TO THE COMMUNITY</span><h1>{title}</h1><p>{subtitle}</p>{children}</div></div></section> }
