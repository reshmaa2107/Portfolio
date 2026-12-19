import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError('Incorrect email or password')
      setShake(true)
      setTimeout(() => setShake(false), 500)
    } else {
      navigate('/admin/dashboard')
    }
  }

  return (
    <div style={outer}>
      <div style={{ ...box, animation: shake ? 'shake 0.45s ease' : 'none' }}>
        <style>{`
          @keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-10px)} 40%{transform:translateX(10px)} 60%{transform:translateX(-6px)} 80%{transform:translateX(6px)} }
          input:-webkit-autofill { -webkit-box-shadow: 0 0 0 100px #101850 inset !important; -webkit-text-fill-color: #d4cfc8 !important; }
        `}</style>

        <div style={iconWrap}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c97b2a" strokeWidth="1.8" strokeLinecap="round">
            <rect x="3" y="11" width="18" height="11" rx="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>

        <h1 style={heading}>Admin Panel</h1>
        <p style={sub}>Reshmaa SS · Portfolio</p>

        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          <input type="email" placeholder="Email" value={email}
            onChange={e => { setEmail(e.target.value); setError('') }}
            style={input} autoFocus />
          <input type="password" placeholder="Enter password" value={password}
            onChange={e => { setPassword(e.target.value); setError('') }}
            style={input} />
          {error && <p style={errStyle}>{error}</p>}
          <button type="submit" style={btn}>Enter</button>
        </form>

        <a href="/" style={backLink}>← Back to portfolio</a>
      </div>
    </div>
  )
}

const outer = { minHeight:'100vh', background:'#0d1347', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'DM Sans, sans-serif' }
const box = { background:'#101850', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'20px', padding:'48px 40px', width:'100%', maxWidth:'380px', display:'flex', flexDirection:'column', alignItems:'center', gap:'12px', boxShadow:'0 24px 60px rgba(0,0,0,0.5)' }
const iconWrap = { width:'60px', height:'60px', borderRadius:'16px', background:'rgba(201,123,42,0.1)', border:'1px solid rgba(201,123,42,0.25)', display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'8px' }
const heading = { fontFamily:'Dancing Script, cursive', fontSize:'2rem', fontWeight:700, color:'#b0a898', margin:0 }
const sub = { fontSize:'0.75rem', color:'rgba(176,168,152,0.45)', letterSpacing:'0.1em', marginBottom:'8px' }
const input = { width:'100%', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'10px', padding:'13px 16px', color:'#d4cfc8', fontSize:'0.9rem', outline:'none', marginTop:'8px', fontFamily:'DM Sans, sans-serif', boxSizing:'border-box' }
const btn = { width:'100%', marginTop:'14px', padding:'13px', background:'#c97b2a', border:'none', borderRadius:'10px', color:'#0d1347', fontFamily:'DM Sans, sans-serif', fontWeight:600, fontSize:'0.9rem', cursor:'pointer' }
const errStyle = { color:'#e05a5a', fontSize:'0.78rem', margin:'6px 0 0', width:'100%' }
const backLink = { marginTop:'20px', color:'rgba(176,168,152,0.4)', fontSize:'0.78rem', textDecoration:'none' }
