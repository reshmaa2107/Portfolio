import React, { useEffect, useState, useRef } from 'react'
import styles from './GlobalBackground.module.css'

/* ── Interactive Particle Canvas ── */
function ParticleCanvas() {
  const canvasRef = useRef(null)
  const mouse = useRef({ x: 0, y: 0, active: false })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const COLORS = [
      'rgba(201, 123, 42, ',  // signature orange
      'rgba(26, 138, 142, ',  // signature teal
      'rgba(232, 213, 176, ', // signature cream
      'rgba(192, 57, 43, ',   // signature crimson
    ]

    let W, H, particles, animId

    const resize = () => {
      W = canvas.width  = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const rand = (a, b) => Math.random() * (b - a) + a

    const makeParticle = () => ({
      x: rand(0, W),
      y: rand(0, H),
      r: rand(0.6, 2.5),
      vx: rand(-0.06, 0.06),
      vy: rand(-0.3, -0.08),
      alpha: rand(0.12, 0.55),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      life: 0,
      maxLife: rand(120, 260),
    })

    particles = Array.from({ length: 55 }, makeParticle)

    const onMouseMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
      mouse.current.active = true
    }

    const onMouseLeave = () => {
      mouse.current.active = false
    }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseleave', onMouseLeave)

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        
        // Base drift velocity
        p.x += p.vx
        p.y += p.vy
        p.life++

        // Interactive mouse force (gentle repulsion)
        if (mouse.current.active) {
          const dx = p.x - mouse.current.x
          const dy = p.y - mouse.current.y
          const dist = Math.hypot(dx, dy)
          if (dist < 140) {
            const force = (140 - dist) / 140
            const angle = Math.atan2(dy, dx)
            p.x += Math.cos(angle) * force * 1.5
            p.y += Math.sin(angle) * force * 1.5
          }
        }

        const lifeRatio = p.life / p.maxLife
        const fade = lifeRatio < 0.15 ? lifeRatio / 0.15 : lifeRatio > 0.8 ? 1 - (lifeRatio - 0.8) / 0.2 : 1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${(p.alpha * fade).toFixed(3)})`
        ctx.fill()

        if (p.life >= p.maxLife || p.y < -10 || p.x < -10 || p.x > W + 10) {
          particles[i] = makeParticle()
          particles[i].y = H + 5
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className={styles.particleCanvas} />
}

/* ── Main Component ── */
export default function GlobalBackground() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className={styles.bgContainer}>
      {/* Viewport-fixed particle field */}
      <ParticleCanvas />

      {/* Full-height absolute geometric shapes */}
      <div className={styles.shapesContainer}>
        {/* --- HERO LEVEL SHAPES (0px to 100vh) --- */}
        <div className={`${styles.shape} ${styles.heroShape} ${ready ? styles.in : ''} ${styles.heroShape1}`} />
        <div className={`${styles.shape} ${styles.heroShape} ${ready ? styles.in : ''} ${styles.heroShape2}`} />
        <div className={`${styles.shape} ${styles.heroShape} ${ready ? styles.in : ''} ${styles.heroShape3}`} />
        <div className={`${styles.shape} ${styles.heroShape} ${ready ? styles.in : ''} ${styles.heroShape4}`} />

        {/* --- ABOUT LEVEL SHAPES (100vh to 200vh) --- */}
        <div className={`${styles.shape} ${styles.aboutShape} ${styles.aboutShape1}`} />
        <div className={`${styles.shape} ${styles.aboutShape} ${styles.aboutShape2}`} />
        <div className={`${styles.shape} ${styles.aboutShape} ${styles.aboutShape3}`} />
        <div className={`${styles.shape} ${styles.aboutShape} ${styles.aboutShape4}`} />

        {/* --- PROJECTS LEVEL SHAPES (200vh to 300vh) --- */}
        <div className={`${styles.shape} ${styles.projectsShape} ${styles.projectsShape1}`} />
        <div className={`${styles.shape} ${styles.projectsShape} ${styles.projectsShape2}`} />
        <div className={`${styles.shape} ${styles.projectsShape} ${styles.projectsShape3}`} />
        <div className={`${styles.shape} ${styles.projectsShape} ${styles.projectsShape4}`} />

        {/* --- CONTACT LEVEL SHAPES (300vh to 400vh) --- */}
        <div className={`${styles.shape} ${styles.contactShape} ${styles.contactShape1}`} />
        <div className={`${styles.shape} ${styles.contactShape} ${styles.contactShape2}`} />
        <div className={`${styles.shape} ${styles.contactShape} ${styles.contactShape3}`} />
        <div className={`${styles.shape} ${styles.contactShape} ${styles.contactShape4}`} />
      </div>

      {/* Subtle digital mesh/grid background for depth */}
      <div className={styles.gridOverlay} />
    </div>
  )
}
