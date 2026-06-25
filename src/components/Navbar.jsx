import React, { useEffect, useState, useRef } from 'react'
import styles from './Navbar.module.css'

const links = [
  { label: 'Home',            href: '#hero',     id: 'hero' },
  { label: 'About',           href: '#about',    id: 'about' },
  { label: 'Projects',        href: '#projects', id: 'projects' },
  { label: 'Contact',         href: '#contact',  id: 'contact' },
]

export default function Navbar() {
  const [visible, setVisible]     = useState(false)
  const [scrolled, setScrolled]   = useState(false)
  const [active, setActive]       = useState('hero')
  const [menuOpen, setMenuOpen]   = useState(false)

  /* Fade in on mount */
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 120)
    return () => clearTimeout(t)
  }, [])

  /* Scroll-aware glass effect */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Active section tracking */
  useEffect(() => {
    const sections = links.map(l => document.getElementById(l.id)).filter(Boolean)
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  /* Close menu on route click */
  const handleClick = (href) => {
    setMenuOpen(false)
    // Smooth scroll
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const handleResumeDownload = async (e) => {
  e.preventDefault()
  const supabaseUrl = 'https://iwgmwssimqdyweppkhvs.supabase.co/storage/v1/object/public/resume/RESHMAASS-Resume.pdf'
  try {
    const res = await fetch(supabaseUrl)
    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'RESHMAASS-Resume.pdf'
    a.click()
    URL.revokeObjectURL(url)
  } catch (err) {
    console.error('Resume download failed:', err)
  }
}

  return (
    <>
      <nav className={`${styles.nav} ${visible ? styles.visible : ''} ${scrolled ? styles.scrolled : ''}`}>

        {/* Desktop links */}
        <div className={styles.links}>
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              className={`${styles.link} ${active === l.id ? styles.linkActive : ''}`}
              onClick={e => { e.preventDefault(); handleClick(l.href) }}
            >
              {l.label}
              {active === l.id && <span className={styles.dot} />}
            </a>
          ))}
        </div>

        {/* Resume CTA */}
        <a href="#" onClick={handleResumeDownload} className={styles.resumeBtn}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Resume
        </a>

        {/* Mobile hamburger */}
        <button className={styles.burger} onClick={() => setMenuOpen(v => !v)} aria-label="Menu">
          <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerTop : ''}`} />
          <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerMid : ''}`} />
          <span className={`${styles.burgerLine} ${menuOpen ? styles.burgerBot : ''}`} />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        {links.map((l, i) => (
          <a
            key={l.label}
            href={l.href}
            className={`${styles.mobileLink} ${active === l.id ? styles.mobileLinkActive : ''}`}
            style={{ transitionDelay: menuOpen ? `${i * 0.07}s` : '0s' }}
            onClick={e => { e.preventDefault(); handleClick(l.href) }}
          >
            <span className={styles.mobileLinkNum}>0{i + 1}</span>
            {l.label}
          </a>
        ))}
        <a href="#" onClick={handleResumeDownload}
  className={styles.mobileResume}
  style={{ transitionDelay: menuOpen ? `${links.length * 0.07}s` : '0s' }}
>
          Download Resume
        </a>
      </div>
    </>
  )
}
