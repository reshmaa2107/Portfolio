import React, { useEffect, useState, useRef } from 'react'
import styles from './Hero.module.css'

/* ── SVG Icons ── */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="white" width="18" height="18">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )
}
function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="white" width="18" height="18">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
    </svg>
  )
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="2,4 12,13 22,4" />
    </svg>
  )
}

/* ── Role Rotator ── */
const ROLES = ['Full Stack Developer', 'UI/UX Enthusiast', 'Creative Problem Solver', 'AI Enthusiast']

function RoleRotator({ visible }) {
  const [idx, setIdx]       = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (!visible) return
    const interval = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setIdx(i => (i + 1) % ROLES.length)
        setFading(false)
      }, 400)
    }, 3000)
    return () => clearInterval(interval)
  }, [visible])

  return (
    <span className={`${styles.role} ${fading ? styles.roleFade : ''}`}>
      {ROLES[idx]}
    </span>
  )
}

/* ── Main Component ── */
export default function Hero() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <section id="hero" className={styles.hero}>



      {/* ── Portrait ── */}
      <div className={`${styles.portrait} ${ready ? styles.portraitIn : ''}`}>
        <div className={styles.portraitGlow} />
        <img src="/portrait.png" alt="Reshmaa SS" className={styles.portraitImg} />
      </div>

      {/* ── Left Content ── */}
      <div className={styles.content}>

        {/* Availability badge */}
        <div className={`${styles.badge} ${ready ? styles.badgeIn : ''}`}>
          <span className={styles.badgeDot} />
          Available for opportunities
        </div>

        <h1 className={`${styles.name} ${ready ? styles.nameIn : ''}`}>
          Reshmaa SS
        </h1>

        <p className={`${styles.tagline} ${ready ? styles.taglineIn : ''}`}>
          In pursuit of more
        </p>

        <div className={`${styles.roleRow} ${ready ? styles.roleRowIn : ''}`}>
          <span className={styles.roleDash}>—</span>
          <RoleRotator visible={ready} />
        </div>

        <div className={`${styles.icons} ${ready ? styles.iconsIn : ''}`}>
          <a href="https://www.linkedin.com/in/reshmaa-ss-669047299/" target="_blank" rel="noreferrer"
            className={styles.iconBtn} aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
          <a href="https://github.com/reshmaa2107" target="_blank" rel="noreferrer"
            className={styles.iconBtn} aria-label="GitHub">
            <GitHubIcon />
          </a>
          <a href="mailto:reshmaass72@gmail.com.com"
            className={styles.iconBtn} aria-label="Email">
            <MailIcon />
          </a>

          <a href="#projects"
            className={styles.ctaBtn}
            onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}>
            See My Work
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className={`${styles.scrollCue} ${ready ? styles.scrollIn : ''}`}>
        <span>scroll</span>
        <div className={styles.scrollLine} />
      </div>

    </section>
  )
}
