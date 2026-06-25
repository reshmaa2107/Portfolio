import React, { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import GlobalBackground from './components/GlobalBackground'
import './App.css'

/* ══════════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════════ */
function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const mouse   = useRef({ x: 0, y: 0 })
  const ring    = useRef({ x: 0, y: 0 })
  const animId  = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [hidden,  setHidden]  = useState(false)

  useEffect(() => {
    const dot  = dotRef.current
    const rng  = ringRef.current
    if (!dot || !rng) return

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      dot.style.left = e.clientX + 'px'
      dot.style.top  = e.clientY + 'px'

      const el = document.elementFromPoint(e.clientX, e.clientY)
      const isHover = el && !!el.closest('a, button, [role="button"], input, textarea, select, label')
      setHovered(isHover)
    }

    const onLeave = () => setHidden(true)
    const onEnter = () => setHidden(false)

    const lerp = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.115
      ring.current.y += (mouse.current.y - ring.current.y) * 0.115
      rng.style.left = ring.current.x + 'px'
      rng.style.top  = ring.current.y + 'px'
      animId.current = requestAnimationFrame(lerp)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    animId.current = requestAnimationFrame(lerp)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(animId.current)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className={`cursor-dot${hovered ? ' hovered' : ''}`}
        style={{ opacity: hidden ? 0 : 1 }}
      />
      <div
        ref={ringRef}
        className={`cursor-ring${hovered ? ' hovered' : ''}${hidden ? ' hidden' : ''}`}
      />
    </>
  )
}

/* ══════════════════════════════════════════
   MAIN PORTFOLIO PAGE
══════════════════════════════════════════ */
function Portfolio() {
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      document.documentElement.style.setProperty('--scroll-y-raw', scrollY)
      document.documentElement.style.setProperty('--scroll-y', `${scrollY}px`)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
      <GlobalBackground />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
    </div>
  )
}

/* ══════════════════════════════════════════
   APP WITH ROUTING
══════════════════════════════════════════ */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"               element={<Portfolio />} />
        <Route path="/admin"          element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  )
}
